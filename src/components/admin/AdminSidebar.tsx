'use client';

import React from 'react';
import { Box, Stack, Typography, Link, Button, Divider } from '@mui/material';
import { usePathname } from 'next/navigation';
import NextLink from 'next/link';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { useNotification } from '@/context/NotificationContext';

const NAV_ITEMS = [
  { icon: 'dashboard', label: 'Dashboard', href: '/admin' },
  { icon: 'folder_open', label: 'Projects', href: '/admin/projects' },
  { icon: 'group', label: 'Account Management', href: '/admin/account-management', adminOnly: true },
];

const BOTTOM_NAV = [
  { icon: 'account_circle', label: 'Profile', href: '/admin/profile' },
];

interface AdminSidebarProps {
  isMinimized: boolean;
}

export default function AdminSidebar({ isMinimized }: AdminSidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const { showNotification } = useNotification();

  const handleLogout = async () => {
    try {
      showNotification('Sedang keluar...', 'info');
      await signOut({ callbackUrl: '/login' });
    } catch (error) {
      showNotification('Gagal keluar dari sistem. Silakan coba lagi.', 'error');
    }
  };

  // Filter items based on role
  const visibleNavItems = NAV_ITEMS.filter(item => {
    if (item.adminOnly && session?.user?.role !== 'admin') {
      return false;
    }
    return true;
  });

  return (
    <Box
      component="aside"
      sx={{
        width: isMinimized ? 80 : 260,
        height: '100vh',
        bgcolor: '#0f172a', // slate-900
        color: 'white',
        position: 'fixed',
        left: 0,
        top: 0,
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid #1e293b',
        zIndex: 50,
        transition: 'width 0.2s',
        overflow: 'hidden',
      }}
    >
      {/* Logo Section */}
      <Box sx={{ p: isMinimized ? 2 : 3, mb: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', justifyContent: isMinimized ? 'center' : 'flex-start' }}>
          <Box
            sx={{
              minWidth: 32,
              height: 32,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              borderRadius: 1,
            }}
          >
            <Image
              src="/logo-kemendukbangga.png"
              alt="Logo Kemendukbangga"
              width={32}
              height={32}
              style={{ objectFit: 'contain' }}
            />
          </Box>

          {!isMinimized && (
            <Stack>
              <Typography sx={{ fontWeight: 900, fontSize: '18px', letterSpacing: '0.05em', color: 'white' }}>
                DOCS HUB
              </Typography>
              <Typography sx={{ fontSize: '10px', color: '#64748b', fontWeight: 700, letterSpacing: '0.1em' }}>
                KEMENDUKBANGGA/BKKBN
              </Typography>
            </Stack>
          )}
        </Stack>
      </Box>

      {/* Main Nav */}
      <Box sx={{ flexGrow: 1, px: 0 }}>
        <Stack spacing={0.5}>
          {visibleNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                component={NextLink}
                href={item.href}
                underline="none"
                sx={{
                  px: isMinimized ? 0 : 3,
                  py: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: isMinimized ? 'center' : 'flex-start',
                  gap: 1.5,
                  color: isActive ? '#60a5fa' : '#94a3b8',
                  bgcolor: isActive ? 'rgba(30, 41, 59, 1)' : 'transparent',
                  borderLeft: isActive && !isMinimized ? '2px solid #2563eb' : '2px solid transparent',
                  transition: 'all 0.2s',
                  '&:hover': {
                    bgcolor: '#1e293b',
                    color: 'white',
                  },
                  '&:active': {
                    transform: 'scale(0.98)',
                  },
                }}
                title={isMinimized ? item.label : ''}
              >
                <Box component="span" className="material-symbols-outlined">
                  {item.icon}
                </Box>
                {!isMinimized && (
                  <Typography sx={{ fontSize: '14px', fontWeight: isActive ? 600 : 400, color: 'inherit' }}>
                    {item.label}
                  </Typography>
                )}
              </Link>
            );
          })}
        </Stack>
      </Box>


      {/* Bottom Nav */}
      <Box sx={{ p: isMinimized ? 1 : 2, borderTop: '1px solid #1e293b' }}>
        <Stack spacing={0.5}>
          {BOTTOM_NAV.map((item) => (
            <Link
              key={item.label}
              component={NextLink}
              href={item.href}
              underline="none"
              sx={{
                px: isMinimized ? 0 : 2,
                py: 1.2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: isMinimized ? 'center' : 'flex-start',
                gap: 1.5,
                color: '#94a3b8',
                borderRadius: 1,
                transition: 'all 0.2s',
                '&:hover': {
                  bgcolor: '#1e293b',
                  color: 'white',
                },
              }}
              title={isMinimized ? item.label : ''}
            >
              <Box component="span" className="material-symbols-outlined">
                {item.icon}
              </Box>
              {!isMinimized && (
                <Typography sx={{ fontSize: '14px', color: 'inherit' }}>{item.label}</Typography>
              )}
            </Link>
          ))}

          {/* Logout Button */}
          <Box
            onClick={handleLogout}
            sx={{
              px: isMinimized ? 0 : 2,
              py: 1.2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: isMinimized ? 'center' : 'flex-start',
              gap: 1.5,
              color: '#f87171', // red-400
              borderRadius: 1,
              cursor: 'pointer',
              transition: 'all 0.2s',
              '&:hover': {
                bgcolor: 'rgba(248, 113, 113, 0.1)',
                color: '#ef4444',
              },
            }}
            title={isMinimized ? 'Logout' : ''}
          >
            <Box component="span" className="material-symbols-outlined">
              logout
            </Box>
            {!isMinimized && (
              <Typography sx={{ fontSize: '14px', color: 'inherit', fontWeight: 600 }}>Logout</Typography>
            )}
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}

