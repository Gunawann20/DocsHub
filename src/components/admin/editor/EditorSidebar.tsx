'use client';

import React from 'react';
import {
  Box,
  Typography,
  Stack,
  List,
  ListItemButton,
  IconButton,
  Tooltip,
  TextField,
  Button,
  MenuItem,
  Select,
  Divider,
} from '@mui/material';

const INITIAL_SECTIONS = [
  {
    id: 's1',
    title: 'Introduction',
    isOpen: true,
    pages: [
      { id: 'p1', title: 'Getting Started', active: true },
      { id: 'p2', title: 'Prerequisites' },
      { id: 'p3', title: 'Architecture' },
    ],
  },
  {
    id: 's2',
    title: 'API Reference',
    isOpen: false,
    pages: [],
  },
  {
    id: 's3',
    title: 'Components',
    isOpen: false,
    pages: [],
  },
];

interface EditorSidebarProps {
  offsetLeft: number;
}

export default function EditorSidebar({ offsetLeft }: EditorSidebarProps) {
  const [sections, setSections] = React.useState(INITIAL_SECTIONS);
  const [version, setVersion] = React.useState('v2.4.0');
  const [versions, setVersions] = React.useState(['v2.4.0', 'v2.3.9', 'v2.0.0']);
  const [isAddingSection, setIsAddingSection] = React.useState(false);
  const [isAddingVersion, setIsAddingVersion] = React.useState(false);
  const [addingPageToSectionId, setAddingPageToSectionId] = React.useState<string | null>(null);
  const [newItemName, setNewItemName] = React.useState('');

  const handleAddVersion = () => {
    if (!newItemName.trim()) return;
    setVersions([newItemName, ...versions]);
    setVersion(newItemName);
    setNewItemName('');
    setIsAddingVersion(false);
  };

  const handleAddSection = () => {
    if (!newItemName.trim()) return;
    const newSection = {
      id: `s${Date.now()}`,
      title: newItemName,
      isOpen: false,
      pages: [],
    };
    setSections([...sections, newSection]);
    setNewItemName('');
    setIsAddingSection(false);
  };

  const handleAddPage = (sectionId: string) => {
    if (!newItemName.trim()) return;
    setSections(
      sections.map((s) => {
        if (s.id === sectionId) {
          return {
            ...s,
            isOpen: true,
            pages: [...s.pages, { id: `p${Date.now()}`, title: newItemName }],
          };
        }
        return s;
      })
    );
    setNewItemName('');
    setAddingPageToSectionId(null);
  };

  const toggleSection = (id: string) => {
    setSections(sections.map(s => s.id === id ? { ...s, isOpen: !s.isOpen } : s));
  };

  return (
    <Box
      sx={{
        width: 260,
        minWidth: 260,
        height: '100%',
        bgcolor: '#f3f3fe',
        borderRight: '1px solid #c3c6d7',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        zIndex: 40,
      }}
    >
      <Box sx={{ height: 64, px: 3, display: 'flex', alignItems: 'center', borderBottom: '1px solid #c3c6d7' }}>
        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Content Manager
        </Typography>
      </Box>

      <Box sx={{ flexGrow: 1, p: 2, overflowY: 'auto' }}>
        {/* Version Switcher */}
        <Box sx={{ mb: 3, px: 1 }}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#737686', mb: 1, textTransform: 'uppercase' }}>
            Document Version
          </Typography>
          {!isAddingVersion ? (
            <Select
              size="small"
              fullWidth
              value={version || ''}
              onChange={(e) => {
                if (e.target.value === 'CREATE_NEW') {
                  setIsAddingVersion(true);
                  setNewItemName('');
                } else {
                  setVersion(e.target.value as string);
                }
              }}
              sx={{
                height: 36,
                bgcolor: 'white',
                fontSize: '13px',
                fontWeight: 600,
                borderRadius: 2,
                border: '1px solid #c3c6d7',
                '& .MuiSelect-select': { py: 0.5, px: 1.5, display: 'flex', alignItems: 'center', gap: 1 },
                '& fieldset': { border: 'none' },
              }}
              renderValue={(value) => (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e' }} />
                  <Typography sx={{ fontSize: '13px', fontWeight: 600 }}>{value}</Typography>
                </Stack>
              )}
            >
              {versions.map((v) => (
                <MenuItem key={v} value={v}>{v} {v === versions[0] ? '(Stable)' : ''}</MenuItem>
              ))}
              <Divider />
              <MenuItem value="CREATE_NEW" sx={{ color: '#004ac6', fontWeight: 600 }}>+ Create New Version</MenuItem>
            </Select>
          ) : (
            <Box sx={{ p: 1.5, bgcolor: 'white', borderRadius: 2, border: '1px solid #004ac6', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <TextField
                autoFocus
                fullWidth
                size="small"
                placeholder="Version name (e.g. v2.5.0)"
                value={newItemName || ''}
                onChange={(e) => setNewItemName(e.target.value)}
                sx={{ '& .MuiInputBase-input': { fontSize: '13px' } }}
              />
              <Stack direction="row" spacing={1} sx={{ mt: 1.5, justifyContent: 'flex-end' }}>
                <Button size="small" sx={{ fontSize: '11px', color: '#434655' }} onClick={() => setIsAddingVersion(false)}>Cancel</Button>
                <Button size="small" variant="contained" sx={{ fontSize: '11px', bgcolor: '#004ac6' }} onClick={handleAddVersion}>Save Version</Button>
              </Stack>
            </Box>
          )}
        </Box>

        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2, px: 1 }}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655' }}>SECTIONS</Typography>
          <IconButton size="small" sx={{ color: '#004ac6' }} onClick={() => setIsAddingSection(true)}>
            <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>add</Box>
          </IconButton>
        </Stack>

        <List sx={{ p: 0 }}>
          {sections.map((section) => (
            <Box key={section.id} sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => toggleSection(section.id)}
                sx={{
                  borderRadius: 2,
                  bgcolor: section.isOpen ? '#d5e0f8' : 'transparent',
                  color: section.isOpen ? '#3c475a' : '#191b23',
                  py: 0.5,
                  px: 1,
                  display: 'flex',
                  justifyContent: 'space-between',
                  '&:hover': { bgcolor: '#e7e7f3' },
                }}
              >
                <Stack direction="row" sx={{ alignItems: 'center' }}>
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18, mr: 1 }}>
                    {section.isOpen ? 'expand_more' : 'chevron_right'}
                  </Box>
                  <Typography sx={{ fontSize: '13px', fontWeight: section.isOpen ? 600 : 400 }}>
                    {section.title}
                  </Typography>
                </Stack>
                <Tooltip title="Add Page">
                  <IconButton
                    size="small"
                    sx={{ color: '#004ac6', opacity: 0.6, '&:hover': { opacity: 1 } }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAddingPageToSectionId(section.id);
                      setIsAddingSection(false);
                    }}
                  >
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>add</Box>
                  </IconButton>
                </Tooltip>
              </ListItemButton>

              {/* Add Page Input */}
              {addingPageToSectionId === section.id && (
                <Box sx={{ ml: 3, mt: 1, p: 1, bgcolor: 'white', borderRadius: 1.5, border: '1px solid #c3c6d7' }}>
                  <TextField
                    autoFocus
                    fullWidth
                    size="small"
                    placeholder="Page title..."
                    value={newItemName || ''}
                    onChange={(e) => setNewItemName(e.target.value)}
                    sx={{ '& .MuiInputBase-input': { fontSize: '12px', py: 0.5 } }}
                  />
                  <Stack direction="row" spacing={1} sx={{ mt: 1, justifyContent: 'flex-end' }}>
                    <Button size="small" sx={{ fontSize: '10px' }} onClick={() => setAddingPageToSectionId(null)}>Cancel</Button>
                    <Button size="small" variant="contained" sx={{ fontSize: '10px', bgcolor: '#004ac6' }} onClick={() => handleAddPage(section.id)}>Save</Button>
                  </Stack>
                </Box>
              )}

              {section.isOpen && section.pages.length > 0 && (
                <List sx={{ ml: 3, mt: 0.5, borderLeft: '1px solid #c3c6d7', py: 0 }}>
                  {section.pages.map((page: any) => (
                    <ListItemButton
                      key={page.id}
                      sx={{
                        py: 0.5,
                        px: 2,
                        ml: '-1px',
                        borderLeft: page.active ? '2px solid #004ac6' : '2px solid transparent',
                        color: page.active ? '#004ac6' : '#434655',
                        '&:hover': { color: '#004ac6' },
                      }}
                    >
                      <Typography sx={{ fontSize: '13px', fontWeight: page.active ? 600 : 400 }}>
                        {page.title}
                      </Typography>
                    </ListItemButton>
                  ))}
                </List>
              )}
            </Box>
          ))}

          {/* Add Section Input */}
          {isAddingSection && (
            <Box sx={{ mt: 1, p: 1.5, bgcolor: 'white', borderRadius: 2, border: '1px solid #c3c6d7', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
              <TextField
                autoFocus
                fullWidth
                size="small"
                placeholder="Section title..."
                value={newItemName || ''}
                onChange={(e) => setNewItemName(e.target.value)}
                sx={{ '& .MuiInputBase-input': { fontSize: '13px' } }}
              />
              <Stack direction="row" spacing={1} sx={{ mt: 1.5, justifyContent: 'flex-end' }}>
                <Button size="small" sx={{ fontSize: '11px', color: '#434655' }} onClick={() => setIsAddingSection(false)}>Cancel</Button>
                <Button size="small" variant="contained" sx={{ fontSize: '11px', bgcolor: '#004ac6' }} onClick={handleAddSection}>Save Section</Button>
              </Stack>
            </Box>
          )}
        </List>
      </Box>

      <Box sx={{ p: 2, mt: 'auto', borderTop: '1px solid #c3c6d7', bgcolor: '#f3f3fe' }}>
        <Box sx={{ bgcolor: 'white', p: 1.5, borderRadius: 2, border: '1px solid #c3c6d7', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
          <Typography sx={{ fontSize: '10px', fontWeight: 700, color: '#737686', mb: 1, letterSpacing: '0.05em' }}>
            LAST UPDATED
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e', boxShadow: '0 0 0 2px rgba(34, 197, 94, 0.2)' }} />
            <Typography sx={{ fontSize: '12px', fontWeight: 600, color: '#1e293b' }}>
              Synced 2m ago
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
