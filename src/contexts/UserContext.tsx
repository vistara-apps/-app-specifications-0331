import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

interface Child {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  totalNFTs: number;
  recentAchievements: string[];
  progress: {
    math: number;
    reading: number;
    science: number;
  };
}

interface UserContextType {
  children: Child[];
  activeChild: Child | null;
  subscription: {
    tier: 'free' | 'basic' | 'premium';
    expiresAt: Date | null;
  };
  addChild: (child: Omit<Child, 'id'>) => void;
  setActiveChild: (childId: string) => void;
  updateChildProgress: (childId: string, subject: string, progress: number) => void;
  upgradeSubscription: (tier: 'basic' | 'premium') => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { address } = useAccount();
  const [userChildren, setUserChildren] = useState<Child[]>([
    {
      id: '1',
      name: 'Emma',
      avatar: '👧',
      level: 5,
      xp: 1250,
      totalNFTs: 12,
      recentAchievements: ['Math Master', 'Reading Star', 'Science Explorer'],
      progress: {
        math: 75,
        reading: 85,
        science: 60,
      },
    },
    {
      id: '2',
      name: 'Alex',
      avatar: '👦',
      level: 3,
      xp: 750,
      totalNFTs: 8,
      recentAchievements: ['Quick Learner', 'Problem Solver'],
      progress: {
        math: 65,
        reading: 70,
        science: 55,
      },
    },
  ]);

  const [activeChild, setActiveChildState] = useState<Child | null>(userChildren[0] || null);
  const [subscription, setSubscription] = useState({
    tier: 'basic' as const,
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
  });

  const addChild = (childData: Omit<Child, 'id'>) => {
    const newChild: Child = {
      ...childData,
      id: Date.now().toString(),
    };
    setUserChildren(prev => [...prev, newChild]);
  };

  const setActiveChild = (childId: string) => {
    const child = userChildren.find(c => c.id === childId);
    if (child) {
      setActiveChildState(child);
    }
  };

  const updateChildProgress = (childId: string, subject: string, progress: number) => {
    setUserChildren(prev =>
      prev.map(child =>
        child.id === childId
          ? {
              ...child,
              progress: {
                ...child.progress,
                [subject]: progress,
              },
              xp: child.xp + Math.floor(progress * 10),
              level: Math.floor((child.xp + Math.floor(progress * 10)) / 500) + 1,
            }
          : child
      )
    );
  };

  const upgradeSubscription = (tier: 'basic' | 'premium') => {
    setSubscription({
      tier,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });
  };

  const value: UserContextType = {
    children: userChildren,
    activeChild,
    subscription,
    addChild,
    setActiveChild,
    updateChildProgress,
    upgradeSubscription,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}