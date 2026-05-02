'use client';

import React, { createContext, useContext, useState } from 'react';

interface AdminContextType {
  headerActions: React.ReactNode | null;
  setHeaderActions: (actions: React.ReactNode | null) => void;
  isSidebarMinimized: boolean;
  setIsSidebarMinimized: (minimized: boolean) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [headerActions, setHeaderActions] = useState<React.ReactNode | null>(null);
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false);

  return (
    <AdminContext.Provider value={{ headerActions, setHeaderActions, isSidebarMinimized, setIsSidebarMinimized }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
