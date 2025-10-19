import React from 'react';
import { useUser } from '../contexts/UserContext';
import { ArrowRight, Star, Trophy, BookOpen, Target } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { activeChild, children } = useUser();

  const quickActions = [
    {
      id: 'start-lesson',
      title: 'Start Learning',
      description: 'Begin a new lesson',
      icon: BookOpen,
      action: () => onNavigate('learning'),
      color: 'bg-green-500',
    },
    {
      id: 'view-nfts',
      title: 'View NFTs',
      description: 'See your collection',
      icon: Star,
      action: () => onNavigate('nfts'),
      color: 'bg-purple-500',
    },
    {
      id: 'achievements',
      title: 'Achievements',
      description: 'Check progress',
      icon: Trophy,
      action: () => onNavigate('profile'),
      color: 'bg-yellow-500',
    },
    {
      id: 'goals',
      title: 'Daily Goals',
      description: 'Complete tasks',
      icon: Target,
      action: () => onNavigate('learning'),
      color: 'bg-blue-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Welcome back, {activeChild?.name}! {activeChild?.avatar}
            </h2>
            <p className="text-white/70">Ready to learn something new today?</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-secondary">Level {activeChild?.level}</div>
            <div className="text-sm text-white/70">{activeChild?.xp} XP</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-white/20 rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-secondary to-accent h-3 rounded-full transition-all duration-500"
            style={{ 
              width: `${((activeChild?.xp || 0) % 500) / 500 * 100}%` 
            }}
          ></div>
        </div>
        <p className="text-xs text-white/60">
          {500 - ((activeChild?.xp || 0) % 500)} XP to next level
        </p>
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={action.action}
              className="glass-effect rounded-xl p-4 text-center hover:scale-105 transition-all duration-200 group"
            >
              <div className={`w-12 h-12 ${action.color} rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon size={24} className="text-white" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{action.title}</h3>
              <p className="text-white/60 text-xs">{action.description}</p>
            </button>
          );
        })}
      </div>

      {/* Subject Progress */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Learning Progress</h3>
        <div className="space-y-4">
          {Object.entries(activeChild?.progress || {}).map(([subject, progress]) => (
            <div key={subject} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white font-medium capitalize">{subject}</span>
                <span className="text-secondary font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="glass-effect rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Recent Achievements</h3>
          <button 
            onClick={() => onNavigate('nfts')}
            className="text-secondary hover:text-accent transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {activeChild?.recentAchievements.map((achievement, index) => (
            <div key={index} className="flex-shrink-0 bg-white/10 rounded-lg p-3 min-w-[120px] text-center">
              <div className="text-2xl mb-2">🏆</div>
              <p className="text-white text-xs font-medium">{achievement}</p>
            </div>
          ))}
        </div>
      </div>

      {/* All Children Overview */}
      <div className="glass-effect rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">All Children</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {children.map((child) => (
            <div key={child.id} className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-colors">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-2xl">{child.avatar}</span>
                <div>
                  <h4 className="font-semibold text-white">{child.name}</h4>
                  <p className="text-white/60 text-sm">Level {child.level} • {child.totalNFTs} NFTs</p>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/70">XP: {child.xp}</span>
                <span className="text-secondary font-medium">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}