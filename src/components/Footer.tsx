'use client';

import { Box, Typography, Grid, Link, IconButton, Stack } from '@mui/material';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <Box 
      component={motion.footer} 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      sx={{ bgcolor: 'background.paper', borderTop: '1px solid', borderColor: 'grey.200', py: 6, px: 3 }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Stack spacing={2}>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main', fontSize: '1.25rem' }}>
                DOCS HUB
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                The unified reference for developers. Precise, clean, and comprehensive technical knowledge at your fingertips.
              </Typography>
            </Stack>
          </Grid>
          
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="overline" sx={{ display: 'block', color: 'text.primary', fontWeight: 600, mb: 3, letterSpacing: '0.05em' }}>
              RESOURCES
            </Typography>
            <Stack spacing={2}>
              {['Documentation', 'Tutorials', 'Samples', 'API Status'].map((item) => (
                <Link key={item} href="#" underline="none" color="text.secondary" sx={{ fontSize: '0.875rem', '&:hover': { color: 'primary.main' } }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="overline" sx={{ display: 'block', color: 'text.primary', fontWeight: 600, mb: 3, letterSpacing: '0.05em' }}>
              COMPANY
            </Typography>
            <Stack spacing={2}>
              {['About Us', 'Blog', 'Careers', 'Contact'].map((item) => (
                <Link key={item} href="#" underline="none" color="text.secondary" sx={{ fontSize: '0.875rem', '&:hover': { color: 'primary.main' } }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="overline" sx={{ display: 'block', color: 'text.primary', fontWeight: 600, mb: 3, letterSpacing: '0.05em' }}>
              LEGAL
            </Typography>
            <Stack spacing={2}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <Link key={item} href="#" underline="none" color="text.secondary" sx={{ fontSize: '0.875rem', '&:hover': { color: 'primary.main' } }}>
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ mt: 6, pt: 4, borderTop: '1px solid', borderColor: 'grey.200', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()}  DOCS HUB Platform. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={2}>
            {['public', 'forum', 'code'].map((icon) => (
              <IconButton key={icon} component="a" href="#" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
                <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>{icon}</span>
              </IconButton>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
