'use client';

import { useEditor, EditorContent, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { ResizableImage } from './extensions/ResizableImage';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableHeader } from '@tiptap/extension-table-header';
import { TableCell } from '@tiptap/extension-table-cell';
import { Placeholder } from '@tiptap/extension-placeholder';
import { TextAlign } from '@tiptap/extension-text-align';
import { Highlight } from '@tiptap/extension-highlight';
import { Color } from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import FontFamily from '@tiptap/extension-font-family';

import { Box, IconButton, Stack, Divider, Tooltip, Menu, MenuItem, Typography } from '@mui/material';
import React from 'react';
import LinkModal from './modals/LinkModal';
import ImageModal from './modals/ImageModal';
import TableModal from './modals/TableModal';

const MenuBar = ({ 
  editor, 
  onOpenLinkModal, 
  onOpenImageModal,
  onOpenTableModal
}: { 
  editor: Editor | null;
  onOpenLinkModal: () => void;
  onOpenImageModal: () => void;
  onOpenTableModal: () => void;
}) => {
  const [fontAnchorEl, setFontAnchorEl] = React.useState<null | HTMLElement>(null);

  if (!editor) return null;

  const fonts = [
    { label: 'Inter (Default)', value: 'Inter, sans-serif' },
    { label: 'Serif', value: 'serif' },
    { label: 'Monospace', value: 'monospace' },
    { label: 'Roboto', value: 'Roboto, sans-serif' },
    { label: 'Montserrat', value: 'Montserrat, sans-serif' },
  ];

  const buttons = [
    { icon: 'undo', action: () => editor.chain().focus().undo().run(), disabled: !editor.can().undo(), tooltip: 'Undo' },
    { icon: 'redo', action: () => editor.chain().focus().redo().run(), disabled: !editor.can().redo(), tooltip: 'Redo' },
    { divider: true },
    { 
      icon: 'font_download', 
      type: 'font', 
      tooltip: 'Font Family' 
    },
    { 
      icon: 'palette', 
      type: 'color',
      action: (color: string) => editor.chain().focus().setColor(color).run(), 
      active: editor.isActive('textStyle', { color: true }), 
      tooltip: 'Font Color' 
    },
    { divider: true },
    { icon: 'format_bold', action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive('bold'), tooltip: 'Bold' },
    { icon: 'format_italic', action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive('italic'), tooltip: 'Italic' },
    { icon: 'format_underlined', action: () => editor.chain().focus().toggleUnderline().run(), active: editor.isActive('underline'), tooltip: 'Underline' },
    { icon: 'format_strikethrough', action: () => editor.chain().focus().toggleStrike().run(), active: editor.isActive('strike'), tooltip: 'Strike' },
    { icon: 'code', action: () => editor.chain().focus().toggleCode().run(), active: editor.isActive('code'), tooltip: 'Inline Code' },
    { icon: 'border_color', action: () => editor.chain().focus().toggleHighlight().run(), active: editor.isActive('highlight'), tooltip: 'Highlight' },
    { divider: true },
    { icon: 'format_h1', action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(), active: editor.isActive('heading', { level: 1 }), tooltip: 'Heading 1' },
    { icon: 'format_h2', action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: editor.isActive('heading', { level: 2 }), tooltip: 'Heading 2' },
    { icon: 'format_h3', action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), active: editor.isActive('heading', { level: 3 }), tooltip: 'Heading 3' },
    { divider: true },
    { icon: 'format_align_left', action: () => editor.chain().focus().setTextAlign('left').run(), active: editor.isActive({ textAlign: 'left' }), tooltip: 'Align Left' },
    { icon: 'format_align_center', action: () => editor.chain().focus().setTextAlign('center').run(), active: editor.isActive({ textAlign: 'center' }), tooltip: 'Align Center' },
    { icon: 'format_align_right', action: () => editor.chain().focus().setTextAlign('right').run(), active: editor.isActive({ textAlign: 'right' }), tooltip: 'Align Right' },
    { divider: true },
    { icon: 'format_list_bulleted', action: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive('bulletList'), tooltip: 'Bullet List' },
    { icon: 'format_list_numbered', action: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive('orderedList'), tooltip: 'Ordered List' },
    { divider: true },
    { 
      icon: 'link', 
      action: () => {
        if (editor.isActive('link')) {
          editor.chain().focus().unsetLink().run();
        } else {
          onOpenLinkModal();
        }
      }, 
      active: editor.isActive('link'), 
      tooltip: 'Add/Remove Link' 
    },
    { 
      icon: 'image', 
      action: onOpenImageModal, 
      active: editor.isActive('image'),
      tooltip: 'Insert Image' 
    },
    { divider: true },
    // Group: Table Management
    { icon: 'table_chart', action: onOpenTableModal, active: editor.isActive('table'), tooltip: 'Insert Table' },
    { 
      icon: 'add_row_above', 
      action: () => editor.chain().focus().addRowBefore().run(), 
      disabled: !editor.isActive('table'),
      tooltip: 'Add Row Above' 
    },
    { 
      icon: 'add_row_below', 
      action: () => editor.chain().focus().addRowAfter().run(), 
      disabled: !editor.isActive('table'),
      tooltip: 'Add Row Below' 
    },
    { 
      icon: 'add_column_left', 
      action: () => editor.chain().focus().addColumnBefore().run(), 
      disabled: !editor.isActive('table'),
      tooltip: 'Add Column Left' 
    },
    { 
      icon: 'add_column_right', 
      action: () => editor.chain().focus().addColumnAfter().run(), 
      disabled: !editor.isActive('table'),
      tooltip: 'Add Column Right' 
    },
    { 
      icon: 'merge_type', 
      action: () => editor.chain().focus().mergeCells().run(), 
      disabled: !editor.isActive('table'),
      tooltip: 'Merge Cells' 
    },
    { 
      icon: 'vertical_split', 
      action: () => editor.chain().focus().splitCell().run(), 
      disabled: !editor.isActive('table'),
      tooltip: 'Split Cell' 
    },
    { 
      icon: 'delete_sweep', 
      action: () => editor.chain().focus().deleteTable().run(), 
      disabled: !editor.isActive('table'),
      sx: { color: '#ef4444' },
      tooltip: 'Delete Table' 
    },
    { divider: true },
    { icon: 'terminal', action: () => editor.chain().focus().toggleCodeBlock().run(), active: editor.isActive('codeBlock'), tooltip: 'Code Block' },
    { icon: 'format_quote', action: () => editor.chain().focus().toggleBlockquote().run(), active: editor.isActive('blockquote'), tooltip: 'Blockquote' },
    { icon: 'horizontal_rule', action: () => editor.chain().focus().setHorizontalRule().run(), tooltip: 'Horizontal Rule' },
    { divider: true },
    { 
      icon: 'format_align_left', 
      action: () => editor.chain().focus().updateAttributes('image', { imageAlign: 'left' }).run(), 
      active: editor.isActive('image', { imageAlign: 'left' }), 
      disabled: !editor.isActive('image'),
      tooltip: 'Image Align Left' 
    },
    { 
      icon: 'format_align_center', 
      action: () => editor.chain().focus().updateAttributes('image', { imageAlign: 'center' }).run(), 
      active: editor.isActive('image', { imageAlign: 'center' }), 
      disabled: !editor.isActive('image'),
      tooltip: 'Image Align Center' 
    },
    { 
      icon: 'format_align_right', 
      action: () => editor.chain().focus().updateAttributes('image', { imageAlign: 'right' }).run(), 
      active: editor.isActive('image', { imageAlign: 'right' }), 
      disabled: !editor.isActive('image'),
      tooltip: 'Image Align Right' 
    },
  ];

  return (
    <Stack
      direction="row"
      spacing={0.5}
      sx={{
        p: 1,
        borderBottom: '1px solid #c3c6d7',
        bgcolor: 'white',
        zIndex: 50,
        flexWrap: 'wrap',
        gap: 0.5,
        boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
        flexShrink: 0,
      }}
    >
      {buttons.map((btn, i) => (
        btn.divider ? (
          <Divider key={i} orientation="vertical" flexItem sx={{ mx: 0.5, my: 0.5 }} />
        ) : btn.type === 'font' ? (
          <React.Fragment key={i}>
            <Tooltip title={btn.tooltip || ''} arrow>
              <Box sx={{ display: 'inline-flex' }}>
                <IconButton
                  size="small"
                  onClick={(e) => setFontAnchorEl(e.currentTarget)}
                  sx={{
                    borderRadius: 1,
                    color: '#475569',
                    bgcolor: 'transparent',
                    '&:hover': { bgcolor: '#f1f5f9' },
                    px: 1,
                    gap: 0.5
                  }}
                >
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>
                    {btn.icon}
                  </Box>
                  <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 16 }}>
                    arrow_drop_down
                  </Box>
                </IconButton>
              </Box>
            </Tooltip>
            <Menu
              anchorEl={fontAnchorEl}
              open={Boolean(fontAnchorEl)}
              onClose={() => setFontAnchorEl(null)}
              slotProps={{
                paper: { sx: { borderRadius: 2, mt: 1, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' } }
              }}
            >
              {fonts.map((f) => (
                <MenuItem 
                  key={f.value} 
                  onClick={() => {
                    (editor.chain().focus() as any).setFontFamily(f.value).run();
                    setFontAnchorEl(null);
                  }}
                  selected={editor.isActive('textStyle', { fontFamily: f.value })}
                  sx={{ fontFamily: f.value, fontSize: '14px' }}
                >
                  {f.label}
                </MenuItem>
              ))}
              <Divider />
              <MenuItem 
                onClick={() => {
                  (editor.chain().focus() as any).unsetFontFamily().run();
                  setFontAnchorEl(null);
                }}
                sx={{ fontSize: '13px', color: '#64748b' }}
              >
                Reset Font
              </MenuItem>
            </Menu>
          </React.Fragment>
        ) : btn.type === 'color' ? (
          <Tooltip key={i} title={btn.tooltip || ''} arrow>
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
              <IconButton
                size="small"
                sx={{
                  borderRadius: 1,
                  color: editor.getAttributes('textStyle').color || '#475569',
                  bgcolor: 'transparent',
                  '&:hover': { bgcolor: '#f1f5f9' },
                }}
              >
                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>
                  {btn.icon}
                </Box>
                <input
                  type="color"
                  onInput={(e: any) => btn.action!(e.target.value)}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0,
                    cursor: 'pointer',
                    width: '100%',
                    height: '100%'
                  }}
                />
              </IconButton>
              <Box 
                sx={{ 
                  position: 'absolute', 
                  bottom: 4, 
                  left: '50%', 
                  transform: 'translateX(-50%)', 
                  width: 12, 
                  height: 2, 
                  bgcolor: editor.getAttributes('textStyle').color || '#475569',
                  borderRadius: 1
                }} 
              />
            </Box>
          </Tooltip>
        ) : (
          <Tooltip key={i} title={btn.tooltip || ''} arrow>
            <Box sx={{ display: 'inline-flex' }}>
              <IconButton
                size="small"
                onClick={btn.action as any}
                disabled={btn.disabled}
                sx={{
                  borderRadius: 1,
                  color: btn.active ? '#004ac6' : '#475569',
                  bgcolor: btn.active ? 'rgba(0, 74, 198, 0.1)' : 'transparent',
                  '&:hover': { bgcolor: btn.active ? 'rgba(0, 74, 198, 0.15)' : '#f1f5f9' },
                  '&.Mui-disabled': { color: '#cbd5e1' },
                  ...(btn.sx || {})
                }}
              >
                <Box component="span" className="material-symbols-outlined" sx={{ fontSize: 20 }}>
                  {btn.icon}
                </Box>
              </IconButton>
            </Box>
          </Tooltip>
        )
      ))}
    </Stack>
  );
};

