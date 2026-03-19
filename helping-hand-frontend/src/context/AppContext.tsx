"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppState, UserRole, RequestStatus } from '../types';
import { initialAppState } from '../data/mockData';

interface AppContextType {
  state: AppState;
  setRole: (role: UserRole) => void;
  updateRequestStatus: (requestId: string, newStatus: RequestStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>(initialAppState);

  const setRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
  };

  const updateRequestStatus = (requestId: string, newStatus: RequestStatus) => {
    setState((prev) => ({
      ...prev,
      beneficiaryRequests: prev.beneficiaryRequests.map((req) =>
        req.id === requestId ? { ...req, status: newStatus } : req
      ),
    }));
  };

  return (
    <AppContext.Provider value={{ state, setRole, updateRequestStatus }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};