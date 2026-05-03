'use client';

import React, { useEffect, useRef, useState } from 'react';
import { NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps } from '@tiptap/react';
import Image from '@tiptap/extension-image';
import { Box } from '@mui/material';

function ResizableImageView({ node, selected, updateAttributes }: NodeViewProps) {
  const imageRef = useRef<HTMLImageElement | null>(null);
  const resizeStateRef = useRef<{ startX: number; startWidth: number; side: 'left' | 'right' } | null>(null);
  const [previewWidth, setPreviewWidth] = useState<string>(node.attrs.imageWidth || '100%');
  const [isResizing, setIsResizing] = useState(false);
  const align = (node.attrs.imageAlign as 'left' | 'center' | 'right' | undefined) || 'center';

  useEffect(() => {
    setPreviewWidth(node.attrs.imageWidth || '100%');
  }, [node.attrs.imageWidth]);

  const handleResizeStart = (side: 'left' | 'right') => (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);

    const currentWidth = imageRef.current?.getBoundingClientRect().width;
    resizeStateRef.current = {
      startX: event.clientX,
      startWidth: currentWidth && currentWidth > 0 ? currentWidth : 320,
      side,
    };
    setIsResizing(true);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const resizeState = resizeStateRef.current;
      if (!resizeState) return;

      const deltaX = moveEvent.clientX - resizeState.startX;
      const adjustedDelta = resizeState.side === 'right' ? deltaX : -deltaX;
      const nextWidth = Math.max(120, Math.round(resizeState.startWidth + adjustedDelta));
      setPreviewWidth(`${nextWidth}px`);
    };

    const handlePointerUp = () => {
      const finalWidth = imageRef.current?.getBoundingClientRect().width;
      const resolvedWidth = Math.max(120, Math.round(finalWidth && finalWidth > 0 ? finalWidth : resizeStateRef.current?.startWidth || 320));

      updateAttributes({ imageWidth: `${resolvedWidth}px` });
      setIsResizing(false);
      resizeStateRef.current = null;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  return (
    <NodeViewWrapper
      as="div"
      style={{
        display: 'flex',
        justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        margin: '12px 0',
      }}
      contentEditable={false}
    >
      <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
        <img
          ref={imageRef}
          src={node.attrs.src}
          alt={node.attrs.alt || ''}
          title={node.attrs.title || ''}
          style={{ 
            width: previewWidth, 
            height: 'auto',
            borderRadius: '8px',
            outline: selected ? '2px solid #004ac6' : 'none',
            maxWidth: '100%',
          }}
          draggable={false}
        />
        {isResizing && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '8px',
              pointerEvents: 'none',
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        )}
        {selected && (
          <>
            <button
              type="button"
              onPointerDown={handleResizeStart('left')}
              style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                width: '12px',
                height: '12px',
                transform: 'translate(-50%, -50%)',
                cursor: 'ew-resize',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: '#004ac6',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                padding: 0,
                zIndex: 10,
              }}
              aria-label="Resize left"
            />
            <button
              type="button"
              onPointerDown={handleResizeStart('right')}
              style={{
                position: 'absolute',
                top: '50%',
                right: 0,
                width: '12px',
                height: '12px',
                transform: 'translate(50%, -50%)',
                cursor: 'ew-resize',
                borderRadius: '50%',
                border: '2px solid white',
                backgroundColor: '#004ac6',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                padding: 0,
                zIndex: 10,
              }}
              aria-label="Resize right"
            />
          </>
        )}
      </div>
    </NodeViewWrapper>
  );
}

export const ResizableImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      imageWidth: {
        default: '100%',
        parseHTML: (element) => {
          const width =
            element.getAttribute('data-image-width') ||
            element.style.width ||
            element.getAttribute('width');

          if (!width) return '100%';
          return /^\d+$/.test(width) ? `${width}px` : width;
        },
        renderHTML: (attributes) => {
          if (!attributes.imageWidth) return {};

          const align =
            attributes.imageAlign === 'left' ||
            attributes.imageAlign === 'right' ||
            attributes.imageAlign === 'center'
              ? attributes.imageAlign
              : 'center';

          const alignStyle =
            align === 'left'
              ? 'display: block; margin-left: 0; margin-right: auto;'
              : align === 'right'
                ? 'display: block; margin-left: auto; margin-right: 0;'
                : 'display: block; margin-left: auto; margin-right: auto;';

          return {
            'data-image-width': attributes.imageWidth,
            style: `width: ${attributes.imageWidth}; height: auto; ${alignStyle}`,
          };
        },
      },
      imageAlign: {
        default: 'center',
        parseHTML: (element) => {
          const align = element.getAttribute('data-image-align');
          if (align === 'left' || align === 'center' || align === 'right') {
            return align;
          }
          return 'center';
        },
        renderHTML: (attributes) => {
          if (!attributes.imageAlign) return {};
          return {
            'data-image-align': attributes.imageAlign,
          };
        },
      },
    };
  },
  addNodeView() {
    return ReactNodeViewRenderer(ResizableImageView);
  },
});
