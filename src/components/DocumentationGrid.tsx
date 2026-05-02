'use client';

import { Box, Typography, Grid, Card, CardContent, Link } from '@mui/material';
import { motion } from 'framer-motion';
import NextLink from 'next/link';

export default function DocumentationGrid() {
  const cards = [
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
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <Box sx={{ py: 8, px: 3, bgcolor: 'background.default' }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 5 }}>
          <Typography variant="h2" color="text.primary">
            Documentations
          </Typography>
          <Link component={NextLink} href="/documentations" underline="hover" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 500 }}>
            View all <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_forward</span>
          </Link>
        </Box>

        <Grid 
          container 
          spacing={3}
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {cards.map((card, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <motion.div variants={itemVariants} style={{ height: '100%' }}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', gap: 2.5 }}>
                  <Box 
                    sx={{ 
                      width: 42, 
                      height: 42, 
                      borderRadius: 2, 
                      bgcolor: 'rgba(37, 99, 235, 0.1)', 
                      color: 'primary.main',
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
                    <Link component={NextLink} href="/documentations/sistem-absensi/quickstart" underline="none" color="primary" sx={{ fontWeight: 600, fontSize: '0.875rem', '&:hover': { textDecoration: 'underline' } }}>
                      Quickstart
                    </Link>
                    <Link component={NextLink} href="#" underline="none" color="primary" sx={{ fontWeight: 600, fontSize: '0.875rem', '&:hover': { textDecoration: 'underline' } }}>
                      Routing
                    </Link>
                  </Box>
                </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}

          {/* Architecture Card (Bento Style Variation) */}
          <Grid size={{ xs: 12, sm: 12, md: 8 }}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, height: '100%' }}>
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, justifyContent: 'flex-start' }}>
                  <Box 
                    sx={{ 
                      width: 42, 
                      height: 42, 
                      borderRadius: 2, 
                      bgcolor: 'grey.100', 
                      color: 'text.primary',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 1
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>account_tree</span>
                  </Box>
                  <Box>
                    <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, mb: 1, fontSize: '1.125rem' }}>
                      Architecture Blueprints
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                      High-level diagrams and documentation for scalable system design, microservices, and cloud infrastructure patterns.
                    </Typography>
                  </Box>
                  <Box>
                    <Box 
                      component="button"
                      sx={{ 
                        bgcolor: 'primary.main', 
                        color: 'white', 
                        px: 3, 
                        py: 1.25, 
                        borderRadius: 1.5, 
                        fontWeight: 600, 
                        fontSize: '0.875rem',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s',
                        '&:hover': { bgcolor: 'primary.dark' }
                      }}
                    >
                      Browse Blueprints
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ flex: 1.2, display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
                  <Box 
                    component="img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9yp4FDMsWZgZFTAjrNr-zMcCKZjG3qE7RCqzkbEBhuyMI_GFEcvkSE7B1ngLVNqowEdJFYpuZxVQUiIK6kK_3M92g-v31QQK-knSJjiFHtVY1xnG39_KylQKhOzIayExIOxGRMrH_3SQrC7J6UrsKUvzgorukKcwC6PAGx_relHvkWEk0AepKCu54NjQ2MvUFi-qo512w1JX3CcBPhvF3uT3qwSYOVcu0FSl_9AFMJFGRlKCeSS9JDEmyorADzuPsgtX7Ce0w6KH8"
                    alt="Architecture map"
                    sx={{ width: '100%', height: '100%', minHeight: 240, objectFit: 'cover', borderRadius: 2 }}
                  />
                </Box>
              </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Security Docs */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <motion.div variants={itemVariants} style={{ height: '100%' }}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', gap: 2.5 }}>
                <Box 
                  sx={{ 
                    width: 42, 
                    height: 42, 
                    borderRadius: 2, 
                    bgcolor: 'rgba(34, 197, 94, 0.1)', 
                    color: '#15803d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 1
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>verified_user</span>
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" color="text.primary" sx={{ fontWeight: 700, mb: 1, fontSize: '1.125rem' }}>
                    Security
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    Hardening guides, compliance checklists, and vulnerability management procedures for all platforms.
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
                  {['OAuth2', 'RBAC'].map(link => (
                    <Link key={link} href="#" underline="none" color="primary" sx={{ fontWeight: 600, fontSize: '0.875rem', '&:hover': { textDecoration: 'underline' } }}>
                      {link}
                    </Link>
                  ))}
                </Box>
              </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
