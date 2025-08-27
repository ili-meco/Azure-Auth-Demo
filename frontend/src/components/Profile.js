import React, { useState, useEffect } from 'react';
import {
  Typography,
  Paper,
  Box,
  Card,
  CardContent,
  Avatar,
  Chip,
  Grid,
  CircularProgress,
  Alert
} from '@mui/material';
import { Person, Email, Business } from '@mui/icons-material';
import { useMsal } from '@azure/msal-react';
import { callMsGraph } from '../utils/graphService';

const Profile = () => {
  const { instance, accounts } = useMsal();
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        setLoading(true);
        
        // Log current account and token info to console
        console.log('🔍 Profile Component - Current Account:', accounts[0]);
        
        // Get access token for Graph API
        const accessTokenRequest = {
          scopes: ['User.Read'],
          account: accounts[0]
        };
        
        const accessTokenResponse = await instance.acquireTokenSilent(accessTokenRequest);
        console.log('🎫 Profile Component - Graph Access Token:', accessTokenResponse.accessToken);
        // Use token to call Microsoft Graph API
        const response = await callMsGraph(instance);
        setGraphData(response);
        console.log('📊 Profile Component - Graph Data:', response);
      } catch (error) {
        console.error('Error fetching profile:', error);
        setError('Failed to load profile information');
      } finally {
        setLoading(false);
      }
    };

    if (accounts.length > 0) {
      getProfile();
    }
  }, [instance, accounts]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  const account = accounts[0];

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        User Profile
      </Typography>
      
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Avatar sx={{ width: 80, height: 80, fontSize: '2rem' }}>
              {account?.name?.charAt(0) || 'U'}
            </Avatar>
          </Grid>
          <Grid item xs>
            <Typography variant="h5" gutterBottom>
              {graphData?.displayName || account?.name || 'User'}
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              {graphData?.mail || account?.username}
            </Typography>
            <Chip 
              icon={<Business />} 
              label={graphData?.companyName || 'Organization'} 
              variant="outlined" 
            />
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                Personal Information
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Display Name
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {graphData?.displayName || account?.name || 'Not available'}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                  Given Name
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {graphData?.givenName || 'Not available'}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                  Surname
                </Typography>
                <Typography variant="body1">
                  {graphData?.surname || 'Not available'}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Email sx={{ mr: 1, verticalAlign: 'middle' }} />
                Contact Information
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {graphData?.mail || account?.username || 'Not available'}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                  User Principal Name
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {graphData?.userPrincipalName || 'Not available'}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                  Office Location
                </Typography>
                <Typography variant="body1">
                  {graphData?.officeLocation || 'Not specified'}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
