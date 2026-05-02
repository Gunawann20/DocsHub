'use client';

import React from 'react';
import { Box } from '@mui/material';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminHeader from '@/components/admin/AdminHeader';
import TopProgressBar from '@/components/admin/TopProgressBar';
import { Suspense } from 'react';
import { AdminProvider, useAdmin } from '@/context/AdminContext';

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { isSidebarMinimized, setIsSidebarMinimized, headerActions } = useAdmin();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#faf8ff', overflow: 'hidden' }}>
      <Suspense fallback={null}>
        <TopProgressBar />
      </Suspense>
      {/* Sidebar (Fixed & Shared) */}
      <AdminSidebar isMinimized={isSidebarMinimized} />

      {/* Main Container Area */}
      <Box
        sx={{
          flexGrow: 1,
          ml: isSidebarMinimized ? '80px' : '260px',
          display: 'flex',
          flexDirection: 'column',
          transition: 'margin-left 0.2s',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Header (Shared) */}
        <AdminHeader
          onToggle={() => setIsSidebarMinimized(!isSidebarMinimized)}
          searchPlaceholder="Search admin console..."
          action={headerActions}
        />

        {/* Scrollable Content Area */}
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            overflowY: 'auto',
            p: { xs: 1.5, md: 2.5 },
            background: 'linear-gradient(180deg, #f3f3fe 0%, #faf8ff 100%)'
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AdminProvider>
  );
}
