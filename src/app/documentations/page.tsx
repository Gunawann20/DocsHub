'use client';

import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, Typography, Container, InputBase, Grid, Card, CardContent, Link as MuiLink } from '@mui/material';
import { motion } from 'framer-motion';
import NextLink from 'next/link';
import { theme } from '../theme';
import TopNavBar from '@/components/TopNavBar';
import Footer from '@/components/Footer';

import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function DocumentationsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  React.useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/public/documentations');
        const result = await response.json();
        if (result.success) {
          setProjects(result.data);
        } else {
          setError(result.message);
        }
      } catch (err) {
        setError('Failed to load documentations');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredDocumentations = projects.filter(doc => 
    doc.title.toLowerCase().includes(search.toLowerCase()) || 
    doc.description.toLowerCase().includes(search.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TopNavBar />
      
      <Box component="main" sx={{ pt: { xs: 12, md: 16 }, pb: 12, minHeight: '100vh', bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 6, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 3 }}>
            <Box>
              <Typography variant="h1" color="text.primary" sx={{ mb: 2 }}>
                All Documentations
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
                Browse our complete collection of documentation, guides, and API references for the world's most popular tech stacks.
              </Typography>
            </Box>
            
            <Box sx={{ position: 'relative', width: { xs: '100%', md: 320 } }}>
              <Box sx={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', display: 'flex', color: 'text.secondary', pointerEvents: 'none' }}>
                <span className="material-symbols-outlined">search</span>
              </Box>
              <InputBase
                placeholder="Search documentations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{
                  width: '100%',
                  bgcolor: 'grey.100',
                  border: '1px solid',
                  borderColor: 'grey.300',
                  borderRadius: 3,
                  py: 1.5,
                  pl: 6,
                  pr: 2,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: 'grey.50',
                    borderColor: 'grey.400',
                  },
                  '&.Mui-focused': {
                    bgcolor: 'background.paper',
                    borderColor: 'primary.main',
                    boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.1)',
                  }
                }}
              />
            </Box>
          </Box>

          <Grid 
            container 
            spacing={3}
            component={motion.div}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {loading ? (
              Array.from(new Array(6)).map((_, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <Card sx={{ height: 240 }}>
                    <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Skeleton variant="rectangular" width={42} height={42} sx={{ borderRadius: 2 }} />
                      <Skeleton variant="text" width="60%" height={32} />
                      <Skeleton variant="text" width="100%" height={20} />
                      <Skeleton variant="text" width="90%" height={20} />
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : error ? (
              <Box sx={{ width: '100%', px: 2 }}>
                <Alert severity="error">{error}</Alert>
              </Box>
            ) : (
              filteredDocumentations.map((card, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={card.id}>
                  <motion.div variants={itemVariants} style={{ height: '100%' }} layout>
                    <Card 
                      sx={{ 
                        height: '100%', 
                        display: 'flex', 
                        flexDirection: 'column',
                        position: 'relative', // Necessary for stretched link
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 24px -10px rgba(0,0,0,0.1)'
                        }
                      }}
                    >
                      {/* Stretched Link to make the whole card clickable */}
                      <NextLink 
                        href={`/documentations/${card.slug}/${card.firstPageSlug}${card.latestVersion ? `?v=${card.latestVersion}` : ''}`}
                        style={{ position: 'absolute', inset: 0, zIndex: 1 }}
                      />

                      <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', gap: 2.5, position: 'relative', zIndex: 2 }}>
                        <Box 
                          sx={{ 
                            width: 42, 
                            height: 42, 
                            borderRadius: 2, 
                            bgcolor: card.iconBg, 
                            color: card.iconColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 1
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>{card.icon}</span>
                        </Box>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, mb: 1, fontSize: '1.125rem' }}>
                            {card.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                            {card.description}
                          </Typography>
                        </Box>
                        
                        {/* Links section with higher z-index to be clickable over the stretched link */}
                        <Box sx={{ display: 'flex', gap: 3, mt: 2, flexWrap: 'wrap', position: 'relative', zIndex: 3 }}>
                          {card.links.map((link: any) => (
                            <MuiLink 
                              key={link.slug} 
                              component={NextLink}
                              href={`/documentations/${card.slug}/${link.slug}${card.latestVersion ? `?v=${card.latestVersion}` : ''}`}
                              sx={{ 
                                fontWeight: 600, 
                                fontSize: '0.875rem',
                                color: 'primary.main',
                                textDecoration: 'none',
                                '&:hover': { textDecoration: 'underline' }
                              }}
                            >
                              {link.title}
                            </MuiLink>
                          ))}
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))
            )}
            
            {!loading && filteredDocumentations.length === 0 && (
              <Box sx={{ width: '100%', py: 8, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  No documentations found matching "{search}"
                </Typography>
              </Box>
            )}
          </Grid>
        </Container>
      </Box>

      <Footer />
    </ThemeProvider>
  );
}
