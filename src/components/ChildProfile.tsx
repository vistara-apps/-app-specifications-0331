import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { Star, Trophy, Target, Calendar, Award, BookOpen } from 'lucide-react';

export default function ChildProfile() {
  const { activeChild, children, setActiveChild } = useUser();
  const [selectedChild, setSelectedChild] = useState(activeChild?.id || '');

  const handleChildChange = (childId: string) => {
    setSelectedChild(childId);
    setActiveChild(childId);
  };

  const achievements = [
    { name: 'Math Master', icon: '🧮', earned: true, date: '2024-01-15' },
    { name: 'Reading Star', icon: '📚', earned: true, date: '2024-01-10' },
    { name: 'Science Explorer', icon: '🔬', earned: true, date: '2024-01-08' },
    { name: 'Art Creator', icon: '🎨', earned: false, date: null },
    { name: 'Music Maestro', icon: '🎵', earned: false, date: null },
    { name: 'Code Ninja', icon: '💻', earned: false, date: null },
  ];

  const stats = [
    { label: 'Total XP', value: activeChild?.xp || 0, icon: Star },
    { label: 'NFTs Earned', value: activeChild?.totalNFTs || 0, icon: Trophy },
    { label: 'Lessons Completed', value: 24, icon: BookOpen },
    { label: 'Current Streak', value: 7, icon: Target },
  ];

  return (
    <div className="space-y-6">
      {/* Child Selector */}
      <div className="glass-effect rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-4">Select Child</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {children.map((child) => (
            <button
              key={child.id}
              onClick={() => handleChildChange(child.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedChild === child.id
                  ? 'border-secondary bg-secondary/20'
                  : 'border-white/20 bg-white/10 hover:border-white/40'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{child.avatar}</span>
                <div className="text-left">
                  <h3 className="font-semibold text-white">{child.name}</h3>
                  <p className="text-white/60 text-sm">Level {child.level}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Profile Header */}
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-4xl">
            {activeChild?.avatar}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">{activeChild?.name}</h1>
            <p className="text-white/70">Level {activeChild?.level} Explorer</p>
            <div className="flex items-center space-x-2 mt-2">
              <Star className="text-secondary" size={16} />
              <span className="text-secondary font-medium">{activeChild?.xp} XP</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white/10 rounded-xl p-4 text-center">
                <Icon className="text-secondary mx-auto mb-2" size={24} />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Learning Progress */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Subject Progress</h3>
        <div className="space-y-4">
          {Object.entries(activeChild?.progress || {}).map(([subject, progress]) => (
            <div key={subject} className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    {subject === 'math' && '🧮'}
                    {subject === 'reading' && '📚'}
                    {subject === 'science' && '🔬'}
                  </div>
                  <span className="text-white font-medium capitalize">{subject}</span>
                </div>
                <span className="text-secondary font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border-2 transition-all ${
                achievement.earned
                  ? 'border-secondary bg-secondary/20 nft-glow'
                  : 'border-white/20 bg-white/10 opacity-60'
              }`}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <h4 className="font-semibold text-white text-sm mb-1">
                  {achievement.name}
                </h4>
                {achievement.earned ? (
                  <div className="flex items-center justify-center space-x-1 text-secondary text-xs">
                    <Award size={12} />
                    <span>Earned</span>
                  </div>
                ) : (
                  <span className="text-white/40 text-xs">Not earned yet</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'Completed Math Quiz Level 5', time: '2 hours ago', icon: '🧮' },
            { action: 'Earned Reading Star NFT', time: '1 day ago', icon: '📚' },
            { action: 'Finished Science Experiment', time: '2 days ago', icon: '🔬' },
            { action: 'Unlocked Art Module', time: '3 days ago', icon: '🎨' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white/10 rounded-lg p-3">
              <span className="text-xl">{activity.icon}</span>
              <div className="flex-1">
                <p className="text-white text-sm">{activity.action}</p>
                <p className="text-white/60 text-xs">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}