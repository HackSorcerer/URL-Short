import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Card,
  IconButton,
  Snackbar,
  Grid,
} from '@mui/material';
import { ContentCopy, Link, CheckCircle, TrendingUp } from '@mui/icons-material';
import { urlService } from '../services/api';
import { useUrlContext } from '../context/UrlContext';
import RecentUrls from './RecentUrls';

const UrlShortener = () => {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { addRecentUrl } = useUrlContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!longUrl.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    if (!urlService.validateUrl(longUrl)) {
      setError('Please enter a valid URL (include http:// or https://)');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await urlService.generateShortUrl(longUrl);
      const fullShortUrl = urlService.getFullShortUrl(result.id);
      setShortUrl(fullShortUrl);
      setShowSuccess(true);
      
      // Add to recent URLs
      addRecentUrl({
        shortId: result.id,
        originalUrl: longUrl,
        timestamp: Date.now(),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
  };

  return (
    <Box sx={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header Section */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Link sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          URL Shortener
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Transform your long URLs into short, shareable links
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ flex: 1, mb: 3 }}>
        {/* URL Shortening Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
              Shorten URL
            </Typography>
            
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Enter your long URL"
                variant="outlined"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="https://example.com/very-long-url"
                disabled={loading}
                sx={{ mb: 3 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading || !longUrl.trim()}
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  'Shorten URL'
                )}
              </Button>
            </form>

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
          </Card>
        </Grid>

        {/* Results Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
              Your Shortened URL
            </Typography>
            
            {shortUrl ? (
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    p: 2,
                    bgcolor: 'background.default',
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: 'divider',
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      flex: 1,
                      wordBreak: 'break-all',
                      fontFamily: 'monospace',
                      fontSize: '0.875rem',
                    }}
                  >
                    {shortUrl}
                  </Typography>
                  <IconButton
                    onClick={handleCopy}
                    color={copied ? 'success' : 'primary'}
                    size="small"
                  >
                    {copied ? <CheckCircle /> : <ContentCopy />}
                  </IconButton>
                </Box>
                {copied && (
                  <Typography variant="caption" color="success.main" sx={{ display: 'block', mb: 2 }}>
                    ✓ Copied to clipboard!
                  </Typography>
                )}
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => window.open(shortUrl, '_blank')}
                  sx={{ mb: 2 }}
                >
                  Test URL
                </Button>
              </Box>
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '200px',
                  color: 'text.secondary',
                }}
              >
                <TrendingUp sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                <Typography variant="body2" textAlign="center">
                  Enter a URL above to get your shortened link
                </Typography>
              </Box>
            )}
          </Card>
        </Grid>

        {/* Recent URLs Section */}
        <Grid item xs={12} md={4}>
          <RecentUrls />
        </Grid>
      </Grid>

      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={handleCloseSuccess}
        message="URL shortened successfully!"
      />
    </Box>
  );
};

export default UrlShortener; 