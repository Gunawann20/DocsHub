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
import DeleteConfirmModal from './modals/DeleteConfirmModal';
import PublishConfirmModal from './modals/PublishConfirmModal';

interface EditorSidebarProps {
  currentVersion: any;
  allVersions: any[];
  structure: any[];
  selectedPageId: string | null;
  onVersionChange: (versionId: string) => void;
  onPageSelect: (pageVersion: any) => void;
  onCreateVersion: (version: string) => void;
  onCreateSection: (title: string) => void;
  onCreatePage: (sectionId: string, title: string) => void;
  onUpdateSection: (sectionId: string, title: string) => void;
  onDeleteSection: (sectionId: string) => void;
  onUpdatePage: (pageId: string, title: string) => void;
  onDeletePage: (pageId: string) => void;
  lastSaved: Date | null;
  isSyncing: boolean;
  showSavedStatus: boolean;
}

export default function EditorSidebar({ 
  currentVersion, 
  allVersions, 
  structure, 
  selectedPageId,
  onVersionChange,
  onPageSelect,
  onCreateVersion,
  onCreateSection,
  onCreatePage,
  onUpdateSection,
  onDeleteSection,
  onUpdatePage,
  onDeletePage,
  lastSaved,
  isSyncing,
  showSavedStatus
}: EditorSidebarProps) {
  const [isAddingSection, setIsAddingSection] = React.useState(false);
  const [isAddingVersion, setIsAddingVersion] = React.useState(false);
  const [addingPageToSectionId, setAddingPageToSectionId] = React.useState<string | null>(null);
  const [newItemName, setNewItemName] = React.useState('');
  const [expandedSections, setExpandedSections] = React.useState<Record<string, boolean>>({});
  const [editingItemId, setEditingItemId] = React.useState<string | null>(null);
  const [editingTitle, setEditingTitle] = React.useState('');
  const [isManageMode, setIsManageMode] = React.useState(false);
  const isPublished = currentVersion?.status === 'published';
  const [isPublishing, setIsPublishing] = React.useState(false);
  
  // Delete Modal State
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [deleteItem, setDeleteItem] = React.useState<{ id: string; name: string; type: 'section' | 'page' } | null>(null);

  // Publish Modal State
  const [isPublishModalOpen, setIsPublishModalOpen] = React.useState(false);

  // Logic for Latest Published Version
  const latestPublishedVersionId = React.useMemo(() => {
    const published = allVersions
      .filter(v => v.status === 'published')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return published[0]?.id || null;
  }, [allVersions]);

  // Auto-expand first section on initial load
  React.useEffect(() => {
    if (structure.length > 0 && Object.keys(expandedSections).length === 0) {
      setExpandedSections({ [structure[0].id]: true });
    }
  }, [structure, expandedSections]);

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddVersion = () => {
    if (!newItemName.trim()) return;
    onCreateVersion(newItemName);
    setNewItemName('');
    setIsAddingVersion(false);
  };

  const handleAddSection = () => {
    if (!newItemName.trim()) return;
    onCreateSection(newItemName);
    setNewItemName('');
    setIsAddingSection(false);
  };

  const handleAddPage = (sectionId: string) => {
    if (!newItemName.trim() || isPublished) return;
    onCreatePage(sectionId, newItemName);
    setNewItemName('');
    setAddingPageToSectionId(null);
  };

  const handlePublish = async () => {
    if (isPublished) return;
    
    setIsPublishing(true);
    try {
      const response = await fetch(`/api/projects/${currentVersion.projectId}/versions/${currentVersion.id}/publish`, {
        method: 'POST',
      });
      const result = await response.json();
      if (result.success) {
        onVersionChange(currentVersion.id); // Refresh data
      }
    } catch (error) {
      console.error('Failed to publish', error);
    } finally {
      setIsPublishing(false);
      setIsPublishModalOpen(false);
    }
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
      <Box sx={{ height: 64, px: 2, display: 'flex', alignItems: 'center', borderBottom: '1px solid #c3c6d7', justifyContent: 'space-between' }}>
        <Typography sx={{ fontSize: '11px', fontWeight: 700, color: '#434655', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Content Manager
        </Typography>
        
        {isPublished ? (
          <Box sx={{ 
            px: 1.5, py: 0.5, bgcolor: '#dcfce7', color: '#166534', 
            borderRadius: '20px', fontSize: '10px', fontWeight: 800,
            border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', gap: 0.5
          }}>
            <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14 }}>verified</Box>
            PUBLISHED
          </Box>
        ) : (
          <Button
            size="small"
            variant="contained"
            disabled={isPublishing}
            onClick={() => setIsPublishModalOpen(true)}
            sx={{ 
              fontSize: '10px', fontWeight: 700, textTransform: 'none',
              bgcolor: '#22c55e', borderRadius: 1.5, px: 1.5, minWidth: 'auto',
              boxShadow: 'none', '&:hover': { bgcolor: '#16a34a', boxShadow: 'none' }
            }}
          >
            {isPublishing ? '...' : 'Publish'}
          </Button>
        )}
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
              value={currentVersion?.id || ''}
              onChange={(e) => {
                if (e.target.value === 'CREATE_NEW') {
                  setIsAddingVersion(true);
                  setNewItemName('');
                } else {
                  onVersionChange(e.target.value as string);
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
              renderValue={() => (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e' }} />
                  <Typography sx={{ fontSize: '13px', fontWeight: 600 }}>
                    {currentVersion?.version}
                    {currentVersion?.id === latestPublishedVersionId && (
                      <Box component="span" sx={{ ml: 1, color: '#22c55e', fontSize: '11px', fontWeight: 700 }}>
                        (latest)
                      </Box>
                    )}
                  </Typography>
                </Stack>
              )}
            >
               {allVersions.map((v) => (
                <MenuItem key={v.id} value={v.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ fontSize: '13px', fontWeight: 600 }}>{v.version}</Typography>
                  {v.id === latestPublishedVersionId && (
                    <Box sx={{ 
                      ml: 2, px: 1, py: 0.2, bgcolor: '#dcfce7', color: '#166534', 
                      borderRadius: '4px', fontSize: '9px', fontWeight: 800,
                      border: '1px solid #bbf7d0'
                    }}>
                      LATEST
                    </Box>
                  )}
                </MenuItem>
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
          {!isPublished && (
            <Stack direction="row" spacing={0.5}>
              <Tooltip title={isManageMode ? "Exit Manage Mode" : "Manage Structure"}>
                <IconButton 
                  size="small" 
                  onClick={() => setIsManageMode(!isManageMode)}
                  sx={{ color: isManageMode ? '#004ac6' : '#737686', bgcolor: isManageMode ? 'rgba(0, 74, 198, 0.1)' : 'transparent' }}
                >
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>{isManageMode ? 'check' : 'edit_note'}</Box>
                </IconButton>
              </Tooltip>
              <IconButton size="small" sx={{ color: '#004ac6' }} onClick={() => setIsAddingSection(true)}>
                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18 }}>add</Box>
              </IconButton>
            </Stack>
          )}
        </Stack>

        <List sx={{ p: 0 }}>
          {structure.map((section) => (
            <Box key={section.id} sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => toggleSection(section.id)}
                sx={{
                  borderRadius: 2,
                  bgcolor: expandedSections[section.id] ? '#d5e0f8' : 'transparent',
                  color: expandedSections[section.id] ? '#3c475a' : '#191b23',
                  py: 0.5,
                  px: 1,
                  display: 'flex',
                  justifyContent: 'space-between',
                  '&:hover': { 
                    bgcolor: '#e7e7f3',
                  },
                }}
              >
                <Stack direction="row" sx={{ alignItems: 'center', flexGrow: 1, overflow: 'hidden' }}>
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 18, mr: 1, flexShrink: 0 }}>
                    {expandedSections[section.id] ? 'expand_more' : 'chevron_right'}
                  </Box>
                  {editingItemId === section.id ? (
                    <TextField
                      autoFocus
                      size="small"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onBlur={() => {
                        onUpdateSection(section.id, editingTitle);
                        setEditingItemId(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          onUpdateSection(section.id, editingTitle);
                          setEditingItemId(null);
                        }
                      }}
                      sx={{ '& .MuiInputBase-input': { py: 0, px: 0.5, fontSize: '13px' }, flexGrow: 1 }}
                    />
                  ) : (
                    <Typography noWrap sx={{ fontSize: '13px', fontWeight: expandedSections[section.id] ? 600 : 400, flexGrow: 1 }}>
                      {section.title}
                    </Typography>
                  )}
                </Stack>
                <Stack direction="row" spacing={0} className="sidebar-actions" sx={{ opacity: isManageMode ? 1 : 0, transition: 'opacity 0.2s' }}>
                  <IconButton
                    size="small"
                    sx={{ color: '#737686', p: 0.5 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingItemId(section.id);
                      setEditingTitle(section.title);
                    }}
                  >
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>edit</Box>
                  </IconButton>
                  <IconButton
                    size="small"
                    sx={{ color: '#ef4444', p: 0.5 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteItem({ id: section.id, name: section.title, type: 'section' });
                      setDeleteModalOpen(true);
                    }}
                  >
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>delete</Box>
                  </IconButton>
                </Stack>
                {!isManageMode && !isPublished && (
                  <IconButton
                    size="small"
                    className="add-page-btn"
                    sx={{ color: '#004ac6', opacity: 0.4, p: 0.5, '&:hover': { opacity: 1 } }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAddingPageToSectionId(section.id);
                      setIsAddingSection(false);
                    }}
                  >
                    <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>add</Box>
                  </IconButton>
                )}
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
                    <Button size="small" sx={{ fontSize: '11px', color: '#434655' }} onClick={() => setAddingPageToSectionId(null)}>Cancel</Button>
                    <Button size="small" variant="contained" sx={{ fontSize: '11px', bgcolor: '#004ac6' }} onClick={() => handleAddPage(section.id)}>Save Page</Button>
                  </Stack>
                </Box>
              )}

              {expandedSections[section.id] && section.pageVersions?.length > 0 && (
                <List sx={{ ml: 3, mt: 0.5, borderLeft: '1px solid #c3c6d7', py: 0 }}>
                  {section.pageVersions.map((page: any) => (
                    <ListItemButton
                      key={page.id}
                      onClick={() => onPageSelect(page)}
                      sx={{
                        py: 0.5,
                        px: 2,
                        ml: '-1px',
                        borderLeft: selectedPageId === page.pageId ? '2px solid #004ac6' : '2px solid transparent',
                        color: selectedPageId === page.pageId ? '#004ac6' : '#434655',
                        display: 'flex',
                        justifyContent: 'space-between',
                        '&:hover': { 
                          color: '#004ac6',
                        },
                      }}
                    >
                      {editingItemId === page.pageId ? (
                        <TextField
                          autoFocus
                          size="small"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onBlur={() => {
                            onUpdatePage(page.pageId, editingTitle);
                            setEditingItemId(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              onUpdatePage(page.pageId, editingTitle);
                              setEditingItemId(null);
                            }
                          }}
                          sx={{ '& .MuiInputBase-input': { py: 0, px: 0, fontSize: '13px' }, flexGrow: 1 }}
                        />
                      ) : (
                        <Typography noWrap sx={{ fontSize: '13px', fontWeight: selectedPageId === page.pageId ? 600 : 400, flexGrow: 1 }}>
                          {page.title}
                        </Typography>
                      )}
                      
                      <Stack direction="row" spacing={0} className="page-actions" sx={{ opacity: isManageMode ? 1 : 0, transition: 'opacity 0.2s' }}>
                        <IconButton
                          size="small"
                          sx={{ color: '#737686', p: 0.2 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingItemId(page.pageId);
                            setEditingTitle(page.title);
                          }}
                        >
                          <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14 }}>edit</Box>
                        </IconButton>
                        <IconButton
                          size="small"
                          sx={{ color: '#ef4444', p: 0.2 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteItem({ id: page.pageId, name: page.title, type: 'page' });
                            setDeleteModalOpen(true);
                          }}
                        >
                          <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 14 }}>delete</Box>
                        </IconButton>
                      </Stack>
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
            {isSyncing ? 'SAVING CHANGES...' : 'LAST UPDATED'}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Box 
              sx={{ 
                width: 8, 
                height: 8, 
                borderRadius: '50%', 
                bgcolor: isSyncing ? '#f59e0b' : (lastSaved ? '#22c55e' : '#737686'),
                boxShadow: isSyncing ? '0 0 0 2px rgba(245, 158, 11, 0.2)' : (lastSaved ? '0 0 0 2px rgba(34, 197, 94, 0.2)' : 'none'),
                transition: 'all 0.3s'
              }} 
            />
            <Typography sx={{ fontSize: '12px', fontWeight: 600, color: showSavedStatus ? '#22c55e' : '#1e293b', transition: 'color 0.3s' }}>
              {isSyncing ? 'Syncing...' : (showSavedStatus ? 'Saved!' : (lastSaved ? `Synced ${lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Not saved yet'))}
            </Typography>
          </Stack>
        </Box>
      </Box>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={() => {
          if (deleteItem) {
            if (deleteItem.type === 'section') onDeleteSection(deleteItem.id);
            else onDeletePage(deleteItem.id);
          }
        }}
        title={deleteItem?.type === 'section' ? 'Hapus Section' : 'Hapus Halaman'}
        description={`Apakah Anda yakin ingin menghapus ${deleteItem?.type === 'section' ? 'section' : 'halaman'}`}
        itemName={deleteItem?.name || ''}
      />

      <PublishConfirmModal
        open={isPublishModalOpen}
        onClose={() => setIsPublishModalOpen(false)}
        onConfirm={handlePublish}
        versionName={currentVersion?.version || ''}
      />
    </Box>
  );
}
