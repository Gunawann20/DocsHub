'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemText, 
  ListItemIcon,
  Button, 
  Divider, 
  Select, 
  MenuItem, 
  FormControl,
  SelectChangeEvent
} from '@mui/material';
import NextLink from 'next/link';
import { usePathname, useParams } from 'next/navigation';

const documentationSections = [
  {
    title: 'Getting Started',
    items: [
      { text: 'Overview', icon: 'info', href: '/documentations/sistem-absensi/overview' },
      { text: 'Installation', icon: 'download', href: '/documentations/sistem-absensi/installation' },
      { text: 'Quickstart', icon: 'rocket_launch', href: '/documentations/sistem-absensi/quickstart' },
    ]
  },
  {
    title: 'Features',
    items: [
      { text: 'Clock In/Out System', icon: 'schedule', href: '/documentations/sistem-absensi/clocking' },
      { text: 'Leave Management', icon: 'event_available', href: '/documentations/sistem-absensi/leaves' },
      { text: 'Reporting & Analytics', icon: 'analytics', href: '/documentations/sistem-absensi/reports' },
    ]
  },
  {
    title: 'Development',
    items: [
      { text: 'API Documentation', icon: 'api', href: '/documentations/sistem-absensi/api' },
      { text: 'Database Schema', icon: 'database', href: '/documentations/sistem-absensi/database' },
      { text: 'Webhooks', icon: 'hub', href: '/documentations/sistem-absensi/webhooks' },
    ]
  }
];

export default function SideNavBar() {
  const pathname = usePathname();
  const params = useParams();
  const projectSlug = params?.projectSlug as string;
  
  // Format title from slug or use default
  const projectTitle = projectSlug 
    ? projectSlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'Sistem Absensi';

  const [version, setVersion] = useState('2.4.0');

  const handleVersionChange = (event: SelectChangeEvent) => {
    setVersion(event.target.value);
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
            value={version}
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
            <MenuItem value="2.4.0">v2.4.0 (Latest)</MenuItem>
            <MenuItem value="2.3.1">v2.3.1</MenuItem>
            <MenuItem value="1.0.0">v1.0.0 (Legacy)</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Navigation Sections */}
      <Box sx={{ flexGrow: 1 }}>
        {documentationSections.map((section) => (
          <Box key={section.title} sx={{ mb: 3 }}>
            <Typography 
              variant="overline" 
              sx={{ 
                color: 'text.secondary', 
                fontWeight: 800, 
                fontSize: '10.5px', 
                letterSpacing: '0.08em', 
                px: 2,
                mb: 0.5,
                display: 'block'
              }}
            >
              {section.title}
            </Typography>
            <List sx={{ px: 0, py: 0 }}>
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <ListItem key={item.text} disablePadding sx={{ mb: 0.1 }}>
                    <ListItemButton 
                      component={NextLink} 
                      href={item.href}
                      sx={{ 
                        borderRadius: 1.5,
                        py: 0.6,
                        px: 1.5,
                        bgcolor: isActive ? 'primary.main' : 'transparent',
                        color: isActive ? 'white' : 'text.secondary',
                        borderLeft: isActive ? '3px solid' : 'none',
                        borderColor: isActive ? 'white' : 'transparent',
                        '&:hover': { 
                          bgcolor: isActive ? 'primary.main' : 'grey.100',
                          color: isActive ? 'white' : 'text.primary'
                        },
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 30, color: 'inherit' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{item.icon}</span>
                      </ListItemIcon>
                      <ListItemText 
                        primary={
                          <Typography 
                            sx={{ 
                              fontSize: '13px', 
                              fontWeight: isActive ? 700 : 500,
                            }}
                          >
                            {item.text}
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
