import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton, Tooltip } from '@mui/material';
import { Link, DarkMode, LightMode } from '@mui/icons-material';

const Navigation = ({ mode, onToggleColorMode }) => {
  return (
    <AppBar 
      position="static" 
      elevation={0}
    >
      <Toolbar sx={{ minHeight: '64px !important' }}>
        <Link sx={{ mr: 2, fontSize: 28, color: 'primary.main' }} />
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1, 
            color: 'text.primary',
            fontWeight: 600,
          }}
        >
          URL Shortener
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 500,
            }}
          >
            Shorten URLs • Track Analytics
          </Typography>
          <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton
              onClick={onToggleColorMode}
              sx={{ 
                ml: 1,
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'action.hover',
                }
              }}
            >
              {mode === 'light' ? <DarkMode /> : <LightMode />}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation; 