'use client';

import React, { useState } from 'react';
import { ThemeProvider, CssBaseline, Box, Typography, Container, InputBase, Grid, Card, CardContent, Link as MuiLink } from '@mui/material';
import { motion } from 'framer-motion';
import NextLink from 'next/link';
import { theme } from '../theme';
import TopNavBar from '@/components/TopNavBar';
import Footer from '@/components/Footer';

const allDocumentations = [
  {
    title: 'Laravel Docs',
    description: 'The PHP framework for web artisans. Build expressive and elegant applications with minimal effort.',
    icon: 'php',
    iconColor: '#ba1a1a',
    iconBg: '#ffdad6',
    links: ['Quickstart', 'Routing']
  },
  {
    title: 'React Native',
    description: 'Create native apps for Android and iOS using React and standard platform capabilities.',
    icon: 'smartphone',
    iconColor: '#2563eb',
    iconBg: '#d0e1fb',
    links: ['Environment Setup', 'Components']
  },
  {
    title: 'Python API',
    description: 'Comprehensive reference for Python core modules and standard library interfaces.',
    icon: 'terminal',
    iconColor: '#943700',
    iconBg: '#ffdbcd',
    links: ['Standard Lib', 'Best Practices']
  },
  {
    title: 'Next.js',
    description: 'The React Framework for the Web. Used by some of the world\'s largest companies.',
    icon: 'layers',
    iconColor: '#1e293b',
    iconBg: '#f1f5f9',
    links: ['Getting Started', 'Routing']
  },
  {
    title: 'Vue.js',
    description: 'The Progressive JavaScript Framework. Approachable, versatile, and performant.',
    icon: 'view_in_ar',
    iconColor: '#15803d',
    iconBg: '#dcfce7',
    links: ['Introduction', 'Composition API']
  },
  {
    title: 'Django',
    description: 'The web framework for perfectionists with deadlines. Built by experienced developers.',
    icon: 'code_blocks',
    iconColor: '#0f766e',
    iconBg: '#ccfbf1',
    links: ['Tutorial', 'Models']
  },
  {
    title: 'Flutter',
    description: 'Build apps for any screen. Flutter transforms the development process.',
    icon: 'devices',
    iconColor: '#0284c7',
    iconBg: '#e0f2fe',
    links: ['Install', 'Widgets']
  },
  {
    title: 'Spring Boot',
    description: 'Spring Boot makes it easy to create stand-alone, production-grade Spring based Applications.',
    icon: 'eco',
    iconColor: '#4d7c0f',
    iconBg: '#ecfccb',
    links: ['Quickstart', 'Guides']
  },
  {
    title: 'Ruby on Rails',
    description: 'A web-application framework that includes everything needed to create database-backed web applications.',
    icon: 'diamond',
    iconColor: '#be123c',
    iconBg: '#ffe4e6',
    links: ['Getting Started', 'Active Record']
  }
];

export default function DocumentationsPage() {
  const [search, setSearch] = useState('');

  const filteredDocumentations = allDocumentations.filter(doc => 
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
            {filteredDocumentations.map((card, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <motion.div variants={itemVariants} style={{ height: '100%' }} layout>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', gap: 2.5 }}>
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
                      {card.icon === 'php' ? (
                        <Typography sx={{ fontWeight: 800, fontSize: '0.7rem', letterSpacing: 0.5 }}>PHP</Typography>
                      ) : (
                        <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>{card.icon}</span>
                      )}
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, mb: 1, fontSize: '1.125rem' }}>
                        {card.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {card.description}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
                      {card.links.map(link => (
                        <MuiLink component={NextLink} key={link} href="#" underline="none" color="primary" sx={{ fontWeight: 600, fontSize: '0.875rem', '&:hover': { textDecoration: 'underline' } }}>
                          {link}
                        </MuiLink>
                      ))}
                    </Box>
                  </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
            
            {filteredDocumentations.length === 0 && (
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
