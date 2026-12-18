import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { auth, db, OperationType, handleFirestoreError } from '../lib/firebase';
import {
  UserProfile,
  TestAttemptResult,
  DailyStudyPlan,
  StudentDoubtItem,
  DoubtType,
  SubjectId
} from '../types';
import { fallbackProfile, fallbackStudyPlan } from '../data/fallbackData';

const ADMIN_EMAILS = ['navinpari9@gmail.com', 'admin@sscportal.gov.in'];

const VALID_DOUBT_TYPES: DoubtType[] = [
  'problem_solving',
  'conceptual',
  'shortcut_trick',
  'error_analysis',
  'formula_clarity'
];

const VALID_PLAN_LEVELS: DailyStudyPlan['level'][] = [
  'Beginner',
  'Intermediate',
  'Advanced'
];

// Validation & clamping helpers synchronized with firebase-blueprint.json
function sanitizeId(raw: string, maxLen = 128): string {
  const cleaned = (raw || '').replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, maxLen);
  return cleaned || `id_${Date.now()}`;
}

function clampStr(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  return trimmed.slice(0, maxLen);
}

function clampInt(val: unknown, min = 0, max = 1000000, fallback = 0): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.trunc(num)));
}

function clampNum(val: unknown, min = -100000, max = 1000000, fallback = 0): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num * 100) / 100));
}

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  if (val && typeof (val as { toDate?: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

function mapDocToUserProfile(id: string, data: Record<string, any>): UserProfile {
  return {
    ...fallbackProfile,
    id: data.uid || id,
    name: typeof data.name === 'string' ? data.name : 'Aspirant',
    email: typeof data.email === 'string' ? data.email : '',
    role: data.role === 'admin' ? 'admin' : 'student',
    targetExamYear: typeof data.targetExamYear === 'string' ? data.targetExamYear : '2026-2027',
    targetTier: data.targetTier === 'Tier-2' ? 'Tier-2' : 'Tier-1',
    streak: typeof data.streak === 'number' ? data.streak : 1,
    lastStreakDate:
      typeof data.lastStreakDate === 'string'
        ? data.lastStreakDate
        : new Date().toISOString().split('T')[0],
    totalStudyMinutes: typeof data.totalStudyMinutes === 'number' ? data.totalStudyMinutes : 0,
    questionsSolved: typeof data.questionsSolved === 'number' ? data.questionsSolved : 0,
    correctCount: typeof data.correctCount === 'number' ? data.correctCount : 0,
    mockTestsCompleted: typeof data.mockTestsCompleted === 'number' ? data.mockTestsCompleted : 0,
    averageScore: typeof data.averageScore === 'number' ? data.averageScore : 0,
    accuracy: typeof data.accuracy === 'number' ? data.accuracy : 0,
    bookmarkedQuestionIds: Array.isArray(data.bookmarkedQuestionIds)
      ? data.bookmarkedQuestionIds.filter((x): x is string => typeof x === 'string')
      : [],
    bookmarkedMaterialIds: Array.isArray(data.bookmarkedMaterialIds)
      ? data.bookmarkedMaterialIds.filter((x): x is string => typeof x === 'string')
      : [],
    hideFromLeaderboard: Boolean(data.hideFromLeaderboard),
    achievements: fallbackProfile.achievements
  };
}

export const firestoreService = {
  isFirebaseAuthenticated(): boolean {
    return Boolean(auth.currentUser?.uid && auth.currentUser?.emailVerified);
  },

  getFirebaseUid(): string | null {
    return auth.currentUser?.uid || null;
  },

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    if (!auth.currentUser) return null;
    const safeUid = sanitizeId(uid);
    const path = `users/${safeUid}`;
    try {
      const snap = await getDoc(doc(db, 'users', safeUid));
      if (!snap.exists()) return null;
      return mapDocToUserProfile(snap.id, snap.data());
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  },

  async syncUserProfile(
    fbUser: { uid: string; email: string; displayName?: string | null; emailVerified?: boolean },
    seed?: Partial<UserProfile>
  ): Promise<UserProfile> {
    const safeUid = sanitizeId(fbUser.uid);
    const path = `users/${safeUid}`;
    const today = new Date().toISOString().split('T')[0];

    try {
      const userRef = doc(db, 'users', safeUid);
      const snap = await getDoc(userRef);

      if (snap.exists()) {
        const existing = mapDocToUserProfile(snap.id, snap.data());
        const nextName = clampStr(fbUser.displayName || existing.name || fbUser.email.split('@')[0], 120, 'Aspirant');
        const needsStreakUpdate = existing.lastStreakDate !== today;
        const needsNameUpdate = nextName !== existing.name && Boolean(fbUser.displayName);

        if (needsStreakUpdate || needsNameUpdate) {
          const patch: Record<string, any> = {
            updatedAt: serverTimestamp()
          };
          if (needsNameUpdate) {
            patch.name = nextName;
          }
          if (needsStreakUpdate) {
            patch.lastStreakDate = today;
            patch.streak = Math.max(1, clampInt((existing.streak || 0) + 1, 1, 10000, 1));
          }
          await updateDoc(userRef, patch);
          return {
            ...existing,
            ...(needsNameUpdate ? { name: nextName } : {}),
            ...(needsStreakUpdate ? { lastStreakDate: today, streak: patch.streak } : {})
          };
        }
        return existing;
      }

      const normalizedEmail = clampStr(fbUser.email.toLowerCase(), 254, 'student@sscportal.gov.in');
      const isBootstrappedAdmin = Boolean(fbUser.emailVerified && ADMIN_EMAILS.includes(normalizedEmail));
      const cleanName = clampStr(
        fbUser.displayName || seed?.name || normalizedEmail.split('@')[0],
        120,
        'Aspirant'
      );

      const newUserDoc = {
        uid: safeUid,
        name: cleanName,
        email: normalizedEmail,
        role: isBootstrappedAdmin ? 'admin' : 'student',
        targetExamYear: clampStr(seed?.targetExamYear || '2026-2027', 32, '2026-2027'),
        targetTier: seed?.targetTier === 'Tier-2' ? 'Tier-2' : 'Tier-1',
        streak: clampInt(seed?.streak ?? 1, 0, 10000, 1),
        lastStreakDate: clampStr(seed?.lastStreakDate || today, 32, today),
        totalStudyMinutes: clampNum(seed?.totalStudyMinutes ?? 0, 0, 1000000, 0),
        questionsSolved: clampInt(seed?.questionsSolved ?? 0, 0, 1000000, 0),
        correctCount: clampInt(seed?.correctCount ?? 0, 0, 1000000, 0),
        mockTestsCompleted: clampInt(seed?.mockTestsCompleted ?? 0, 0, 100000, 0),
        averageScore: clampNum(seed?.averageScore ?? 0, -500, 1000, 0),
        accuracy: clampNum(seed?.accuracy ?? 0, 0, 100, 0),
        bookmarkedQuestionIds: Array.isArray(seed?.bookmarkedQuestionIds)
          ? seed.bookmarkedQuestionIds.filter((x): x is string => typeof x === 'string').slice(0, 200)
          : [],
        bookmarkedMaterialIds: Array.isArray(seed?.bookmarkedMaterialIds)
          ? seed.bookmarkedMaterialIds.filter((x): x is string => typeof x === 'string').slice(0, 200)
          : [],
        hideFromLeaderboard: Boolean(seed?.hideFromLeaderboard),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };

      await setDoc(userRef, newUserDoc);
      return mapDocToUserProfile(safeUid, newUserDoc);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<void> {
    if (!auth.currentUser) return;
    const safeUid = sanitizeId(uid);
    const path = `users/${safeUid}`;

    const patch: Record<string, any> = {
      updatedAt: serverTimestamp()
    };

    if (typeof updates.name === 'string' && updates.name.trim()) {
      patch.name = clampStr(updates.name, 120, 'Aspirant');
    }
    if (typeof updates.targetExamYear === 'string') {
      patch.targetExamYear = clampStr(updates.targetExamYear, 32, '2026-2027');
    }
    if (updates.targetTier === 'Tier-1' || updates.targetTier === 'Tier-2') {
      patch.targetTier = updates.targetTier;
    }
    if (typeof updates.streak === 'number') {
      patch.streak = clampInt(updates.streak, 0, 10000, 0);
    }
    if (typeof updates.lastStreakDate === 'string') {
      patch.lastStreakDate = clampStr(updates.lastStreakDate, 32);
    }
    if (typeof updates.totalStudyMinutes === 'number') {
      patch.totalStudyMinutes = clampNum(updates.totalStudyMinutes, 0, 1000000, 0);
    }
    if (typeof updates.questionsSolved === 'number') {
      patch.questionsSolved = clampInt(updates.questionsSolved, 0, 1000000, 0);
    }
    if (typeof updates.correctCount === 'number') {
      patch.correctCount = clampInt(updates.correctCount, 0, 1000000, 0);
    }
    if (typeof updates.mockTestsCompleted === 'number') {
      patch.mockTestsCompleted = clampInt(updates.mockTestsCompleted, 0, 100000, 0);
    }
    if (typeof updates.averageScore === 'number') {
      patch.averageScore = clampNum(updates.averageScore, -500, 1000, 0);
    }
    if (typeof updates.accuracy === 'number') {
      patch.accuracy = clampNum(updates.accuracy, 0, 100, 0);
    }
    if (Array.isArray(updates.bookmarkedQuestionIds)) {
      patch.bookmarkedQuestionIds = updates.bookmarkedQuestionIds
        .filter((x): x is string => typeof x === 'string')
        .slice(0, 200);
    }
    if (Array.isArray(updates.bookmarkedMaterialIds)) {
      patch.bookmarkedMaterialIds = updates.bookmarkedMaterialIds
        .filter((x): x is string => typeof x === 'string')
        .slice(0, 200);
    }
    if (typeof updates.hideFromLeaderboard === 'boolean') {
      patch.hideFromLeaderboard = updates.hideFromLeaderboard;
    }

    if (Object.keys(patch).length <= 1) return; // Skip no-op writes

    try {
      await updateDoc(doc(db, 'users', safeUid), patch);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async toggleUserBookmark(
    uid: string,
    type: 'question' | 'material',
    itemId: string
  ): Promise<{ bookmarked: boolean; ids: string[] }> {
    const safeUid = sanitizeId(uid);
    const path = `users/${safeUid}`;
    try {
      const userRef = doc(db, 'users', safeUid);
      const snap = await getDoc(userRef);
      const field = type === 'question' ? 'bookmarkedQuestionIds' : 'bookmarkedMaterialIds';
      const existingList: string[] =
        snap.exists() && Array.isArray(snap.data()?.[field])
          ? snap.data()![field].filter((x: unknown): x is string => typeof x === 'string')
          : [];

      const idx = existingList.indexOf(itemId);
      let bookmarked = false;
      const nextList = [...existingList];

      if (idx > -1) {
        nextList.splice(idx, 1);
        bookmarked = false;
      } else {
        if (nextList.length >= 200) nextList.shift();
        nextList.push(itemId);
        bookmarked = true;
      }

      if (snap.exists()) {
        await updateDoc(userRef, {
          [field]: nextList.slice(0, 200),
          updatedAt: serverTimestamp()
        });
      }
      return { bookmarked, ids: nextList };
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async saveTestAttempt(
    uid: string,
    attempt: Omit<TestAttemptResult, 'id'>
  ): Promise<string | null> {
    if (!auth.currentUser) return null;
    const safeUid = sanitizeId(uid);
    const attemptRef = doc(collection(db, 'testAttempts'));
    const path = `testAttempts/${attemptRef.id}`;

    const payload = {
      userId: safeUid,
      testId: sanitizeId(attempt.testId || 'mock_test'),
      testTitle: clampStr(attempt.testTitle || 'SSC CGL Mock Test', 200, 'SSC CGL Mock Test'),
      testType: clampStr(attempt.testType || 'full-tier1', 64, 'full-tier1'),
      userName: clampStr(attempt.userName || auth.currentUser.displayName || 'Aspirant', 120, 'Aspirant'),
      startedAt: clampStr(attempt.startedAt || new Date().toISOString(), 64),
      completedAt: clampStr(attempt.completedAt || new Date().toISOString(), 64),
      totalTimeSpentSeconds: clampNum(attempt.totalTimeSpentSeconds, 0, 86400, 0),
      totalQuestions: clampInt(attempt.totalQuestions, 0, 500, 0),
      attemptedQuestions: clampInt(attempt.attemptedQuestions, 0, 500, 0),
      correctAnswers: clampInt(attempt.correctAnswers, 0, 500, 0),
      wrongAnswers: clampInt(attempt.wrongAnswers, 0, 500, 0),
      unattemptedQuestions: clampInt(attempt.unattemptedQuestions, 0, 500, 0),
      score: clampNum(attempt.score, -500, 1000, 0),
      maxScore: clampNum(attempt.maxScore, 0, 1000, 200),
      accuracyPercentage: clampNum(attempt.accuracyPercentage, 0, 100, 0),
      createdAt: serverTimestamp()
    };

    try {
      await setDoc(attemptRef, payload);
      return attemptRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async getUserTestAttempts(uid: string): Promise<TestAttemptResult[]> {
    if (!auth.currentUser) return [];
    const safeUid = sanitizeId(uid);
    const path = 'testAttempts';
    try {
      const q = query(collection(db, path), where('userId', '==', safeUid), limit(50));
      const snap = await getDocs(q);
      const list: TestAttemptResult[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          testId: data.testId || '',
          testTitle: data.testTitle || 'Mock Test',
          testType: data.testType || 'full-tier1',
          userId: data.userId || safeUid,
          userName: data.userName || 'Aspirant',
          startedAt: data.startedAt || timestampToIso(data.createdAt),
          completedAt: data.completedAt || timestampToIso(data.createdAt),
          totalTimeSpentSeconds: Number(data.totalTimeSpentSeconds) || 0,
          totalQuestions: Number(data.totalQuestions) || 0,
          attemptedQuestions: Number(data.attemptedQuestions) || 0,
          correctAnswers: Number(data.correctAnswers) || 0,
          wrongAnswers: Number(data.wrongAnswers) || 0,
          unattemptedQuestions: Number(data.unattemptedQuestions) || 0,
          score: Number(data.score) || 0,
          maxScore: Number(data.maxScore) || 200,
          accuracyPercentage: Number(data.accuracyPercentage) || 0,
          sectionBreakdown: [],
          topicBreakdown: [],
          answers: []
        };
      });
      return list.sort((a, b) => b.completedAt.localeCompare(a.completedAt));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async getStudyPlan(uid: string): Promise<DailyStudyPlan | null> {
    if (!auth.currentUser) return null;
    const safeUid = sanitizeId(uid);
    const path = `studyPlans/${safeUid}`;
    try {
      const snap = await getDoc(doc(db, 'studyPlans', safeUid));
      if (!snap.exists()) return null;
      const data = snap.data();
      return {
        ...fallbackStudyPlan,
        id: snap.id,
        examTargetDate: typeof data.examTargetDate === 'string' ? data.examTargetDate : fallbackStudyPlan.examTargetDate,
        dailyHours: typeof data.dailyHours === 'number' ? data.dailyHours : fallbackStudyPlan.dailyHours,
        level: VALID_PLAN_LEVELS.includes(data.level) ? data.level : fallbackStudyPlan.level,
        strongSubjects: Array.isArray(data.strongSubjects)
          ? (data.strongSubjects as SubjectId[])
          : fallbackStudyPlan.strongSubjects,
        weakSubjects: Array.isArray(data.weakSubjects)
          ? (data.weakSubjects as SubjectId[])
          : fallbackStudyPlan.weakSubjects,
        weeklyTargetMockTests:
          typeof data.weeklyTargetMockTests === 'number'
            ? data.weeklyTargetMockTests
            : fallbackStudyPlan.weeklyTargetMockTests,
        weeklyTargetQuestions:
          typeof data.weeklyTargetQuestions === 'number'
            ? data.weeklyTargetQuestions
            : fallbackStudyPlan.weeklyTargetQuestions,
        schedule: Array.isArray(data.schedule) ? data.schedule : fallbackStudyPlan.schedule,
        streakDays: typeof data.streakDays === 'number' ? data.streakDays : fallbackStudyPlan.streakDays,
        lastActiveDate:
          typeof data.lastActiveDate === 'string'
            ? data.lastActiveDate
            : fallbackStudyPlan.lastActiveDate
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }
  },

  async saveStudyPlan(uid: string, plan: Partial<DailyStudyPlan>): Promise<void> {
    if (!auth.currentUser) return;
    const safeUid = sanitizeId(uid);
    const path = `studyPlans/${safeUid}`;
    const planRef = doc(db, 'studyPlans', safeUid);

    const today = new Date().toISOString().split('T')[0];
    const level: DailyStudyPlan['level'] =
      plan.level && VALID_PLAN_LEVELS.includes(plan.level) ? plan.level : 'Intermediate';

    const cleanSchedule = Array.isArray(plan.schedule)
      ? plan.schedule.slice(0, 30).map((t) => ({
          id: clampStr(t.id, 64, `task-${Date.now()}`),
          timeSlot: clampStr(t.timeSlot, 40, '09:00 AM'),
          subjectId: t.subjectId || 'quantitative-aptitude',
          subjectName: clampStr(t.subjectName, 80, 'Quantitative Aptitude'),
          topic: clampStr(t.topic, 120, 'Practice'),
          taskType: t.taskType || 'Practice Drill',
          durationMinutes: clampInt(t.durationMinutes, 5, 480, 45),
          completed: Boolean(t.completed)
        }))
      : fallbackStudyPlan.schedule.slice(0, 30);

    try {
      const snap = await getDoc(planRef);
      if (snap.exists()) {
        const updatePayload: Record<string, any> = {
          updatedAt: serverTimestamp()
        };
        if (plan.examTargetDate !== undefined) {
          updatePayload.examTargetDate = clampStr(plan.examTargetDate, 32, fallbackStudyPlan.examTargetDate);
        }
        if (plan.dailyHours !== undefined) {
          updatePayload.dailyHours = clampNum(plan.dailyHours, 0, 24, 4);
        }
        if (plan.level !== undefined) {
          updatePayload.level = level;
        }
        if (plan.strongSubjects !== undefined) {
          updatePayload.strongSubjects = plan.strongSubjects.slice(0, 10).map((s) => String(s));
        }
        if (plan.weakSubjects !== undefined) {
          updatePayload.weakSubjects = plan.weakSubjects.slice(0, 10).map((s) => String(s));
        }
        if (plan.weeklyTargetMockTests !== undefined) {
          updatePayload.weeklyTargetMockTests = clampInt(plan.weeklyTargetMockTests, 0, 50, 3);
        }
        if (plan.weeklyTargetQuestions !== undefined) {
          updatePayload.weeklyTargetQuestions = clampInt(plan.weeklyTargetQuestions, 0, 5000, 300);
        }
        if (plan.schedule !== undefined) {
          updatePayload.schedule = cleanSchedule;
        }
        if (plan.streakDays !== undefined) {
          updatePayload.streakDays = clampInt(plan.streakDays, 0, 10000, 1);
        }
        if (plan.lastActiveDate !== undefined) {
          updatePayload.lastActiveDate = clampStr(plan.lastActiveDate, 32, today);
        }
        await updateDoc(planRef, updatePayload);
      } else {
        await setDoc(planRef, {
          userId: safeUid,
          examTargetDate: clampStr(plan.examTargetDate || fallbackStudyPlan.examTargetDate, 32),
          dailyHours: clampNum(plan.dailyHours ?? fallbackStudyPlan.dailyHours, 0, 24, 4),
          level,
          strongSubjects: (plan.strongSubjects || fallbackStudyPlan.strongSubjects)
            .slice(0, 10)
            .map((s) => String(s)),
          weakSubjects: (plan.weakSubjects || fallbackStudyPlan.weakSubjects)
            .slice(0, 10)
            .map((s) => String(s)),
          weeklyTargetMockTests: clampInt(
            plan.weeklyTargetMockTests ?? fallbackStudyPlan.weeklyTargetMockTests,
            0,
            50,
            3
          ),
          weeklyTargetQuestions: clampInt(
            plan.weeklyTargetQuestions ?? fallbackStudyPlan.weeklyTargetQuestions,
            0,
            5000,
            300
          ),
          schedule: cleanSchedule,
          streakDays: clampInt(plan.streakDays ?? fallbackStudyPlan.streakDays, 0, 10000, 1),
          lastActiveDate: clampStr(plan.lastActiveDate || today, 32, today),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async saveStudentDoubt(
    uid: string,
    doubt: Omit<StudentDoubtItem, 'id' | 'createdAt'>
  ): Promise<StudentDoubtItem | null> {
    if (!auth.currentUser) return null;
    const safeUid = sanitizeId(uid);
    const doubtRef = doc(collection(db, 'doubts'));
    const path = `doubts/${doubtRef.id}`;

    const doubtType: DoubtType = VALID_DOUBT_TYPES.includes(doubt.doubtType)
      ? doubt.doubtType
      : 'problem_solving';

    const status: StudentDoubtItem['status'] =
      doubt.status === 'needs_revision' || doubt.status === 'bookmarked'
        ? doubt.status
        : 'resolved';

    const compactSolution = {
      answer: clampStr(doubt.solution?.answer || '', 4000),
      stepByStep: Array.isArray(doubt.solution?.stepByStep)
        ? doubt.solution.stepByStep.slice(0, 15).map((s) => clampStr(s, 600))
        : [],
      formula: clampStr(doubt.solution?.formula || '', 500),
      shortcut: clampStr(doubt.solution?.shortcut || '', 800),
      examTip: clampStr(doubt.solution?.examTip || '', 500),
      commonMistake: clampStr(doubt.solution?.commonMistake || '', 500),
      difficulty: doubt.solution?.difficulty || 'Medium',
      timeTargetSeconds: clampInt(doubt.solution?.timeTargetSeconds ?? 45, 5, 600, 45),
      relatedTopics: Array.isArray(doubt.solution?.relatedTopics)
        ? doubt.solution.relatedTopics.slice(0, 8).map((t) => clampStr(t, 80))
        : []
    };

    const payload: Record<string, any> = {
      userId: safeUid,
      studentName: clampStr(
        doubt.studentName || auth.currentUser.displayName || 'Aspirant',
        120,
        'Aspirant'
      ),
      question: clampStr(doubt.question || 'Image Doubt', 4000, 'Doubt Question'),
      subject: clampStr(doubt.subject || 'Quantitative Aptitude', 100, 'Quantitative Aptitude'),
      topic: clampStr(doubt.topic || 'General', 120, 'General'),
      doubtType,
      status,
      solution: compactSolution,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    if (doubt.studentAttempt && doubt.studentAttempt.trim()) {
      payload.studentAttempt = clampStr(doubt.studentAttempt, 2000);
    }

    try {
      await setDoc(doubtRef, payload);
      return {
        id: doubtRef.id,
        userId: safeUid,
        studentName: payload.studentName,
        question: payload.question,
        subject: payload.subject,
        topic: payload.topic,
        doubtType,
        studentAttempt: payload.studentAttempt,
        solution: compactSolution,
        status,
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  async getUserDoubts(uid: string): Promise<StudentDoubtItem[]> {
    if (!auth.currentUser) return [];
    const safeUid = sanitizeId(uid);
    const path = 'doubts';
    try {
      const q = query(collection(db, path), where('userId', '==', safeUid), limit(50));
      const snap = await getDocs(q);
      const list: StudentDoubtItem[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: data.userId || safeUid,
          studentName: data.studentName || 'Aspirant',
          question: data.question || '',
          subject: data.subject || 'Quantitative Aptitude',
          topic: data.topic || 'General',
          doubtType: VALID_DOUBT_TYPES.includes(data.doubtType) ? data.doubtType : 'problem_solving',
          studentAttempt: data.studentAttempt,
          solution: data.solution || { answer: '', stepByStep: [], relatedTopics: [] },
          status:
            data.status === 'needs_revision' || data.status === 'bookmarked'
              ? data.status
              : 'resolved',
          createdAt: timestampToIso(data.createdAt)
        };
      });
      return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  },

  async updateDoubtStatus(
    doubtId: string,
    status: 'resolved' | 'needs_revision' | 'bookmarked'
  ): Promise<void> {
    if (!auth.currentUser) return;
    const safeId = sanitizeId(doubtId);
    const path = `doubts/${safeId}`;
    try {
      await updateDoc(doc(db, 'doubts', safeId), {
        status,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async deleteDoubt(doubtId: string): Promise<void> {
    if (!auth.currentUser) return;
    const safeId = sanitizeId(doubtId);
    const path = `doubts/${safeId}`;
    try {
      await deleteDoc(doc(db, 'doubts', safeId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  async getAllStudentsForAdmin(): Promise<any[]> {
    if (!auth.currentUser) return [];
    const path = 'users';
    try {
      const q = query(collection(db, path), limit(100));
      const snap = await getDocs(q);
      return snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          uid: data.uid || d.id,
          name: data.name || 'Aspirant',
          email: data.email || '',
          role: data.role || 'student',
          targetExamYear: data.targetExamYear || '2026-2027',
          mockTestsCompleted: data.mockTestsCompleted || 0,
          accuracy: data.accuracy || 0,
          streak: data.streak || 1,
          createdAt: timestampToIso(data.createdAt)
        };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }
};
