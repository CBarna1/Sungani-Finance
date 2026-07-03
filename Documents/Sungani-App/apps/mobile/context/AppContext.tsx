import React, { createContext, useState, useContext } from 'react';

interface CategoryAllocation {
  name: string;
  percentage: number;
  icon: string;
  color: string;
  amount: number;
  accountNumber?: string;
  accountType?: 'mobile_money' | 'bank_account';
  accountName?: string;
  provider?: string; // "MTN" | "Airtel" | "FNB" | etc
}

interface AppContextType {
  allocation: CategoryAllocation[] | null;
  setAllocation: (allocation: CategoryAllocation[]) => void;
  totalAmount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [allocation, setAllocation] = useState<CategoryAllocation[] | null>(null);

  const totalAmount = allocation
    ? allocation.reduce((sum, cat) => sum + cat.amount, 0)
    : 0;

  return (
    <AppContext.Provider value={{ allocation, setAllocation, totalAmount }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
