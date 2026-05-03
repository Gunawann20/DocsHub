'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Box, CircularProgress, Stack, IconButton, Tooltip, Divider, Button } from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { useNotification } from '@/context/NotificationContext';

// Original Components
import EditorSidebar from '@/components/admin/editor/EditorSidebar';
import EditorCanvas from '@/components/admin/editor/EditorCanvas';
import EditorPropertyPanel from '@/components/admin/editor/EditorPropertyPanel';

export default function DocumentationEditorPage() {
  const params = useParams();
  const router = useRouter();
  const { setHeaderActions } = useAdmin();
  const { showNotification } = useNotification();

  // Data State
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<any>(null);
  const [currentVersion, setCurrentVersion] = useState<any>(null);
  const [structure, setStructure] = useState<any[]>([]);
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [content, setContent] = React.useState<string>('');
  const [pageMetadata, setPageMetadata] = React.useState<any>(null);
  const [lastSaved, setLastSaved] = React.useState<Date | null>(null);
  const [isSyncing, setIsSyncing] = React.useState(false);
  const [showSavedStatus, setShowSavedStatus] = React.useState(false);
  const [loadingContent, setLoadingContent] = React.useState(false);

  // UI State
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isPropertyPanelOpen, setIsPropertyPanelOpen] = useState(false);
  const isPublished = currentVersion?.status === 'published';

  // 1. Fetch Initial Data (Structure, Versions, etc.)
  const fetchInitialData = useCallback(async (versionId?: string, silent = false) => {
    if (!silent) setLoading(true);
    try {
      // Tambahkan timestamp biar nggak kena cache browser
      const timestamp = new Date().getTime();
      const url = `/api/projects/${params.projectId}/editor?v=${versionId || ''}&t=${timestamp}`;
      
      const response = await fetch(url, {
        cache: 'no-store', // Paksa ambil data terbaru dari server
        headers: {
          'Pragma': 'no-cache',
          'Cache-Control': 'no-cache'
        }
      });
      const result = await response.json();

        if (result.success) {
          setData(result.data);
          setCurrentVersion(result.data.currentVersion);
          setStructure(result.data.structure);
          
          // Auto-select first page if none selected
          if (!selectedPageId && result.data.structure.length > 0) {
            const firstSection = result.data.structure[0];
            if (firstSection.pageVersions && firstSection.pageVersions.length > 0) {
              handlePageSelect(firstSection.pageVersions[0], result.data.currentVersion.id);
            }
          }
        }
    } catch (error) {
      showNotification('Gagal memuat data editor', 'error');
    } finally {
      if (!silent) setLoading(false);
    }
  }, [params.projectId, showNotification, selectedPageId]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  // 2. Handle Actions
  const handlePageSelect = useCallback(async (pageVersion: any, versionIdOverride?: string) => {
    const vId = versionIdOverride || currentVersion?.id;
    if (!vId) return;
    
    setSelectedPageId(pageVersion.pageId);
    setLoadingContent(true);
    
    try {
      const response = await fetch(`/api/projects/${params.projectId}/pages/${pageVersion.pageId}?v=${vId}`);
      const result = await response.json();
      
      if (result.success && result.data) {
        setContent(result.data.content || '');
        setPageMetadata(result.data);
      }
    } catch (error) {
      showNotification('Gagal memuat konten halaman', 'error');
    } finally {
      setLoadingContent(false);
    }
  }, [params.projectId, currentVersion, showNotification]);

  const handleSave = useCallback(async () => {
    if (!selectedPageId || !currentVersion || isPublished) return;
    setIsSyncing(true);
    try {
      const response = await fetch(`/api/projects/${params.projectId}/pages/${selectedPageId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          versionId: currentVersion.id,
          content: content,
        }),
      });

      if (response.ok) {
        setLastSaved(new Date());
        setShowSavedStatus(true);
        setTimeout(() => setShowSavedStatus(false), 3000);
      } else {
        const error = await response.json();
        showNotification(error.message || 'Auto-save gagal', 'error');
      }
    } catch (error) {
      console.error('Auto-save failed', error);
      showNotification('Koneksi terputus, gagal menyimpan', 'error');
    } finally {
      setIsSyncing(false);
    }
  }, [selectedPageId, currentVersion, params.projectId, content]);

  // Auto-save effect (Debounce 2s)
  useEffect(() => {
    if (!selectedPageId || loading || isPublished) return;
    
    const timeout = setTimeout(() => {
      // Only save if content is different from what was loaded/saved
      handleSave();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [content, selectedPageId, handleSave, loading]);

  const handleCreateVersion = useCallback(async (version: string) => {
    try {
      const response = await fetch(`/api/projects/${params.projectId}/versions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version }),
      });
      const result = await response.json();
      if (result.success) {
        showNotification('Versi berhasil dibuat', 'success');
        await fetchInitialData(); // Reload all data to include new version
      }
    } catch (error) {
      showNotification('Gagal membuat versi', 'error');
    }
  }, [params.projectId, showNotification, fetchInitialData]);

  const handleCreateSection = useCallback(async (title: string) => {
    if (!currentVersion) return;
    try {
      const response = await fetch(`/api/projects/${params.projectId}/sections`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          versionId: currentVersion.id,
          title,
        }),
      });
      const result = await response.json();
      if (result.success) {
        showNotification('Section berhasil dibuat', 'success');
        await fetchInitialData(currentVersion.id, true);
      }
    } catch (error) {
      showNotification('Gagal membuat section', 'error');
    }
  }, [currentVersion, params.projectId, showNotification, fetchInitialData]);

  const handleCreatePage = useCallback(async (sectionId: string, title: string) => {
    if (!currentVersion) return;
    try {
      const response = await fetch(`/api/projects/${params.projectId}/pages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          versionId: currentVersion.id,
          sectionId,
          title,
        }),
      });
      const result = await response.json();
      if (result.success) {
        showNotification('Halaman berhasil dibuat', 'success');
        // Refresh structure silently and select the new page
        await fetchInitialData(currentVersion.id, true);
        if (result.data?.pageVersion) {
          handlePageSelect(result.data.pageVersion);
        }
      }
    } catch (error) {
      showNotification('Gagal membuat halaman', 'error');
    }
  }, [currentVersion, params.projectId, showNotification, fetchInitialData, handlePageSelect]);

  const handleUpdateSection = useCallback(async (sectionId: string, title: string) => {
    try {
      const response = await fetch(`/api/projects/${params.projectId}/sections/${sectionId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (response.ok) {
        await fetchInitialData(currentVersion.id, true);
      }
    } catch (error) {
      showNotification('Gagal memperbarui section', 'error');
    }
  }, [currentVersion, params.projectId, fetchInitialData, showNotification]);

  const handleDeleteSection = useCallback(async (sectionId: string) => {
    try {
      const response = await fetch(`/api/projects/${params.projectId}/sections/${sectionId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        showNotification('Section berhasil dihapus', 'success');
        await fetchInitialData(currentVersion.id, true);
      }
    } catch (error) {
      showNotification('Gagal menghapus section', 'error');
    }
  }, [currentVersion, params.projectId, fetchInitialData, showNotification]);

  const handleUpdatePage = useCallback(async (pageId: string, title: string) => {
    try {
      const response = await fetch(`/api/projects/${params.projectId}/pages/${pageId}/metadata`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, versionId: currentVersion.id }),
      });
      if (response.ok) {
        await fetchInitialData(currentVersion.id, true);
      }
    } catch (error) {
      showNotification('Gagal memperbarui halaman', 'error');
    }
  }, [currentVersion, params.projectId, fetchInitialData, showNotification]);

  const handleDeletePage = useCallback(async (pageId: string) => {
    try {
      const response = await fetch(`/api/projects/${params.projectId}/pages/${pageId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        showNotification('Halaman berhasil dihapus', 'success');
        await fetchInitialData(currentVersion.id, true);
        if (selectedPageId === pageId) {
          setSelectedPageId(null);
          setContent('');
          setPageMetadata(null);
        }
      }
    } catch (error) {
      showNotification('Gagal menghapus halaman', 'error');
    }
  }, [currentVersion, params.projectId, selectedPageId, fetchInitialData, showNotification]);

  // 3. Header Actions (Synced with abang's design)
  useEffect(() => {
    setHeaderActions(
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Tooltip title={isPreviewMode ? "Switch to Edit" : "Preview Mode"}>
          <IconButton 
            size="small" 
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            sx={{ 
              color: isPreviewMode ? '#004ac6' : '#475569',
              bgcolor: isPreviewMode ? 'rgba(0, 74, 198, 0.1)' : 'transparent',
              '&:hover': { bgcolor: isPreviewMode ? 'rgba(0, 74, 198, 0.15)' : '#f1f5f9' }
            }}
          >
            <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>
              {isPreviewMode ? 'edit' : 'visibility'}
            </Box>
          </IconButton>
        </Tooltip>
        
        <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 1 }} />
        
        <IconButton 
          size="small" 
          onClick={() => setIsPropertyPanelOpen(prev => !prev)}
          sx={{ 
            color: isPropertyPanelOpen ? '#004ac6' : '#475569',
            bgcolor: isPropertyPanelOpen ? 'rgba(0, 74, 198, 0.1)' : 'transparent',
            '&:hover': { bgcolor: '#f1f5f9' } 
          }}
        >
          <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>settings_suggest</Box>
        </IconButton>
      </Stack>
    );

    return () => setHeaderActions(null);
  }, [isPreviewMode, isPropertyPanelOpen, setHeaderActions]);

  if (loading && !data) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 120px)' }}>
        <CircularProgress sx={{ color: '#004ac6' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 80px)', ml: -2.5, mr: -2.5, mt: -2.5, mb: -2.5, overflow: 'hidden' }}>
      
      {/* Sidebar - Navigation Tree (ABANG'S DESIGN) */}
      <EditorSidebar 
        currentVersion={currentVersion}
        allVersions={data?.allVersions || []}
        structure={structure}
        selectedPageId={selectedPageId}
        onVersionChange={(vId) => fetchInitialData(vId)}
        onPageSelect={handlePageSelect}
        onCreateVersion={handleCreateVersion}
        onCreateSection={handleCreateSection}
        onCreatePage={handleCreatePage}
        onUpdateSection={handleUpdateSection}
        onDeleteSection={handleDeleteSection}
        onUpdatePage={handleUpdatePage}
        onDeletePage={handleDeletePage}
        lastSaved={lastSaved}
        isSyncing={isSyncing}
        showSavedStatus={!isPublished && showSavedStatus}
      />

      {/* Main Content Area (ABANG'S DESIGN) */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {loadingContent ? (
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <CircularProgress size={30} sx={{ color: '#004ac6' }} />
          </Box>
        ) : (
          <EditorCanvas 
            offsetLeft={260} 
            offsetRight={isPropertyPanelOpen ? 320 : 0} 
            isPreviewMode={isPreviewMode}
            content={content}
            onChange={setContent}
            readOnly={isPublished}
          />
        )}
      </Box>

      {/* Property Panel (ABANG'S DESIGN) */}
      <EditorPropertyPanel 
        isOpen={isPropertyPanelOpen} 
        onClose={() => setIsPropertyPanelOpen(false)}
        metadata={pageMetadata}
        onUpdateMetadata={(newData) => setPageMetadata((prev: any) => ({ ...prev, ...newData }))}
      />

    </Box>
  );
}
