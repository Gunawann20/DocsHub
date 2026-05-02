'use client';

import React from 'react';
import { Box, LinearProgress } from '@mui/material';
import { usePathname, useSearchParams } from 'next/navigation';

export default function TopProgressBar() {
  const [loading, setLoading] = React.useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  if (!loading) return null;

  return (
    <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}>
      <LinearProgress 
        sx={{ 
          height: 3, 
          bgcolor: 'transparent',
          '& .MuiLinearProgress-bar': {
            bgcolor: '#004ac6',
            borderRadius: 5
          }
        }} 
      />
    </Box>
  );
}
