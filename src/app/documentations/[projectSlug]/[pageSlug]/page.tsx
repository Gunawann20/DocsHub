'use client';

import React from 'react';
import { 
  Box, 
  Typography, 
  Breadcrumbs, 
  Link as MuiLink,
  ThemeProvider,
  CssBaseline,
  Stack,
  Divider,
  Skeleton,
  Alert
} from '@mui/material';
import { motion } from 'framer-motion';
import NextLink from 'next/link';
import { useParams } from 'next/navigation';
import { theme } from '../../../theme';
import TopNavBar from '@/components/TopNavBar';
import SideNavBar from '@/components/SideNavBar';
import RightSideBar from '@/components/RightSideBar';
import { formatDate } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';

export default function DocumentationDetailPage() {
  const params = useParams();
  const projectSlug = params?.projectSlug as string;
  const pageSlug = params?.pageSlug as string;

  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const searchParams = useSearchParams();
  const versionId = searchParams.get('v');

  React.useEffect(() => {
    const fetchData = async () => {
      if (!projectSlug || !pageSlug) return;
      
      setLoading(true);
      try {
        const url = `/api/public/documentations/${projectSlug}/${pageSlug}${versionId ? `?v=${versionId}` : ''}`;
        const response = await fetch(url);
        const result = await response.json();
        
        if (result.success) {
          setData(result.data);
        } else {
          setError(result.message);
        }
      } catch (err) {
        setError('Failed to load documentation');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectSlug, pageSlug, versionId]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
  };

  // Calculate Next/Prev Pages
  const { prevPage, nextPage } = React.useMemo(() => {
    if (!data?.structure) return { prevPage: null, nextPage: null };

    // Flatten all pages into a single array
    const flatPages: any[] = [];
    data.structure.forEach((section: any) => {
      section.pageVersions?.forEach((page: any) => {
        flatPages.push(page);
      });
    });

    const currentIndex = flatPages.findIndex(p => p.slug === pageSlug);
    
    return {
      prevPage: currentIndex > 0 ? flatPages[currentIndex - 1] : null,
      nextPage: currentIndex < flatPages.length - 1 ? flatPages[currentIndex + 1] : null
    };
  }, [data, pageSlug]);

  // Calculate current section's pages for RightSideBar
  const currentSectionPages = React.useMemo(() => {
    if (!data?.structure) return [];
    
    const section = data.structure.find((s: any) => 
      s.pageVersions?.some((p: any) => p.slug === pageSlug)
    );
    
    return section?.pageVersions || [];
  }, [data, pageSlug]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TopNavBar />
      
      <Box sx={{ display: 'flex' }}>
        <SideNavBar 
          structure={data?.structure || []} 
          projectSlug={projectSlug}
          currentVersion={data?.version}
          allVersions={data?.allVersions || []}
        />
        
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            ml: { xs: 0, md: '280px' }, 
            mr: { xs: 0, lg: '260px' },
            pt: 12,
            pb: 8,
            px: { xs: 3, md: 8 },
            display: 'flex',
            justifyContent: 'center',
            minHeight: '100vh'
          }}
        >
          {loading ? (
            <Box sx={{ maxWidth: 800, width: '100%' }}>
              <Skeleton variant="text" width="40%" height={30} sx={{ mb: 4 }} />
              <Skeleton variant="rectangular" width="100%" height={60} sx={{ mb: 3, borderRadius: 2 }} />
              <Skeleton variant="text" width="100%" height={20} />
              <Skeleton variant="text" width="90%" height={20} />
              <Skeleton variant="rectangular" width="100%" height={400} sx={{ mt: 6, borderRadius: 3 }} />
            </Box>
          ) : error ? (
            <Box sx={{ maxWidth: 800, width: '100%', mt: 4 }}>
              <Alert severity="error">{error}</Alert>
            </Box>
          ) : (
            <Box sx={{ maxWidth: 800, width: '100%' }}>
              {/* Breadcrumbs */}
              <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
                <Breadcrumbs 
                  separator={<span className="material-symbols-outlined" style={{ fontSize: '16px' }}>chevron_right</span>}
                  sx={{ mb: 4, '& .MuiBreadcrumbs-li': { fontSize: '14px', color: 'text.secondary' } }}
                >
                  <MuiLink component={NextLink} href="/documentations" underline="hover" color="inherit">
                    Documentation
                  </MuiLink>
                  <MuiLink component={NextLink} href={`/documentations/${projectSlug}/${pageSlug}`} underline="hover" color="inherit">
                    {data?.project?.name}
                  </MuiLink>
                  <Typography color="text.primary" sx={{ fontSize: '14px', fontWeight: 500 }}>
                    {data?.currentPage?.title}
                  </Typography>
                </Breadcrumbs>
              </motion.div>

              {/* Header */}
              <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.1 }}>
                <Box sx={{ position: 'relative', mb: 6 }}>
                  <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
                    <Box 
                      sx={{ 
                        px: 1.5, 
                        py: 0.5, 
                        bgcolor: 'grey.800', 
                        color: 'white', 
                        borderRadius: '6px', 
                        fontSize: '11px', 
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                      }}
                    >
                      {data?.project?.name}
                    </Box>
                    <Box 
                      sx={{ 
                        px: 1.5, 
                        py: 0.5, 
                        bgcolor: 'grey.100', 
                        color: 'grey.700', 
                        borderRadius: '6px', 
                        fontSize: '11px', 
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        border: '1px solid',
                        borderColor: 'grey.200'
                      }}
                    >
                      v{data?.version?.version}
                    </Box>
                  </Stack>

                  <Typography 
                    variant="h1" 
                    sx={{ 
                      mb: 5, 
                      fontSize: { xs: '36px', md: '56px' }, 
                      fontWeight: 900, 
                      color: '#0f172a',
                      letterSpacing: '-0.04em',
                      lineHeight: 1.1
                    }}
                  >
                    {data?.currentPage?.title}
                  </Typography>


                  <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box 
                        sx={{ 
                          width: 36, 
                          height: 36, 
                          borderRadius: '10px', 
                          bgcolor: '#f1f5f9', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20, color: '#64748b' }}>edit_calendar</Box>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Last Updated
                        </Typography>
                        <Typography sx={{ fontSize: '14px', color: '#475569', fontWeight: 600 }}>
                          {formatDate(data?.currentPage?.updatedAt)}
                        </Typography>
                      </Box>
                    </Box>

                    <Divider orientation="vertical" flexItem sx={{ height: 24, alignSelf: 'center', borderColor: '#e2e8f0' }} />

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box 
                        sx={{ 
                          width: 36, 
                          height: 36, 
                          borderRadius: '10px', 
                          bgcolor: '#f1f5f9', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          border: '1px solid #e2e8f0'
                        }}
                      >
                        <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20, color: '#64748b' }}>timer</Box>
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Reading Time
                        </Typography>
                        <Typography sx={{ fontSize: '14px', color: '#475569', fontWeight: 600 }}>
                          5 min read
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Box>
              </motion.div>

              {/* Article Content */}
              <Box 
                className="tiptap-content"
                sx={{ 
                  '& h1:first-of-type': { display: 'none' }, // Hide duplicate title
                  '& h1': { mt: 2, mb: 4, fontWeight: 900, fontSize: '40px', color: '#0f172a', letterSpacing: '-0.04em' },
                  '& h2': { mt: 10, mb: 4, fontWeight: 800, fontSize: '30px', color: '#0f172a', letterSpacing: '-0.03em', borderBottom: '1px solid #f1f5f9', pb: 1.5 },
                  '& h3': { mt: 8, mb: 3, fontWeight: 700, fontSize: '24px', color: '#0f172a', letterSpacing: '-0.02em' },
                  '& p': { mb: 4, fontSize: '18px', lineHeight: 1.8, color: '#334155', fontWeight: 400 },
                  '& ul, & ol': { mb: 4, pl: 3.5, '& li': { mb: 1.5, fontSize: '18px', color: '#334155', pl: 1 } },
                  '& pre': { 
                    bgcolor: '#0f172a', color: '#f8fafc', p: 4, borderRadius: 4, 
                    overflowX: 'auto', mb: 5, fontSize: '15px', lineHeight: 1.7,
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  },
                  '& code': { 
                    bgcolor: '#f1f5f9', color: '#e11d48', px: 0.8, py: 0.3, borderRadius: 1.5, 
                    fontSize: '0.9em', fontWeight: 600, fontFamily: 'monospace' 
                  },
                  '& pre code': { bgcolor: 'transparent', color: 'inherit', p: 0, fontWeight: 400, fontSize: 'inherit' },
                  '& img': { maxWidth: '100%', borderRadius: 4, my: 6, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' },
                  '& blockquote': { 
                    borderLeft: '5px solid #2563eb', bgcolor: '#f8faff', 
                    m: 0, mb: 5, p: 4, borderRadius: '4px 16px 16px 4px',
                    '& p': { mb: 0, fontStyle: 'italic', color: '#1e40af', fontWeight: 500 }
                  },
                  '& table': { width: '100%', borderCollapse: 'collapse', mb: 4 },
                  '& th, & td': { border: '1px solid #e2e8f0', p: 2, textAlign: 'left' },
                  '& th': { bgcolor: '#f8fafc', fontWeight: 700 }
                }}
                dangerouslySetInnerHTML={{ __html: data?.currentPage?.content || '' }}
              />

              <Divider sx={{ my: 6 }} />
              
              {/* Pagination Footer */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 4, mb: 6 }}>
                {prevPage ? (
                  <Box 
                    component={NextLink} 
                    href={`/documentations/${projectSlug}/${prevPage.slug}${data?.version?.version ? `?v=${data.version.version}` : ''}`} 
                    sx={{ 
                      flex: 1, textDecoration: 'none', display: 'flex', flexDirection: 'column', 
                      alignItems: 'flex-start', p: 3, borderRadius: 4, border: '1px solid #e2e8f0',
                      bgcolor: 'white',
                      '&:hover': { 
                        bgcolor: '#f8fafc', 
                        borderColor: 'primary.main',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
                      }, 
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#94a3b8', letterSpacing: '0.15em', mb: 1.5, textTransform: 'uppercase' }}>
                      Previous Page
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: '#0f172a' }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#2563eb' }}>arrow_back</span>
                      <Typography sx={{ fontWeight: 700, fontSize: '17px' }}>{prevPage.title}</Typography>
                    </Box>
                  </Box>
                ) : <Box sx={{ flex: 1 }} />}

                {nextPage ? (
                  <Box 
                    component={NextLink} 
                    href={`/documentations/${projectSlug}/${nextPage.slug}${data?.version?.version ? `?v=${data.version.version}` : ''}`} 
                    sx={{ 
                      flex: 1, textDecoration: 'none', display: 'flex', flexDirection: 'column', 
                      alignItems: 'flex-end', p: 3, borderRadius: 4, border: '1px solid #e2e8f0',
                      bgcolor: 'white',
                      '&:hover': { 
                        bgcolor: '#f8fafc', 
                        borderColor: 'primary.main',
                        transform: 'translateY(-4px)',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
                      }, 
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#94a3b8', letterSpacing: '0.15em', mb: 1.5, textTransform: 'uppercase' }}>
                      Next Page
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: '#0f172a' }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '17px' }}>{nextPage.title}</Typography>
                      <span className="material-symbols-outlined" style={{ fontSize: '20px', color: '#2563eb' }}>arrow_forward</span>
                    </Box>
                  </Box>
                ) : <Box sx={{ flex: 1 }} />}
              </Box>

              <Typography sx={{ color: 'text.secondary', fontSize: '12px', textAlign: 'center', mb: 4 }}>
                Documentation Version: <strong>{data?.version?.version}</strong>
              </Typography>
            </Box>
          )}
        </Box>

        <RightSideBar 
          pages={currentSectionPages} 
          projectSlug={projectSlug}
          currentPageSlug={pageSlug}
          versionName={data?.version?.version}
        />
      </Box>
    </ThemeProvider>
  );
}
