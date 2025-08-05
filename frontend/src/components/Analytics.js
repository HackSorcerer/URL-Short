import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Card,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  Grid,
} from '@mui/material';
import { Analytics as AnalyticsIcon, TrendingUp, Visibility, Search } from '@mui/icons-material';
import { urlService } from '../services/api';

const Analytics = () => {
  const [shortId, setShortId] = useState('');
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!shortId.trim()) {
      setError('Please enter a short URL ID');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await urlService.getAnalytics(shortId);
      setAnalytics(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <Box sx={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header Section */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <AnalyticsIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          URL Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Track your shortened URL performance
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ flex: 1, mb: 3 }}>
        {/* Search Section */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%', p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
              Search Analytics
            </Typography>
            
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Enter Short URL ID"
                variant="outlined"
                value={shortId}
                onChange={(e) => setShortId(e.target.value)}
                placeholder="e.g., abc123"
                disabled={loading}
                sx={{ mb: 3 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading || !shortId.trim()}
                sx={{
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  <>
                    <Search sx={{ mr: 1 }} />
                    Get Analytics
                  </>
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
        <Grid item xs={12} md={8}>
          <Card sx={{ height: '100%', p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
              Analytics Results
            </Typography>
            
            {analytics ? (
              <Box>
                                 {/* Stats Cards */}
                 <Grid container spacing={2} sx={{ mb: 3 }}>
                   <Grid item xs={6}>
                     <Card sx={{ p: 2, textAlign: 'center', bgcolor: 'background.default' }}>
                       <TrendingUp sx={{ fontSize: 32, color: 'primary.main', mb: 1 }} />
                       <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
                         {analytics.totalClicks}
                       </Typography>
                       <Typography variant="body2" color="text.secondary">
                         Total Clicks
                       </Typography>
                     </Card>
                   </Grid>
                   
                   <Grid item xs={6}>
                     <Card sx={{ p: 2, textAlign: 'center', bgcolor: 'background.default' }}>
                       <Visibility sx={{ fontSize: 32, color: 'secondary.main', mb: 1 }} />
                       <Typography variant="h4" component="div" sx={{ fontWeight: 700 }}>
                         {analytics.analytics.length}
                       </Typography>
                       <Typography variant="body2" color="text.secondary">
                         Visit Records
                       </Typography>
                     </Card>
                   </Grid>
                 </Grid>

                {/* Visit History */}
                {analytics.analytics.length > 0 ? (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Visit History
                    </Typography>
                                         <List sx={{ maxHeight: 300, overflow: 'auto', bgcolor: 'background.default', borderRadius: 1 }}>
                      {analytics.analytics.map((visit, index) => (
                        <React.Fragment key={index}>
                          <ListItem sx={{ py: 1 }}>
                            <ListItemText
                              primary={`Visit ${index + 1}`}
                              secondary={formatDate(visit.timeStamp)}
                              primaryTypographyProps={{ fontWeight: 500 }}
                            />
                            <Chip
                              label={new Date(visit.timeStamp).toLocaleDateString()}
                              size="small"
                              color="primary"
                              variant="outlined"
                            />
                          </ListItem>
                          {index < analytics.analytics.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 200,
                      color: 'text.secondary',
                    }}
                  >
                    <Visibility sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                    <Typography variant="body2" textAlign="center">
                      No visits recorded yet. Share your shortened URL to see analytics!
                    </Typography>
                  </Box>
                )}
              </Box>
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: 'text.secondary',
                }}
              >
                <AnalyticsIcon sx={{ fontSize: 48, mb: 2, opacity: 0.5 }} />
                <Typography variant="body2" textAlign="center">
                  Enter a short URL ID to view analytics
                </Typography>
              </Box>
            )}
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics; 