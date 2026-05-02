'use client';

import { Button, Stack, Box, Typography } from '@mui/material';

export default function SocialButtons() {
  return (
    <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
      <Button
        variant="outlined"
        fullWidth
        sx={{
          py: 1.25,
          borderColor: '#c3c6d7',
          color: '#191b23',
          textTransform: 'none',
          fontSize: '13px',
          fontWeight: 400,
          '&:hover': {
            bgcolor: '#ededf9',
            borderColor: '#c3c6d7',
          },
          display: 'flex',
          gap: 1,
        }}
      >
        <Box
          component="img"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpN3nZiqZR01ADxKRmvS8qWj3yLnl5VKOxwG5l_v0tVXLo_aXTl-UTa98hOM8pCCORuoLJCzEeM-nyIqVG5-rBRORQ88271CWS-R8P705HJDdsP5m6sipNtbyvPAvyjWesMuUMG_5gpEhSUYPHheIX_eYKVxmUeexv9B8AqbSqtaSWx2oqR3ZvNzVKUBkuWRHuNdjqNehPEcwmK-8lEyGi8emFLz3TfTm7KO9jVqt6cDqf2C-ECIsDtMxdP0S84r7XCDFuXPwBiVYC"
          alt="Google"
          sx={{ width: 20, height: 20 }}
        />
        Google
      </Button>
      <Button
        variant="outlined"
        fullWidth
        sx={{
          py: 1.25,
          borderColor: '#c3c6d7',
          color: '#191b23',
          textTransform: 'none',
          fontSize: '13px',
          fontWeight: 400,
          '&:hover': {
            bgcolor: '#ededf9',
            borderColor: '#c3c6d7',
          },
          display: 'flex',
          gap: 1,
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          sx={{ width: 20, height: 20 }}
        >
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </Box>
        GitHub
      </Button>
    </Stack>
  );
}
