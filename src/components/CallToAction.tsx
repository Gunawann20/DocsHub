'use client';

import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';

export default function CallToAction() {
  return (
    <Box sx={{ py: 8, px: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Box 
          component={motion.div}
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          sx={{ 
            bgcolor: 'grey.900', 
            borderRadius: 4, 
            p: { xs: 6, md: 8 }, 
            textAlign: 'center', 
            position: 'relative', 
            overflow: 'hidden' 
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography variant="h1" sx={{ color: 'common.white' }}>
              Can't find what you're looking for?
            </Typography>
            <Typography variant="body1" sx={{ color: 'grey.400', maxWidth: 600, mx: 'auto' }}>
              Our community-driven documentation is updated daily. Check our support forums or reach out to the engineering team.
            </Typography>
            <Stack direction="row" spacing={2} useFlexGap sx={{ mt: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button 
                variant="contained" 
                sx={{ 
                  bgcolor: 'common.white', 
                  color: 'grey.900', 
                  fontWeight: 'bold', 
                  px: 4, 
                  py: 1.5,
                  '&:hover': { bgcolor: 'grey.100' }
                }}
              >
                Visit Forums
              </Button>
              <Button 
                variant="outlined" 
                sx={{ 
                  borderColor: 'grey.700', 
                  color: 'common.white', 
                  bgcolor: 'grey.800',
                  fontWeight: 'bold', 
                  px: 4, 
                  py: 1.5,
                  '&:hover': { bgcolor: 'grey.700', borderColor: 'grey.600' }
                }}
              >
                Submit Feedback
              </Button>
            </Stack>
          </Box>

          {/* Abstract Background Pattern */}
          <Box sx={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }}>
            <Box 
              sx={{ 
                position: 'absolute', 
                right: -80, 
                top: -80, 
                width: 384, 
                height: 384, 
                bgcolor: 'primary.main', 
                borderRadius: '50%', 
                filter: 'blur(100px)' 
              }} 
            />
            <Box 
              sx={{ 
                position: 'absolute', 
                left: -80, 
                bottom: -80, 
                width: 384, 
                height: 384, 
                bgcolor: 'secondary.main', 
                borderRadius: '50%', 
                filter: 'blur(100px)' 
              }} 
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
