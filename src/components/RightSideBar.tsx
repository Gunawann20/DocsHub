import React from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText, Link as MuiLink } from '@mui/material';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

interface RightSideBarProps {
  pages?: any[];
  projectSlug?: string;
  currentPageSlug?: string;
  versionName?: string;
}

export default function RightSideBar({ 
  pages = [], 
  projectSlug, 
  currentPageSlug,
  versionName
}: RightSideBarProps) {
  const pathname = usePathname();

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
        <Typography 
          variant="overline" 
          sx={{ 
            fontWeight: 800, 
            color: '#64748b', 
            mb: 2.5, 
            display: 'block', 
            letterSpacing: '0.1em',
            fontSize: '11px',
            textTransform: 'uppercase'
          }}
        >
          On this section
        </Typography>

        <List sx={{ borderLeft: '2px solid', borderColor: '#f1f5f9', p: 0, ml: 0.5 }}>
          {pages.map((page) => {
            const isActive = page.slug === currentPageSlug;
            const href = `/documentations/${projectSlug}/${page.slug}${versionName ? `?v=${versionName}` : ''}`;
            
            return (
              <ListItem key={page.id} disablePadding>
                <ListItemButton 
                  component={NextLink}
                  href={href}
                  sx={{ 
                    pl: 2.5, 
                    py: 0,
                    borderLeft: isActive ? '2px solid' : 'none',
                    borderColor: 'primary.main',
                    ml: '-2px',
                    mb: 1,
                    '&:hover': { bgcolor: 'transparent' },
                    transition: 'all 0.2s ease'
                  }}
                >
                  <ListItemText 
                    primary={
                      <Typography 
                        sx={{ 
                          fontSize: '13.5px', 
                          fontWeight: isActive ? 700 : 500,
                          color: isActive ? 'primary.main' : '#64748b',
                          '&:hover': { color: '#0f172a' },
                          lineHeight: 1.4,
                          transition: 'color 0.2s ease'
                        }}
                      >
                        {page.title}
                      </Typography>
                    } 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box 
          sx={{ 
            mt: 8, 
            bgcolor: '#f8faff', 
            borderRadius: 4, 
            p: 3, 
            border: '1px solid', 
            borderColor: '#e0e7ff',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
          }}
        >
          <Typography variant="h6" sx={{ fontSize: '13px', color: 'primary.main', mb: 2, lineHeight: 1.6, fontWeight: 800 }}>
            HELPDESK
          </Typography>
          <Typography variant="body2" sx={{ fontSize: '13px', color: '#1e3a8a', mb: 2, lineHeight: 1.6, fontWeight: 400 }}>
            Need help or found a bug in the documentation?
          </Typography>
          <MuiLink 
            href="#" 
            sx={{ 
              fontSize: '13px', 
              fontWeight: 800, 
              display: 'flex', 
              alignItems: 'center', 
              gap: 0.8, 
              textDecoration: 'none', 
              color: 'primary.main',
              '&:hover': { gap: 1.2 },
              transition: 'all 0.2s ease'
            }}
          >
            Support Center <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
          </MuiLink>
        </Box>
      </Box>
  );
}
