import React from 'react';
import {
  Box,
  Typography,
  Card,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Divider,
  Button,
} from '@mui/material';
import {
  ContentCopy,
  OpenInNew,
  History,
  Delete,
} from '@mui/icons-material';
import { useUrlContext } from '../context/UrlContext';
import { urlService } from '../services/api';

const RecentUrls = () => {
  const { recentUrls, clearRecentUrls } = useUrlContext();

  const handleCopy = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleOpen = (url) => {
    window.open(url, '_blank');
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString();
  };

  if (recentUrls.length === 0) {
    return (
      <Card sx={{ p: 3, textAlign: 'center' }}>
        <History sx={{ fontSize: 48, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
        <Typography variant="h6" gutterBottom>
          No Recent URLs
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Your recently shortened URLs will appear here
        </Typography>
      </Card>
    );
  }

  return (
    <Card sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <History sx={{ fontSize: 20 }} />
          Recent URLs
        </Typography>
        <Button
          size="small"
          variant="outlined"
          color="error"
          onClick={clearRecentUrls}
          startIcon={<Delete />}
        >
          Clear All
        </Button>
      </Box>
      
      <List sx={{ p: 0, maxHeight: 400, overflow: 'auto' }}>
        {recentUrls.map((urlData, index) => (
          <React.Fragment key={urlData.shortId}>
            <ListItem sx={{ px: 0, py: 1.5 }}>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: 'monospace',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: 'primary.main',
                      }}
                    >
                      {urlService.getFullShortUrl(urlData.shortId)}
                    </Typography>
                    <Chip
                      label={urlData.shortId}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem' }}
                    />
                  </Box>
                }
                secondary={
                  <Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        wordBreak: 'break-all',
                        fontSize: '0.8rem',
                        mb: 0.5,
                      }}
                    >
                      {urlData.originalUrl}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontSize: '0.75rem' }}
                    >
                      Created: {formatDate(urlData.timestamp)}
                    </Typography>
                  </Box>
                }
              />
              <ListItemSecondaryAction>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <IconButton
                    size="small"
                    onClick={() => handleCopy(urlService.getFullShortUrl(urlData.shortId))}
                    sx={{ color: 'primary.main' }}
                  >
                    <ContentCopy sx={{ fontSize: 16 }} />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => handleOpen(urlService.getFullShortUrl(urlData.shortId))}
                    sx={{ color: 'primary.main' }}
                  >
                    <OpenInNew sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              </ListItemSecondaryAction>
            </ListItem>
            {index < recentUrls.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </List>
    </Card>
  );
};

export default RecentUrls; 