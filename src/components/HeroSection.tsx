'use client';

import React, { useRef, useEffect } from 'react';
import { Box, Typography, InputBase, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const fullText = "Technical documentation for everything.";
  const [typedText, setTypedText] = React.useState("");
  
  React.useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100); // Kecepatan ngetik (100ms per huruf)

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Network Animation
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 100;
    const connectionDistance = 150;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
      }

      draw() {
        ctx!.fillStyle = 'rgba(37, 99, 235, 0.3)';
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const init = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 400;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, index) => {
        p.update();
        p.draw();

        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.2 * (1 - distance / connectionDistance)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <Box 
      sx={{ 
        bgcolor: 'background.paper', 
        pt: 12, 
        pb: 8, 
        px: 3, 
        borderBottom: '1px solid',
        borderColor: 'grey.200',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Network Animation Canvas */}
      <Box 
        component="canvas"
        ref={canvasRef}
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 1.0,
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <Box sx={{ maxWidth: 768, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 4, position: 'relative', zIndex: 1 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography 
            variant="h1" 
            color="text.primary" 
            sx={{ 
              mb: 3, 
              fontSize: { xs: '2.5rem', md: '3.75rem' },
              fontWeight: 800,
              textAlign: 'center'
            }}
          >
            {typedText}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              style={{ 
                display: 'inline-block', 
                width: '4px', 
                height: '0.9em', 
                backgroundColor: '#2563eb',
                marginLeft: '4px',
                verticalAlign: 'middle'
              }}
            />
          </Typography>
          <Typography 
            variant="body1" 
            color="text.secondary" 
            sx={{ 
              maxWidth: 500, 
              mx: 'auto',
              opacity: 0,
              animation: 'fadeInUp 0.8s ease-out 0.2s forwards'
            }}
          >
            Explore comprehensive guides, API references, and architecture blueprints for the industry's most powerful technologies.
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box sx={{ position: 'relative', maxWidth: 600, mx: 'auto', width: '100%' }}>
          <Box sx={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', display: 'flex', color: 'text.secondary', pointerEvents: 'none' }}>
            <span className="material-symbols-outlined">search</span>
          </Box>
          <InputBase
            inputRef={searchInputRef}
            placeholder="Search all docs..."
            sx={{
              width: '100%',
              bgcolor: 'grey.100',
              border: '1px solid',
              borderColor: 'grey.300',
              borderRadius: 3,
              py: 2,
              pl: 6,
              pr: 2,
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'grey.50',
                borderColor: 'grey.400',
              },
              '&.Mui-focused': {
                bgcolor: 'background.paper',
                borderColor: 'primary.main',
                boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.1)',
              }
            }}
          />
          <Box sx={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', display: { xs: 'none', md: 'flex' } }}>
            <Box 
              component="kbd" 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 0.5, 
                px: 1, 
                py: 0.5, 
                fontSize: '0.75rem', 
                fontWeight: 500, 
                color: 'text.secondary', 
                bgcolor: 'background.paper', 
                border: '1px solid', 
                borderColor: 'grey.200', 
                borderRadius: 1 
              }}
            >
              <span style={{ fontSize: '0.875rem' }}>⌘</span>K
            </Box>
          </Box>
        </Box>

        <Box sx={{ pt: 2 }}>
          <Typography 
            variant="overline" 
            sx={{ 
              display: 'block', 
              color: 'text.secondary', 
              fontWeight: 600, 
              letterSpacing: '0.05em', 
              mb: 1 
            }}
          >
            POPULAR SEARCHES
          </Typography>
          <Stack direction="row" spacing={1.5} useFlexGap sx={{ mt: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['Authentication', 'Deployment', 'Webhooks'].map((term) => (
              <Chip 
                key={term} 
                label={term} 
                onClick={() => {}} 
                sx={{ 
                  bgcolor: 'grey.100', 
                  fontWeight: 500, 
                  '&:hover': { bgcolor: 'grey.200' } 
                }} 
              />
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
