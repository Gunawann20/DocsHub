'use client';

import React from 'react';
import { ThemeProvider, CssBaseline, Box, Typography, Container, Breadcrumbs, Link as MuiLink, Grid, Divider, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import NextLink from 'next/link';
import { useParams } from 'next/navigation';
import { theme } from '../../../theme';
import TopNavBar from '@/components/TopNavBar';
import SideNavBar from '@/components/SideNavBar';
import RightSideBar from '@/components/RightSideBar';

export default function DocumentationDetailPage() {
  const params = useParams();
  const projectSlug = params?.projectSlug as string;
  const pageSlug = params?.pageSlug as string;

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
  };

  // Format titles for display
  const projectTitle = projectSlug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  const pageTitle = pageSlug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TopNavBar />
      
      <Box sx={{ display: 'flex' }}>
        <SideNavBar />
        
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
            justifyContent: 'center'
          }}
        >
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
                <MuiLink component={NextLink} href="#" underline="hover" color="inherit">
                  {projectTitle || 'Project'}
                </MuiLink>
                <Typography color="text.primary" sx={{ fontSize: '14px', fontWeight: 500 }}>
                  {pageTitle || 'Guide'}
                </Typography>
              </Breadcrumbs>
            </motion.div>

            {/* Header */}
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.1 }}>
              <Typography variant="h1" sx={{ mb: 3 }}>
                {pageTitle || 'Quickstart Guide'}
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '18px', lineHeight: 1.7, mb: 6 }}>
                Learn how to get up and running with {projectTitle || 'this project'} in under five minutes. This guide covers project initialization, core concepts, and deploying your first module.
              </Typography>
            </motion.div>

            {/* Hero Image */}
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.2 }}>
              <Box 
                sx={{ 
                  borderRadius: 3, 
                  overflow: 'hidden', 
                  border: '1px solid', 
                  borderColor: 'grey.200',
                  aspectRatio: '16/9',
                  mb: 8,
                  position: 'relative'
                }}
              >
                <Box 
                  component="img"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdtzl1vVj0Wu3cqSxsVBaw2_4RVCV89ah2FaaYaIK6w5s3nGzIZkRMnvtZQwh9KUnyv5mp4pqT40HUWLXTuURL7PKvEeMfETORV1h8vDxLrPYI3tdTRaPJdiMlxypBdqrReDxPUJquYFGT-j6WUAXW3_MJZAvEHweraiKsVZkYvWFa0SXnqxjGTTOMNUat7BdMMXwt52WdhsrKaZEndud0LhHrV3ZRV31j_5K_hkvfqn1flnCRIfFfFi9gPed9js23jG7M0i_RKCcb"
                  alt="Workspace"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
            </motion.div>

            {/* Article Content */}
            <Box sx={{ '& h2': { mt: 8, mb: 3, fontWeight: 700 } }}>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <Typography variant="h2" id="installation">
                  Installation via CLI
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
                  Before starting, ensure you have the latest runtime environment installed. Our global installer provides the easiest path to bootstrapping a new project with all sensible defaults pre-configured.
                </Typography>
              </motion.div>

              {/* Code Block */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <Box sx={{ bgcolor: 'grey.50', border: '1px solid', borderColor: 'grey.200', borderRadius: 2, overflow: 'hidden', mb: 6 }}>
                  <Box sx={{ px: 3, py: 1.5, bgcolor: 'grey.100', borderBottom: '1px solid', borderColor: 'grey.200', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em' }}>TERMINAL</Typography>
                    <IconButton size="small" sx={{ color: 'text.secondary', fontSize: '12px', gap: 1 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>content_copy</span> Copy
                    </IconButton>
                  </Box>
                  <Box sx={{ p: 3, component: 'pre', m: 0, overflowX: 'auto' }}>
                    <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: '14px', display: 'block' }}>
                      <Box component="span" sx={{ color: 'primary.main' }}>curl -s "https://get.devdocs.com" | bash</Box>
                      <Box component="span" sx={{ color: 'text.secondary', display: 'block', mt: 1 }}># Setting up environment variables...</Box>
                      <Box component="span" sx={{ color: 'text.secondary', display: 'block' }}># Installing dependencies...</Box>
                      <Box component="span" sx={{ color: 'success.main', display: 'block', mt: 1 }}>Successfully installed v2.4.0!</Box>
                    </Typography>
                  </Box>
                </Box>
              </motion.div>

              {/* Info Callout */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <Box sx={{ p: 3, bgcolor: '#eff6ff', borderLeft: '4px solid', borderColor: 'primary.main', borderRadius: '0 8px 8px 0', mb: 6, display: 'flex', gap: 2 }}>
                  <span className="material-symbols-outlined" style={{ color: theme.palette.primary.main }}>info</span>
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: '#1e3a8a', fontWeight: 700, mb: 0.5 }}>Configuration Tip</Typography>
                    <Typography variant="body2" sx={{ color: '#1e40af' }}>
                      If you're using a legacy server environment, make sure to update your SSL certificates before running the global installer to prevent handshake errors.
                    </Typography>
                  </Box>
                </Box>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <Typography variant="h2" id="first-steps">
                  Your First Module
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
                  Once installed, you can generate your first functional module using the scaffold command. Modules are the fundamental building blocks of the architecture, encapsulating logic, state, and presentation layers.
                </Typography>

                <Grid container spacing={3} sx={{ my: 4 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ p: 4, borderRadius: 2, border: '1px solid', borderColor: 'grey.200', height: '100%', '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }, transition: 'all 0.3s' }}>
                      <span className="material-symbols-outlined" style={{ color: theme.palette.primary.main, marginBottom: '16px', fontVariationSettings: "'FILL' 1" }}>dataset</span>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>Data Modeling</Typography>
                      <Typography variant="body2" color="text.secondary">Define schema structures with our intuitive fluent interface. Supports all major relational databases.</Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ p: 4, borderRadius: 2, border: '1px solid', borderColor: 'grey.200', height: '100%', '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }, transition: 'all 0.3s' }}>
                      <span className="material-symbols-outlined" style={{ color: theme.palette.primary.main, marginBottom: '16px', fontVariationSettings: "'FILL' 1" }}>terminal</span>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>CLI Tooling</Typography>
                      <Typography variant="body2" color="text.secondary">Automate repetitive tasks with over 150 built-in commands for migration, testing, and deployment.</Typography>
                    </Box>
                  </Grid>
                </Grid>
              </motion.div>

              {/* Warning Callout */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <Box sx={{ p: 3, bgcolor: '#fffbeb', borderLeft: '4px solid', borderColor: '#f59e0b', borderRadius: '0 8px 8px 0', mb: 8, mt: 8, display: 'flex', gap: 2 }}>
                  <span className="material-symbols-outlined" style={{ color: '#d97706' }}>warning</span>
                  <Box>
                    <Typography variant="subtitle2" sx={{ color: '#78350f', fontWeight: 700, mb: 0.5 }}>Security Warning</Typography>
                    <Typography variant="body2" sx={{ color: '#92400e' }}>
                      Never commit your <Box component="code" sx={{ bgcolor: 'rgba(0,0,0,0.05)', px: 0.5, borderRadius: 0.5 }}>.env</Box> file to version control. It contains sensitive credentials and API keys that could compromise your system.
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            </Box>

            {/* Pagination Footer */}
            <Divider sx={{ my: 6 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box component={NextLink} href="#" sx={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em', mb: 1 }}>PREVIOUS</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', '&:hover': { color: 'primary.main' }, transition: 'color 0.2s' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_back</span>
                  <Typography sx={{ fontWeight: 600 }}>Introduction</Typography>
                </Box>
              </Box>
              <Box component={NextLink} href="#" sx={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: '0.1em', mb: 1 }}>NEXT</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', '&:hover': { color: 'primary.main' }, transition: 'color 0.2s' }}>
                  <Typography sx={{ fontWeight: 600 }}>Architecture</Typography>
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        <RightSideBar />
      </Box>
    </ThemeProvider>
  );
}
