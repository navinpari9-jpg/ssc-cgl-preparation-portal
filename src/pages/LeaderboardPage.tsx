import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { currentUser } from '../data/currentUser';
import { LeaderboardEntry } from '../types';
import { Trophy, Flame, Target, EyeOff, Eye, Award, CheckCircle2 } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  const { user, refreshUser, showToast } = useApp();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [hideProfile, setHideProfile] = useState(user?.hideFromLeaderboard || false);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const list = await api.getLeaderboard();
        setEntries(list);
      } catch (err) {
        console.error('Failed to load leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };
    loadLeaderboard();
  }, []);

  const handleTogglePrivacy = async () => {
    const nextVal = !hideProfile;
    setHideProfile(nextVal);
    try {
      await api.updateUserProfile({ hideFromLeaderboard: nextVal });
      await refreshUser();
      showToast({
        type: 'info',
        title: 'Privacy Setting Updated',
        message: nextVal ? 'Your rank is now hidden from public view.' : 'Your profile is now visible on the leaderboard.'
      });
    } catch (err) {
      showToast({ type: 'error', message: 'Failed to update privacy setting' });
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 py-2 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0D0D] text-white border border-white/10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#FF5500]/15 blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-[#FF7733] text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-4 h-4 text-[#FF5500]" />
            <span>National Aspirant Rankings</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            All-India Mock Test Leaderboard
          </h1>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1 max-w-xl">
            Live percentile benchmarks computed from full-length SSC CGL Tier-1 test series and sectional accuracy rates.
          </p>
        </div>

        {/* Privacy Toggle */}
        <button
          onClick={handleTogglePrivacy}
          className="relative z-10 py-2.5 px-5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors flex items-center gap-2 cursor-pointer shrink-0"
        >
          {hideProfile ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{hideProfile ? 'Show My Profile on Board' : 'Hide My Profile (Private)'}</span>
        </button>
      </div>

      {/* Podium Top 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        {entries.slice(0, 3).map((top, idx) => {
          return (
            <div
              key={top.userId}
              className={`p-6 rounded-3xl bg-[#FAF8F4] border text-center space-y-3 relative overflow-hidden ${
                idx === 0 
                  ? 'border-[#FF5500] shadow-lg shadow-[#FF5500]/10 md:-translate-y-2' 
                  : 'border-[#E6E2D8]'
              }`}
            >
              <div className="w-12 h-12 mx-auto rounded-full text-white flex items-center justify-center font-black text-lg shadow-md" style={{ background: idx === 0 ? '#FF5500' : idx === 1 ? '#111111' : '#52525B' }}>
                #{top.rank}
              </div>

              <div>
                <h3 className="font-bold text-sm text-[#111111]">{top.name}</h3>
                <div className="flex items-center justify-center gap-1.5 text-xs text-[#FF5500] mt-1">
                  <Flame className="w-3.5 h-3.5 fill-[#FF5500] text-[#FF5500]" />
                  <span>{top.streak}d streak</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E2D8] grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-[#71717A] block">Avg Score</span>
                  <span className="font-black text-[#FF5500]">{top.score}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#71717A] block">Accuracy</span>
                  <span className="font-bold text-emerald-600">{top.accuracy}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="p-6 rounded-3xl bg-[#FAF8F4] border border-[#E6E2D8] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6E2D8] text-[#71717A] text-[11px]">
                <th className="pb-3 font-semibold">Rank</th>
                <th className="pb-3 font-semibold">Name</th>
                <th className="pb-3 font-semibold">Score</th>
                <th className="pb-3 font-semibold">Accuracy</th>
                <th className="pb-3 font-semibold">Tests Completed</th>
                <th className="pb-3 font-semibold">Streak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2D8]">
              {entries.map((entry) => {
                const isCurrentUser = entry.userId === 'user-demo';
                const displayName = isCurrentUser ? `${user?.name || currentUser.name} (You)` : entry.name;

                return (
                  <tr
                    key={entry.userId}
                    className={`transition-colors ${
                      isCurrentUser
                        ? 'bg-[#FF5500]/10 font-bold'
                        : 'hover:bg-white'
                    }`}
                  >
                    <td className="py-3.5 font-bold">
                      <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs ${
                        entry.rank <= 3 ? 'bg-[#111111] text-white font-black' : 'text-[#52525B]'
                      }`}>
                        {entry.rank}
                      </span>
                    </td>

                    <td className="py-3.5 text-[#111111]">
                      <div className="flex items-center gap-2">
                        <span>{displayName}</span>
                        {isCurrentUser && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FF5500] text-white font-semibold">
                            You
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 font-black text-[#FF5500]">
                      {entry.score}
                    </td>

                    <td className="py-3.5 font-semibold text-emerald-600">
                      {entry.accuracy}%
                    </td>

                    <td className="py-3.5 text-[#52525B]">
                      {entry.testsCompleted} tests
                    </td>

                    <td className="py-3.5 text-[#FF5500] font-semibold">
                      {entry.streak} days
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
