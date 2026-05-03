'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Avatar,
  Divider,
  CircularProgress,
} from '@mui/material';
import { formatDistanceToNow } from 'date-fns';
import { id as localeID } from 'date-fns/locale';

export default function RecentActivity({ sx }: { sx?: any }) {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await fetch('/api/admin/activities?limit=4&excludeUser=true');
        const result = await response.json();
        if (result.success) {
          setActivities(result.data);
        }
      } catch (error) {
        console.error('Failed to fetch activities', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const getActionLabel = (action: string) => {
    switch (action) {
      case 'created': return 'membuat';
      case 'updated': return 'memperbarui';
      case 'deleted': return 'menghapus';
      case 'restored': return 'memulihkan';
      case 'published': return 'mempublikasikan';
      case 'archived': return 'mengarsipkan';
      case 'member_added': return 'menambahkan anggota';
      default: return 'melakukan aksi';
    }
  };

  const getTargetLabel = (target: string) => {
    switch (target) {
      case 'project': return 'proyek';
      case 'section': return 'bagian';
      case 'page': return 'halaman';
      case 'version': return 'versi';
      case 'member': return 'anggota';
      case 'user': return 'user';
      default: return '';
    }
  };

  if (loading) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <CircularProgress size={24} sx={{ color: '#004ac6' }} />
      </Box>
    );
  }

  if (activities.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography sx={{ fontSize: '13px', color: '#94a3b8' }}>Belum ada aktivitas terbaru.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ border: '1px solid #c3c6d7', borderRadius: 2, bgcolor: 'white', overflow: 'hidden', ...sx }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #f1f5f9' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
          Aktivitas Terbaru
        </Typography>
      </Box>
      
      <Stack spacing={0} divider={<Divider sx={{ borderStyle: 'dashed', borderColor: '#f1f5f9' }} />}>
        {activities.map((activity) => (
          <Box
            key={activity.id}
            sx={{
              p: 2,
              transition: 'all 0.2s',
              '&:hover': { bgcolor: '#f8fafc' },
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: '13px',
                  fontWeight: 700,
                  bgcolor: '#004ac6',
                  color: 'white',
                  boxShadow: '0 2px 4px rgba(0, 74, 198, 0.2)',
                }}
              >
                {activity.actor.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Box sx={{ mb: 0.2 }}>
                  <Typography component="span" sx={{ fontSize: '12px', fontWeight: 700, color: '#191b23' }}>
                    {activity.actor.name}{' '}
                  </Typography>
                  <Typography component="span" sx={{ fontSize: '12px', color: '#737686' }}>
                    {getActionLabel(activity.action)}{' '}
                    {getTargetLabel(activity.target)}{' '}
                  </Typography>
                  <Typography
                    component="span"
                    sx={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#004ac6',
                    }}
                  >
                    {activity.targetName}
                  </Typography>
                  {activity.project && (
                    <Typography component="span" sx={{ fontSize: '12px', color: '#737686' }}>
                      {' '}di proyek <strong>{activity.project.name}</strong>
                    </Typography>
                  )}
                </Box>
                <Typography sx={{ fontSize: '11px', color: '#94a3b8' }}>
                  {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true, locale: localeID })}
                </Typography>
              </Box>
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
