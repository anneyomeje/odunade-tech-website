import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export interface User {
  email: string;
  name: string;
  location?: string;
  accountNumber?: string;

  walletBalance: number;
  totalEarnings?: number;
  availableWithdrawal?: number;

  level?: number;
  levelName?: string;
  levelProgress?: number;

  totalWithdrawn?: number;
  withdrawalLimit?: number;
  withdrawalCooldown?: string;

  // loanEligible?: boolean; // derived property, not stored directly

  subscriptionStatus?: string;

  // Login streak tracking
  loginStreak?: number;
  lastStreakUpdate?: string; // ISO date string -->  lastStreakUpdate: new Date().toISOString()
  lastLoginDate?: string; // ISO date string
  longestStreak?: number;

  kyc?: {
    completed: string[];
  };

  withdrawalPin?: string; //hashed later when backend exists
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Helper function to calculate login streak
const calculateLoginStreak = (lastLoginDate?: string, currentStreak: number = 0, longestStreak: number = 0) => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0]; // YYYY-MM-DD format

  if (!lastLoginDate) {
    // First login
    return { loginStreak: 1, lastLoginDate: todayStr, longestStreak: Math.max(longestStreak, 1) };
  }

  const lastLogin = new Date(lastLoginDate);
  const lastLoginStr = lastLogin.toISOString().split('T')[0];

  if (lastLoginStr === todayStr) {
    // Already logged in today, don't change streak
    return { loginStreak: currentStreak, lastLoginDate: lastLoginDate, longestStreak };
  }

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (lastLoginStr === yesterdayStr) {
    // Consecutive day - increase streak
    const newStreak = currentStreak + 1;
    return {
      loginStreak: newStreak,
      lastLoginDate: todayStr,
      longestStreak: Math.max(longestStreak, newStreak)
    };
  } else {
    // Streak broken - reset to 1
    return { loginStreak: 1, lastLoginDate: todayStr, longestStreak: Math.max(longestStreak, 1) };
  }
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else if (import.meta.env.DEV) {
    // DEV ONLY: auto-seed mock user
    const mockUser: User = {
      email: "dev@odunade.tech",
      name: "Dev User",
      location: "Nigeria",
      accountNumber: "1234567890",

      walletBalance: 120000,
      totalEarnings: 210000,
      availableWithdrawal: 4000,

      level: 2,
      levelName: "Active Member",
      levelProgress: 68,
      totalWithdrawn: 0,
      withdrawalLimit: 5000,
      withdrawalCooldown: "24 hours",

      subscriptionStatus: "Active",

      // Login streak data
      loginStreak: 6,
      lastStreakUpdate: new Date().toISOString(),
      lastLoginDate: new Date().toISOString().split('T')[0], // Today
      longestStreak: 12,

      kyc: {
        completed: ["full_name", "country"]
      },

      withdrawalPin: "1234",
    };

    setUser(mockUser);
    localStorage.setItem("user", JSON.stringify(mockUser));
  }


    setLoading(false);
  }, []);

  const login = (email: string, password: string) => {
    // Mock login - check password is provided
    if (password) {
      // Get existing user data if available
      const storedUser = localStorage.getItem('user');
      let existingUser: User | null = null;

      if (storedUser) {
        try {
          existingUser = JSON.parse(storedUser);
        } catch (error) {
          console.error('Error parsing stored user data:', error);
        }
      }

      // Calculate login streak
      const streakData = calculateLoginStreak(
        existingUser?.lastLoginDate,
        existingUser?.loginStreak || 0,
        existingUser?.longestStreak || 0
      );

      const mockUser: User = {
        email,
        name: existingUser?.name || 'John Doe',
        location: existingUser?.location || 'Nigeria',
        accountNumber: existingUser?.accountNumber || '1234567890',
        walletBalance: existingUser?.walletBalance || 1000,
        totalEarnings: existingUser?.totalEarnings,
        availableWithdrawal: existingUser?.availableWithdrawal,
        level: existingUser?.level,
        levelName: existingUser?.levelName,
        levelProgress: existingUser?.levelProgress,
        totalWithdrawn: existingUser?.totalWithdrawn || 0,
        withdrawalLimit: existingUser?.withdrawalLimit,
        withdrawalCooldown: existingUser?.withdrawalCooldown,
        subscriptionStatus: existingUser?.subscriptionStatus || 'Inactive',
        kyc: existingUser?.kyc,
        // Include streak data
        ...streakData
      };

      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <UserContext.Provider value={{ user, loading, setUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

export type UserKycStatus = {
  completed: string[]; // array of KycRequirement.id
};