'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemText,
  Button, 
  Divider, 
  Select, 
  MenuItem, 
  FormControl,
  SelectChangeEvent
} from '@mui/material';
import NextLink from 'next/link';
import { usePathname, useParams } from 'next/navigation';

interface SideNavBarProps {
  structure?: any[];
  projectSlug?: string;
  currentVersion?: any;
  allVersions?: any[];
}

export default function SideNavBar({ 
  structure = [], 
  projectSlug, 
  currentVersion, 
  allVersions = [] 
}: SideNavBarProps) {
  const pathname = usePathname();
  const router = React.useMemo(() => {
    if (typeof window !== 'undefined') return window.location;
    return null;
  }, []);
  
  const handleVersionChange = (event: SelectChangeEvent) => {
    const newVersionName = event.target.value;
    window.location.href = `/documentations/${projectSlug}/${pathname.split('/').pop()}?v=${newVersionName}`;
  };

  return (
    <Box 
      sx={{ 
        width: 280, 
        flexShrink: 0, 
        bgcolor: 'grey.50', 
        borderRight: '1px solid', 
        borderColor: 'grey.200',
        height: 'calc(100vh - 64px)',
        position: 'fixed',
        left: 0,
        top: 64,
        overflowY: 'auto',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        p: 2.5
      }}
    >
      {/* Version Selector Section */}
      <Box sx={{ mb: 4, px: 1 }}>
        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', fontSize: '10px', mb: 1.2, display: 'block', letterSpacing: '0.05em' }}>
          VERSION
        </Typography>
        <FormControl fullWidth size="small">
          <Select
            value={currentVersion?.version || ''}
            onChange={handleVersionChange}
            sx={{ 
              bgcolor: 'white', 
              fontSize: '13px', 
              fontWeight: 600,
              borderRadius: 2,
              '& .MuiOutlinedInput-notchedOutline': { borderColor: 'grey.200' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'grey.300' },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.main' }
            }}
          >
            {allVersions.map((v, index) => (
              <MenuItem key={v.id} value={v.version}>
                v{v.version} {index === 0 ? '(Latest)' : ''}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Navigation Sections */}
      <Box sx={{ flexGrow: 1 }}>
        {structure.map((section) => (
          <Box key={section.id} sx={{ mb: 4 }}>
            <Typography 
              variant="overline" 
              sx={{ 
                color: '#64748b', 
                fontWeight: 800, 
                fontSize: '11px', 
                letterSpacing: '0.1em', 
                px: 2,
                mb: 1.5,
                display: 'block',
                textTransform: 'uppercase'
              }}
            >
              {section.title}
            </Typography>
            <List sx={{ px: 0, py: 0 }}>
              {section.pageVersions?.map((page: any) => {
                const href = `/documentations/${projectSlug}/${page.slug}${currentVersion?.version ? `?v=${currentVersion.version}` : ''}`;
                const isActive = pathname === `/documentations/${projectSlug}/${page.slug}`;
                
                return (
                  <ListItem key={page.id} disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton 
                      component={NextLink} 
                      href={href}
                      sx={{ 
                        borderRadius: '10px',
                        py: 1,
                        mx: 1,
                        px: 2,
                        bgcolor: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                        color: isActive ? 'primary.main' : '#475569',
                        '&:hover': { 
                          bgcolor: isActive ? 'rgba(37, 99, 235, 0.12)' : 'rgba(0, 0, 0, 0.03)',
                          color: isActive ? 'primary.main' : '#0f172a'
                        },
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        position: 'relative',
                        '&::before': isActive ? {
                          content: '""',
                          position: 'absolute',
                          left: 0,
                          top: '20%',
                          height: '60%',
                          width: '3px',
                          bgcolor: 'primary.main',
                          borderRadius: '0 4px 4px 0'
                        } : {}
                      }}
                    >
                      <ListItemText 
                        primary={
                          <Typography 
                            sx={{ 
                              fontSize: '14px', 
                              fontWeight: isActive ? 700 : 500,
                              letterSpacing: isActive ? '-0.01em' : '0'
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
          </Box>
        ))}
      </Box>

      {/* Footer Section */}
      <Divider sx={{ mb: 3 }} />
      <Box sx={{ px: 1 }}>
        <Button 
          variant="contained" 
          fullWidth 
          sx={{ 
            bgcolor: 'grey.900', 
            color: 'white', 
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '13px',
            '&:hover': { bgcolor: 'grey.800' } 
          }}
        >
          Send Feedback
        </Button>
      </Box>
    </Box>
  );
}