interface TiptapEditorProps {
  content?: string;
  onChange?: (content: string) => void;
  isPreview?: boolean;
  readOnly?: boolean;
}

export default function TiptapEditor({ content, onChange, isPreview, readOnly }: TiptapEditorProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isLinkModalOpen, setIsLinkModalOpen] = React.useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = React.useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = React.useState(false);

  const extensions = React.useMemo(() => [
    StarterKit,
    ResizableImage.configure({
      allowBase64: true,
    }),
    Table.configure({ resizable: true }),
    TableRow,
    TableHeader,
    TableCell,
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    Highlight,
    Placeholder.configure({ placeholder: 'Ketik disini...' }),
    TextStyle,
    Color,
    FontFamily,
  ], []);

  const editor = useEditor({
    extensions,
    immediatelyRender: false,
    editable: !isPreview && !readOnly,
    content: content || '',
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-slate max-w-none focus:outline-none',
      },
    },
  });

  // Force re-render on every transaction to update toolbar states
  const [, setUpdate] = React.useState(0);
  React.useEffect(() => {
    if (editor) {
      const listener = () => setUpdate(s => s + 1);
      editor.on('transaction', listener);
      return () => {
        editor.off('transaction', listener);
      };
    }
  }, [editor]);

  // Update content from props if changed externally
  React.useEffect(() => {
    if (editor && content !== undefined && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  // Update editable state when isPreview or readOnly changes
  React.useEffect(() => {
    if (editor) {
      editor.setEditable(!isPreview && !readOnly);
    }
  }, [isPreview, readOnly, editor]);

  return (
    <Box
      ref={containerRef}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: isPreview ? '#fafafa' : 'white',
        position: 'relative',
      }}
    >
      {!isPreview && !readOnly && (
        <MenuBar 
          editor={editor} 
          onOpenLinkModal={() => setIsLinkModalOpen(true)}
          onOpenImageModal={() => setIsImageModalOpen(true)}
          onOpenTableModal={() => setIsTableModalOpen(true)}
        />
      )}
      
      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          p: 6,
          // Custom scrollbar styling
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            background: '#e2e8f0',
            borderRadius: '10px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: '#cbd5e1',
          },
          // Firefox support
          scrollbarWidth: 'thin',
          scrollbarColor: '#e2e8f0 transparent',
          
          '& .ProseMirror': {
            fontSize: '15px',
            lineHeight: 1.7,
            color: '#334155',
            outline: 'none',
          },
          '& .ProseMirror h1': { fontSize: '2.5rem', fontWeight: 800, mb: 4, mt: 0, color: '#0f172a' },
          '& .ProseMirror h2': { fontSize: '1.8rem', fontWeight: 700, mb: 3, mt: 6, color: '#1e293b' },
          '& .ProseMirror h3': { fontSize: '1.4rem', fontWeight: 700, mb: 2, mt: 4, color: '#1e293b' },
          '& .ProseMirror p': { mb: 4 },
          '& .ProseMirror img': {
            maxWidth: '100%',
            height: 'auto',
            display: 'block',
            margin: 0,
            transition: 'outline 0.2s',
            '&.ProseMirror-selectednode': {
              outline: '3px solid #004ac6',
            },
          },
          // Resize handles styling for tiptap-extension-resize-image
          '& .resizer': {
            display: 'inline-block',
            lineHeight: 0,
            position: 'relative',
            '& .resizer-handle': {
              width: '12px',
              height: '12px',
              background: '#004ac6',
              border: '2px solid white',
              borderRadius: '50%',
              position: 'absolute',
              zIndex: 10,
              cursor: 'nwse-resize',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            },
          },
          '& .ProseMirror blockquote': {
            borderLeft: '4px solid #004ac6',
            pl: 3,
            py: 0,
            bgcolor: '#f8fafc',
            color: '#475569',
            fontStyle: 'italic',
            mb: 4,
            mx: 0,
          },
          '& .ProseMirror pre': {
            bgcolor: '#0f172a',
            color: '#cbd5e1',
            p: 3,
            borderRadius: 2,
            fontFamily: 'monospace',
            fontSize: '14px',
            mb: 4,
            overflowX: 'auto',
          },
          '& .ProseMirror table': {
            borderCollapse: 'collapse',
            tableLayout: 'fixed',
            width: '100%',
            margin: '2rem 0',
            overflow: 'hidden',
          },
          '& .ProseMirror td, & .ProseMirror th': {
            border: '1px solid #e2e8f0',
            boxSizing: 'border-box',
            minWidth: '1em',
            padding: '2px 8px',
            position: 'relative',
            verticalAlign: 'top',
          },
          '& .ProseMirror td p, & .ProseMirror th p': {
            margin: 0, // Remove paragraph margins inside tables
          },
          '& .ProseMirror th': {
            fontWeight: 'bold',
            textAlign: 'left',
            bgcolor: '#f1f5f9',
          },
          // Column Resizer
          '& .ProseMirror .column-resizer': {
            position: 'absolute',
            right: -2,
            top: 0,
            bottom: 0,
            width: 4,
            zIndex: 20,
            backgroundColor: '#004ac6',
            opacity: 0,
            transition: 'opacity 0.2s',
            cursor: 'col-resize',
          },
          '& .ProseMirror th:hover .column-resizer, & .ProseMirror td:hover .column-resizer': {
            opacity: 0.5,
          },
          '& .ProseMirror .column-resizer:hover': {
            opacity: '1 !important',
          },
          '& .ProseMirror .selectedCell:after': {
            background: 'rgba(0, 74, 198, 0.1)',
            content: '""',
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            pointerEvents: 'none',
            position: 'absolute',
            zIndex: 2,
          },
          '& .ProseMirror p.is-editor-empty:first-of-type::before': {
            content: 'attr(data-placeholder)',
            float: 'left',
            color: '#adb5bd',
            pointerEvents: 'none',
            height: 0,
          },
        }}
      >
        <EditorContent editor={editor} />
      </Box>

      {/* Modals */}
      {editor && (
        <>
          <LinkModal
            open={isLinkModalOpen}
            onClose={() => setIsLinkModalOpen(false)}
            onConfirm={(url) => editor.chain().focus().setLink({ href: url }).run()}
            initialUrl={editor.getAttributes('link').href}
            container={containerRef.current}
          />
          <ImageModal
            open={isImageModalOpen}
            onClose={() => setIsImageModalOpen(false)}
            onConfirm={(url) => (editor.chain().focus() as any).setImage({ src: url }).run()}
            container={containerRef.current}
          />
          <TableModal
            open={isTableModalOpen}
            onClose={() => setIsTableModalOpen(false)}
            onConfirm={(rows, cols) => editor.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run()}
            container={containerRef.current}
          />
        </>
      )}
    </Box>
  );
}
