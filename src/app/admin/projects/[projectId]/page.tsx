'use client';

import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Stack,
  TextField,
  Button,
  Paper,
  InputAdornment,
  MenuItem,
  Select,
  Switch,
  Breadcrumbs,
  Link as MuiLink,
  FormControl,
  FormHelperText,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import Grid from '@mui/material/Grid';
import NextLink from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateProjectSchema } from '@/schemas/project.schema';
import { useNotification } from '@/context/NotificationContext';

const COMMON_ICONS = [
  'folder', 'api', 'terminal', 'menu_book', 'description', 'settings', 
  'security', 'storage', 'cloud', 'code', 'link', 'database', 
  'lan', 'analytics', 'architecture', 'integration_instructions',
  'verified_user', 'monitoring', 'history', 'auto_stories'
];

export default function ProjectEditPage() {
  const params = useParams();
  const router = useRouter();
  const { showNotification } = useNotification();
  const [loading, setLoading] = React.useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [deleteConfirmSlug, setDeleteConfirmSlug] = React.useState('');

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      category: 'aplikasi',
      icon: 'folder',
      isActive: true,
    },
  });

  // Load project data
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await fetch(`/api/projects/${params.projectId}`);
        const result = await response.json();
        if (result.success) {
          reset({
            name: result.data.name,
            slug: result.data.slug,
            description: result.data.description || '',
            category: result.data.category || 'aplikasi',
            icon: result.data.icon || 'folder',
            isActive: result.data.isActive,
          });
        } else {
          showNotification('Gagal mengambil data project', 'error');
        }
      } catch (error) {
        showNotification('Terjadi kesalahan saat mengambil data', 'error');
      } finally {
        setLoading(false);
      }
    };

    if (params.projectId) {
      fetchProject();
    }
  }, [params.projectId, reset, showNotification]);

  const onSubmit = async (data: any) => {
    try {
      const response = await fetch(`/api/projects/${params.projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        showNotification('Project berhasil diperbarui!', 'success');
        router.push('/admin/projects');
        router.refresh();
      } else {
        showNotification(result.message || 'Gagal memperbarui project', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan sistem', 'error');
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/projects/${params.projectId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        showNotification('Project berhasil dihapus', 'success');
        router.push('/admin/projects');
        router.refresh();
      } else {
        showNotification(result.message || 'Gagal menghapus project', 'error');
      }
    } catch (error) {
      showNotification('Terjadi kesalahan koneksi', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteModalOpen(false);
      setDeleteConfirmSlug('');
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: '400px' }}>
        <Stack spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress size={32} thickness={5} sx={{ color: '#004ac6' }} />
          <Typography sx={{ fontSize: '14px', color: '#545f73', fontWeight: 500 }}>Loading project settings...</Typography>
        </Stack>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: '1024px', mx: 'auto', width: '100%' }}>
      {/* Breadcrumbs & Title */}
      <Box sx={{ mb: 2 }}>
        <Breadcrumbs
          separator={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16, color: '#737686' }}>chevron_right</Box>}
          sx={{ mb: 2 }}
        >
          <MuiLink component={NextLink} href="/admin/projects" underline="hover" sx={{ fontSize: '13px', color: '#737686' }}>
            Projects
          </MuiLink>
          <Typography sx={{ fontSize: '13px', fontWeight: 600, color: '#191b23' }}>
            Edit Project
          </Typography>
        </Breadcrumbs>
        <Typography variant="h1" sx={{ fontSize: '28px', fontWeight: 800, color: '#191b23', mb: 1, tracking: '-0.02em' }}>
          {watch('name') || 'Edit Project'}
        </Typography>
        <Typography sx={{ fontSize: '14px', color: '#545f73' }}>
          Update your project identity, branding, and visibility settings.
        </Typography>
      </Box>

      {/* Main Form Card */}
      <Paper
        elevation={0}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          borderRadius: 3,
          border: '1px solid #c3c6d7',
          overflow: 'hidden',
          bgcolor: 'white',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        }}
      >
        <Box sx={{ p: 3 }}>
          <Stack spacing={3.5}>
            {/* 1. Identity Section */}
            <Box>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                      Project Name
                    </Typography>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          placeholder="e.g. Atlas Core SDK"
                          size="small"
                          error={!!errors.name}
                          helperText={errors.name?.message as string}
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: 'white' } }}
                        />
                      )}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                      Project Slug
                    </Typography>
                    <Controller
                      name="slug"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          size="small"
                          disabled
                          error={!!errors.slug}
                          helperText={errors.slug?.message as string}
                          slotProps={{
                            input: {
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Typography sx={{ fontSize: '11px', color: '#545f73', fontFamily: 'monospace', bgcolor: '#ededf9', px: 1, py: 0.5, borderRadius: 1, ml: -1 }}>
                                    docshub.com/
                                  </Typography>
                                </InputAdornment>
                              ),
                              sx: { fontSize: '13px', fontFamily: 'monospace', color: '#545f73' },
                            },
                          }}
                          sx={{ '& .MuiInputBase-root': { borderRadius: 1.5, bgcolor: '#f5f5f5' } }}
                        />
                      )}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </Box>

            {/* 2. Branding Section */}
            <Box sx={{ pt: 3.5, borderTop: '1px solid #f0f0f5' }}>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                      Selected Icon
                    </Typography>
                    <Controller
                      name="icon"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          placeholder="Icon name..."
                          size="small"
                          slotProps={{
                            input: {
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Box 
                                    className="material-symbols-outlined" 
                                    sx={{ 
                                      fontSize: 24, 
                                      color: '#004ac6',
                                      bgcolor: '#d5e0f8',
                                      p: 1,
                                      borderRadius: 2,
                                      display: 'flex'
                                    }}
                                  >
                                    {field.value || 'folder'}
                                  </Box>
                                </InputAdornment>
                              ),
                            }
                          }}
                          sx={{ '& .MuiInputBase-root': { borderRadius: 2, bgcolor: 'white' } }}
                        />
                      )}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                      Quick Select Icon
                    </Typography>
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        flexWrap: 'wrap',
                        gap: 0.75, 
                        p: 1.5, 
                        border: '1px solid #e1e2ed', 
                        borderRadius: 2, 
                        bgcolor: '#fafafa'
                      }}
                    >
                      {COMMON_ICONS.map((icon) => (
                        <Box
                          key={icon}
                          onClick={() => setValue('icon', icon, { shouldValidate: true })}
                          className="material-symbols-outlined"
                          sx={{
                            fontSize: 22,
                            p: 1,
                            cursor: 'pointer',
                            borderRadius: 1.5,
                            color: watch('icon') === icon ? '#004ac6' : '#737686',
                            bgcolor: watch('icon') === icon ? '#d5e0f8' : 'white',
                            border: '1px solid',
                            borderColor: watch('icon') === icon ? '#004ac6' : '#e1e2ed',
                            '&:hover': { borderColor: '#004ac6', color: '#004ac6', transform: 'translateY(-2px)' },
                            transition: 'all 0.2s'
                          }}
                        >
                          {icon}
                        </Box>
                      ))}
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </Box>

            {/* 3. Description Section */}
            <Box sx={{ pt: 3.5, borderTop: '1px solid #f0f0f5' }}>
              <Stack spacing={1}>
                <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                  Description
                </Typography>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      multiline
                      rows={2}
                      placeholder="Briefly describe the purpose of this documentation project..."
                      error={!!errors.description}
                      helperText={errors.description?.message as string}
                      sx={{ '& .MuiInputBase-root': { borderRadius: 2, bgcolor: 'white' } }}
                    />
                  )}
                />
              </Stack>
            </Box>

            {/* 4. Taxonomy & Access */}
            <Box sx={{ pt: 3.5, borderTop: '1px solid #f0f0f5' }}>
              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                      Category
                    </Typography>
                    <Controller
                      name="category"
                      control={control}
                      render={({ field }) => (
                        <FormControl fullWidth size="small" error={!!errors.category}>
                          <Select 
                            {...field} 
                            sx={{ 
                              borderRadius: 2, 
                              bgcolor: 'white',
                              '& .MuiSelect-select': { py: 1.5, px: 2, fontSize: '14px', fontWeight: 500 }
                            }}
                          >
                            <MenuItem value="aplikasi">Aplikasi</MenuItem>
                            <MenuItem value="website">Website</MenuItem>
                            <MenuItem value="mobile">Mobile App</MenuItem>
                            <MenuItem value="api">API Service</MenuItem>
                            <MenuItem value="internal">Internal Tool</MenuItem>
                            <MenuItem value="library">Library / Framework</MenuItem>
                          </Select>
                          {errors.category && <FormHelperText>{errors.category.message as string}</FormHelperText>}
                        </FormControl>
                      )}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack spacing={1}>
                    <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#191b23', textTransform: 'uppercase' }}>
                      Access Control
                    </Typography>
                    <Controller
                      name="isActive"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <Box 
                          onClick={() => onChange(!value)}
                          sx={{ 
                            p: 1.5, 
                            border: '1px solid',
                            borderColor: value ? '#004ac6' : '#c3c6d7', 
                            borderRadius: 2, 
                            bgcolor: value ? '#f3f7ff' : '#fafafa', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'space-between',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            '&:hover': { borderColor: '#004ac6', bgcolor: '#f3f7ff' }
                          }}
                        >
                          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                            <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: value ? '#004ac6' : '#ededf9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Box component="span" className="material-symbols-outlined" sx={{ color: value ? 'white' : '#545f73', fontSize: 18 }}>
                                {value ? 'public' : 'lock'}
                              </Box>
                            </Box>
                            <Box>
                              <Typography sx={{ fontSize: '13px', fontWeight: 700, color: '#191b23' }}>{value ? 'Public' : 'Private'}</Typography>
                              <Typography sx={{ fontSize: '11px', color: '#545f73' }}>{value ? 'Visible to everyone' : 'Only for internal team'}</Typography>
                            </Box>
                          </Stack>
                          <Switch size="small" checked={value} onChange={(e) => onChange(e.target.checked)} />
                        </Box>
                      )}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </Box>
          </Stack>
        </Box>

        {/* Footer Actions */}
        <Box sx={{ bgcolor: '#ededf9', p: 1.5, borderTop: '1px solid #c3c6d7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button
            onClick={() => setDeleteModalOpen(true)}
            startIcon={<Box component="span" className="material-symbols-outlined" sx={{ fontSize: '18px !important' }}>delete</Box>}
            sx={{
              color: '#d32f2f',
              textTransform: 'none',
              fontSize: '13px',
              fontWeight: 600,
              '&:hover': { bgcolor: '#ffebee' }
            }}
          >
            Delete Project
          </Button>

          <Stack direction="row" spacing={2}>
            <Button
              component={NextLink}
              href="/admin/projects"
              disabled={isSubmitting || isDeleting}
              sx={{
                px: 3,
                py: 1,
                border: '1px solid #c3c6d7',
                color: '#191b23',
                textTransform: 'uppercase',
                fontSize: '11px',
                fontWeight: 700,
                borderRadius: 1,
                '&:hover': { bgcolor: '#e1e2ed' },
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting || isDeleting}
              startIcon={isSubmitting && <CircularProgress size={16} color="inherit" />}
              sx={{
                px: 3,
                py: 1,
                bgcolor: '#004ac6',
                color: 'white',
                textTransform: 'uppercase',
                fontSize: '11px',
                fontWeight: 700,
                borderRadius: 1,
                boxShadow: 'none',
                '&:hover': { bgcolor: '#003ea8', boxShadow: 'none' },
              }}
            >
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </Stack>
        </Box>
      </Paper>

      {/* Delete Confirmation Modal */}
      <Dialog
        open={deleteModalOpen}
        onClose={() => !isDeleting && setDeleteModalOpen(false)}
        slotProps={{
          paper: {
            sx: { borderRadius: 3, p: 1, maxWidth: '400px' }
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, fontSize: '20px', color: '#191b23' }}>
          Hapus Project?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontSize: '14px', color: '#545f73', mb: 2 }}>
            Apakah Anda yakin ingin menghapus project <strong>{watch('name')}</strong>? 
            Tindakan ini tidak dapat dibatalkan dan semua dokumentasi terkait akan ikut terhapus.
          </DialogContentText>
          <Box sx={{ p: 2, bgcolor: '#fff5f5', borderRadius: 2, border: '1px solid #fed7d7', mb: 2 }}>
            <Typography sx={{ fontSize: '12px', color: '#c53030', fontWeight: 600, mb: 1 }}>
              Ketik slug project untuk konfirmasi: <strong>{watch('slug')}</strong>
            </Typography>
            <TextField
              fullWidth
              size="small"
              placeholder="Masukkan slug di sini..."
              value={deleteConfirmSlug}
              onChange={(e) => setDeleteConfirmSlug(e.target.value)}
              autoComplete="off"
              sx={{ '& .MuiInputBase-root': { bgcolor: 'white' } }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button 
            onClick={() => {
              setDeleteModalOpen(false);
              setDeleteConfirmSlug('');
            }} 
            disabled={isDeleting}
            sx={{ color: '#545f73', fontWeight: 600, textTransform: 'none' }}
          >
            Batal
          </Button>
          <Button 
            onClick={handleDelete}
            variant="contained"
            disabled={isDeleting || deleteConfirmSlug !== watch('slug')}
            sx={{ 
              bgcolor: '#d32f2f', 
              fontWeight: 700, 
              textTransform: 'none',
              borderRadius: 2,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#b71c1c', boxShadow: 'none' },
              '&.Mui-disabled': { bgcolor: '#f0f0f5', color: '#c3c6d7' }
            }}
          >
            {isDeleting ? 'Menghapus...' : 'Ya, Hapus Project'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
