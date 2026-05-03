'use client';

import React from 'react';
import { Box, Stack, TextField, Button, Avatar, Link, InputAdornment, IconButton, Menu, MenuItem, Divider, Badge, Typography, CircularProgress } from '@mui/material';
import { signOut, useSession } from 'next-auth/react';
import NextLink from 'next/link';

interface AdminHeaderProps {
  onToggle: () => void;
  action?: React.ReactNode;
  searchPlaceholder?: string;
}

export default function AdminHeader({ onToggle, action, searchPlaceholder = 'Search resources...' }: AdminHeaderProps) {
  const { data: session } = useSession();
  const [notifAnchor, setNotifAnchor] = React.useState<null | HTMLElement>(null);
  const [historyAnchor, setHistoryAnchor] = React.useState<null | HTMLElement>(null);
  const [activities, setActivities] = React.useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = React.useState(false);

  const handleNotifOpen = (event: React.MouseEvent<HTMLElement>) => setNotifAnchor(event.currentTarget);
  const handleNotifClose = () => setNotifAnchor(null);

  const fetchActivities = async () => {
    setLoadingHistory(true);
    try {
      const res = await fetch('/api/admin/activities?limit=5&mine=true');
      const result = await res.json();
      if (result.success) {
        setActivities(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch activities');
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleHistoryOpen = (event: React.MouseEvent<HTMLElement>) => {
    setHistoryAnchor(event.currentTarget);
    fetchActivities();
  };
  const handleHistoryClose = () => setHistoryAnchor(null);

  const getActivityIcon = (target: string) => {
    switch (target) {
      case 'user': return 'person';
      case 'project': return 'inventory_2';
      case 'page': return 'description';
      case 'member': return 'group';
      default: return 'history';
    }
  };

  const formatTime = (date: string) => {
    const now = new Date();
    const past = new Date(date);
    const diffInMins = Math.floor((now.getTime() - past.getTime()) / 60000);
    
    if (diffInMins < 1) return 'Just now';
    if (diffInMins < 60) return `${diffInMins} mins ago`;
    const diffInHours = Math.floor(diffInMins / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return past.toLocaleDateString();
  };

  return (
    <Box
      component="header"
      sx={{
        height: 64,
        minHeight: 64,
        bgcolor: 'white',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 2,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexGrow: 1 }}>
        {/* Toggle Button */}
        <IconButton
          onClick={onToggle}
          size="small"
          sx={{ color: '#475569', '&:hover': { bgcolor: '#f1f5f9' } }}
        >
          <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 24 }}>
            menu
          </Box>
        </IconButton>

        {/* Search Bar */}
        <TextField
          placeholder={searchPlaceholder}
          size="small"
          sx={{ 
            width: '100%', 
            maxWidth: 400,
            '& .MuiInputBase-root': {
              bgcolor: '#f3f3fe',
              borderRadius: 2,
              border: 'none',
              '& fieldset': { border: 'none' },
              '&:hover': { bgcolor: '#eeefff' },
            }
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Box
                    component="span"
                    className="material-symbols-outlined"
                    sx={{ color: '#94a3b8', fontSize: 18 }}
                  >
                    search
                  </Box>
                </InputAdornment>
              ),
              sx: { fontSize: '14px' },
            },
          }}
        />
      </Stack>

      <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
        {action}
        
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', borderLeft: '1px solid #e2e8f0', pl: 3 }}>
          <IconButton onClick={handleNotifOpen} size="small" sx={{ color: '#475569' }}>
            <Badge variant="dot" color="error" overlap="circular">
              <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 22 }}>notifications</Box>
            </Badge>
          </IconButton>

          <IconButton onClick={handleHistoryOpen} size="small" sx={{ color: '#475569' }}>
            <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 22 }}>history</Box>
          </IconButton>

          <Avatar
            component={NextLink}
            href="/admin/profile"
            sx={{ 
              width: 32, 
              height: 32, 
              border: '1px solid #e2e8f0', 
              cursor: 'pointer', 
              ml: 1,
              bgcolor: 'primary.main',
              fontSize: '14px',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            {session?.user?.name?.charAt(0).toUpperCase() || 'U'}
          </Avatar>
        </Stack>
      </Stack>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notifAnchor}
        open={Boolean(notifAnchor)}
        onClose={handleNotifClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        slotProps={{
          paper: {
            sx: {
              width: 320,
              mt: 1.5,
              borderRadius: 3,
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
              border: '1px solid #f1f5f9',
            }
          }
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography sx={{ fontWeight: 700, fontSize: '14px', color: '#1e293b' }}>Notifications</Typography>
        </Box>
        <Divider />
        <MenuItem onClick={handleNotifClose} sx={{ py: 1.5, px: 2 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#eff6ff', color: '#2563eb' }}>
              <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>upload_file</Box>
            </Avatar>
            <Box>
              <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', mb: 0.2 }}>New project uploaded</Typography>
              <Typography sx={{ fontSize: '11px', color: '#64748b' }}>Project "Atlas UI" is ready for review.</Typography>
              <Typography sx={{ fontSize: '10px', color: '#94a3b8', mt: 0.5 }}>2 mins ago</Typography>
            </Box>
          </Stack>
        </MenuItem>
        <MenuItem onClick={handleNotifClose} sx={{ py: 1.5, px: 2 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#fef2f2', color: '#dc2626' }}>
              <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>error_outline</Box>
            </Avatar>
            <Box>
              <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', mb: 0.2 }}>System Alert</Typography>
              <Typography sx={{ fontSize: '11px', color: '#64748b' }}>Database connection reached 80% limit.</Typography>
              <Typography sx={{ fontSize: '10px', color: '#94a3b8', mt: 0.5 }}>1 hour ago</Typography>
            </Box>
          </Stack>
        </MenuItem>
        <Divider />
        <Box sx={{ p: 1, textAlign: 'center' }}>
          <Button size="small" fullWidth sx={{ textTransform: 'none', fontSize: '12px', fontWeight: 600, color: '#2563eb' }}>
            View all notifications
          </Button>
        </Box>
      </Menu>

      {/* History Menu */}
      <Menu
        anchorEl={historyAnchor}
        open={Boolean(historyAnchor)}
        onClose={handleHistoryClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        slotProps={{
          paper: {
            sx: {
              width: 300,
              mt: 1.5,
              borderRadius: 3,
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
              border: '1px solid #f1f5f9',
            }
          }
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography sx={{ fontWeight: 700, fontSize: '14px', color: '#1e293b' }}>Aktivitas Saya</Typography>
        </Box>
        <Divider />
        
        {loadingHistory ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <CircularProgress size={20} />
          </Box>
        ) : activities.length === 0 ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography sx={{ fontSize: '12px', color: '#94a3b8' }}>Belum ada aktivitas</Typography>
          </Box>
        ) : (
          activities.map((activity) => (
            <MenuItem key={activity.id} onClick={handleHistoryClose} sx={{ py: 1.2, px: 2 }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18, color: '#94a3b8' }}>
                  {getActivityIcon(activity.target)}
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '12px', color: '#1e293b' }}>
                    {activity.action.charAt(0).toUpperCase() + activity.action.slice(1)} <b>{activity.targetName || activity.target}</b>
                  </Typography>
                  <Typography sx={{ fontSize: '10px', color: '#94a3b8' }}>{formatTime(activity.createdAt)}</Typography>
                </Box>
              </Stack>
            </MenuItem>
          ))
        )}
        <Divider />
        <Box sx={{ p: 1, textAlign: 'center' }}>
          <Button size="small" fullWidth sx={{ textTransform: 'none', fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
            Clear history
          </Button>
        </Box>
      </Menu>
    </Box>
  );
}
