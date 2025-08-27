import React from 'react';
import {
  Typography,
  Paper,
  Box,
  Button,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import { Security, People, Speed } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useIsAuthenticated } from '@azure/msal-react';

const Home = () => {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();

  const features = [
    {
      icon: <Security color="primary" sx={{ fontSize: 40 }} />,
      title: 'Secure Authentication',
      description: 'Enterprise-grade security with Azure Entra ID integration'
    },
    {
      icon: <People color="primary" sx={{ fontSize: 40 }} />,
      title: 'Customer Onboarding',
      description: 'Streamlined onboarding process for new customers'
    },
    {
      icon: <Speed color="primary" sx={{ fontSize: 40 }} />,
      title: 'Fast & Reliable',
      description: 'Quick authentication with modern web technologies'
    }
  ];

  return (
    <Box>
      <Paper elevation={3} sx={{ p: 4, mb: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to Azure Auth Demo
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          A complete authentication solution for customer onboarding
        </Typography>
        <Typography variant="body1" paragraph>
          This demo showcases Azure Entra ID authentication integration with a React frontend 
          and Java Spring Boot backend, perfect for enterprise customer onboarding scenarios.
        </Typography>
        
        {!isAuthenticated ? (
          <Button 
            variant="contained" 
            size="large" 
            sx={{ mt: 2 }}
            onClick={() => window.location.href = '/profile'}
          >
            Get Started - Sign In
          </Button>
        ) : (
          <Box sx={{ mt: 2 }}>
            <Button 
              variant="contained" 
              size="large" 
              sx={{ mr: 2 }}
              onClick={() => navigate('/onboarding')}
            >
              Start Onboarding
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              onClick={() => navigate('/dashboard')}
            >
              View Dashboard
            </Button>
          </Box>
        )}
      </Paper>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                <Box sx={{ mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" component="h2" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;
