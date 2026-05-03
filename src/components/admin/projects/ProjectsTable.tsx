'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Stack, Button, CircularProgress, Skeleton, IconButton, Menu, MenuItem } from '@mui/material';
import { useRouter } from 'next/navigation';
import { ProjectListItemDTO } from '@/types/project.types';
import { useNotification } from '@/context/NotificationContext';

export default function ProjectsTable() {
  const router = useRouter();
  const { showNotification } = useNotification();
  const [projects, setProjects] = useState<ProjectListItemDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/projects');
      const result = await response.json();
      if (result.success) {
        setProjects(result.data);
      } else {
        showNotification(result.message || 'Gagal mengambil data project', 'error');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      showNotification('Terjadi kesalahan koneksi', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenMenu = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedProjectId(id);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSelectedProjectId(null);
  };

  const handleDeleteProject = async () => {
    if (!selectedProjectId) return;
    
    if (!confirm('Apakah Anda yakin ingin menghapus project ini?')) return;

    try {
      const response = await fetch(`/api/projects/${selectedProjectId}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      
      if (result.success) {
        showNotification('Project berhasil dihapus', 'success');
        fetchProjects();
      } else {
        showNotification(result.message || 'Gagal menghapus project', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan saat menghapus project', 'error');
    } finally {
      handleCloseMenu();
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ bgcolor: 'white', border: '1px solid #c3c6d7', borderRadius: 3, p: 4 }}>
        <Stack spacing={2}>
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} variant="rectangular" height={60} sx={{ borderRadius: 1 }} />
          ))}
        </Stack>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: 'white',
        border: '1px solid #c3c6d7',
        borderRadius: 3,
        overflow: 'hidden',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
      }}
    >
      <Box sx={{ overflowX: 'auto' }}>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <Box
            component="thead"
            sx={{ bgcolor: '#f3f3fe', borderBottom: '1px solid #c3c6d7' }}
          >
            <Box component="tr">
              {[
                'Project Name',
                'Category',
                'Versions',
                'Members',
                'Status',
                'Last Updated',
                '',
              ].map((head) => (
                <Box
                  key={head}
                  component="th"
                  sx={{
                    px: 3,
                    py: 2,
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#434655',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {head}
                </Box>
              ))}
            </Box>
          </Box>
          <Box component="tbody">
            {projects.length === 0 ? (
              <Box component="tr">
                <Box component="td" colSpan={7} sx={{ px: 3, py: 8, textAlign: 'center' }}>
                  <Typography sx={{ color: '#737686', fontSize: '14px' }}>
                    Belum ada project dokumentasi.
                  </Typography>
                  <Button 
                    variant="text" 
                    onClick={() => router.push('/admin/projects/new')}
                    sx={{ mt: 1, textTransform: 'none', color: '#004ac6', fontWeight: 600 }}
                  >
                    Buat Project Pertama
                  </Button>
                </Box>
              </Box>
            ) : (
              projects.map((project) => (
                <Box
                  key={project.id}
                  component="tr"
                  sx={{
                    borderBottom: '1px solid #c3c6d7',
                    '&:last-child': { borderBottom: 'none' },
                    '&:hover': { bgcolor: '#faf8ff' },
                    transition: 'background-color 0.2s',
                  }}
                >
                  <Box component="td" sx={{ px: 3, py: 2 }}>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: '#d5e0f8',
                          borderRadius: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Box
                          component="span"
                          className="material-symbols-outlined"
                          sx={{ color: '#004ac6', fontSize: 18 }}
                        >
                          {project.icon || 'folder'}
                        </Box>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: '14px', fontWeight: 600, color: '#191b23' }}>
                          {project.name}
                        </Typography>
                        <Typography sx={{ fontSize: '11px', color: '#434655' }}>
                          {project.slug}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                  <Box component="td" sx={{ px: 3, py: 2 }}>
                    <Box
                      sx={{
                        display: 'inline-block',
                        px: 1,
                        py: 0.5,
                        bgcolor: '#ededf9',
                        borderRadius: 1,
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#545f73',
                        textTransform: 'uppercase',
                      }}
                    >
                      {project.category || 'Uncategorized'}
                    </Box>
                  </Box>
                  <Box component="td" sx={{ px: 3, py: 2 }}>
                    <Typography sx={{ fontSize: '13px', color: '#191b23' }}>
                      {project._count.versions} Versions
                    </Typography>
                  </Box>
                  <Box component="td" sx={{ px: 3, py: 2 }}>
                    <Typography sx={{ fontSize: '13px', color: '#191b23' }}>
                      {project._count.members} Members
                    </Typography>
                  </Box>
                  <Box component="td" sx={{ px: 3, py: 2 }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          bgcolor: project.isActive ? '#22c55e' : '#94a3b8',
                        }}
                      />
                      <Typography sx={{ fontSize: '13px', color: '#191b23' }}>
                        {project.isActive ? 'Active' : 'Inactive'}
                      </Typography>
                    </Stack>
                  </Box>
                  <Box component="td" sx={{ px: 3, py: 2 }}>
                    <Typography sx={{ fontSize: '13px', color: '#434655', fontFamily: 'monospace' }}>
                      {new Date(project.updatedAt).toLocaleDateString('id-ID')}
                    </Typography>
                  </Box>
                  <Box component="td" sx={{ px: 3, py: 1.5, textAlign: 'right' }}>
                    <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => router.push(`/admin/projects/${project.id}`)}
                        sx={{
                          fontSize: '11px',
                          py: 0.2,
                          px: 1.5,
                          minWidth: 60,
                          textTransform: 'none',
                          color: '#434655',
                          borderColor: '#c3c6d7',
                          borderRadius: 1.5,
                          '&:hover': { bgcolor: '#f3f3fe', borderColor: '#004ac6', color: '#004ac6' }
                        }}
                      >
                        Detail
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => router.push(`/admin/projects/${project.id}/editor`)}
                        startIcon={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: '14px !important' }}>edit_note</Box>}
                        sx={{
                          fontSize: '11px',
                          py: 0.2,
                          px: 1.5,
                          minWidth: 100,
                          textTransform: 'none',
                          bgcolor: '#004ac6',
                          borderRadius: 1.5,
                          boxShadow: 'none',
                          '&:hover': { bgcolor: '#003ea8', boxShadow: 'none' }
                        }}
                      >
                        Open Editor
                      </Button>
                    </Stack>
                  </Box>
                </Box>
              ))
            )}
          </Box>
        </Box>
      </Box>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
      >
        <MenuItem onClick={() => {
          router.push(`/admin/projects/${selectedProjectId}/edit`);
          handleCloseMenu();
        }}>
          Edit Project
        </MenuItem>
        <MenuItem onClick={() => {
          router.push(`/admin/projects/${selectedProjectId}/editor`);
          handleCloseMenu();
        }}>
          Open Editor
        </MenuItem>
        <MenuItem onClick={handleDeleteProject} sx={{ color: 'error.main' }}>
          Delete Project
        </MenuItem>
      </Menu>

      {/* Pagination Footer (Static for now) */}
      <Box
        sx={{
          p: 2,
          bgcolor: '#f3f3fe',
          borderTop: '1px solid #c3c6d7',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '13px', color: '#434655' }}>
          Showing {projects.length} of {projects.length} projects
        </Typography>
      </Box>
    </Box>
  );
}
