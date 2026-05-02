'use client';

import React from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText, Link } from '@mui/material';

export default function RightSideBar() {
  return (
      <Box 
        sx={{ 
          width: 260, 
          flexShrink: 0, 
          height: 'calc(100vh - 64px)',
          position: 'fixed',
          right: 0,
          top: 64,
          overflowY: 'auto',
          display: { xs: 'none', lg: 'block' },
          p: 4,
          borderLeft: '1px solid',
          borderColor: 'grey.100'
        }}
      >
        <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.primary', mb: 3, display: 'block', letterSpacing: '0.05em' }}>
          On this page
        </Typography>

        <List sx={{ borderLeft: '1px solid', borderColor: 'grey.200', p: 0 }}>
          {[
            { text: 'Installation via CLI', id: '#installation' },
            { text: 'Your First Module', id: '#first-steps' },
            { text: 'Global Configuration', id: '#configuration' }
          ].map((item, index) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton 
                component="a"
                href={item.id}
                sx={{ 
                  pl: 2, 
                  py: 0.5,
                  borderLeft: index === 0 ? '2px solid' : 'none',
                  borderColor: 'primary.main',
                  ml: '-1.5px',
                  '&:hover': { bgcolor: 'transparent', color: 'text.primary' }
                }}
              >
                <ListItemText 
                  primary={
                    <Typography 
                      sx={{ 
                        fontSize: '13px', 
                        fontWeight: index === 0 ? 600 : 400,
                        color: index === 0 ? 'primary.main' : 'text.secondary'
                      }}
                    >
                      {item.text}
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ mt: 6, bgcolor: '#eff6ff', borderRadius: 2, p: 2.5, border: '1px solid', borderColor: '#dbeafe' }}>
          <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', display: 'block', mb: 1, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Community
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '12px', color: '#1e3a8a', mb: 2, lineHeight: 1.5, fontWeight: 500 }}>
            Join 20k+ developers on our official Discord server for real-time support.
          </Typography>
          <Link href="#" sx={{ fontSize: '12px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 0.5, textDecoration: 'none', color: 'primary.main' }}>
            Join Discord <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
          </Link>
        </Box>
      </Box>
  );
}
