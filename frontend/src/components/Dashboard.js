import React, { useState, useEffect } from 'react';
import {
  Typography,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { TrendingUp, People, Assignment, CheckCircle } from '@mui/icons-material';
import { getDashboardData } from '../utils/apiService';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const data = await getDashboardData();
        setDashboardData(data);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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

  const stats = [
    {
      title: 'Total Customers',
      value: dashboardData?.totalCustomers || '1,234',
      icon: <People color="primary" sx={{ fontSize: 40 }} />,
      color: 'primary'
    },
    {
      title: 'Active Onboardings',
      value: dashboardData?.activeOnboardings || '23',
      icon: <Assignment color="warning" sx={{ fontSize: 40 }} />,
      color: 'warning'
    },
    {
      title: 'Completed Today',
      value: dashboardData?.completedToday || '8',
      icon: <CheckCircle color="success" sx={{ fontSize: 40 }} />,
      color: 'success'
    },
    {
      title: 'Success Rate',
      value: dashboardData?.successRate || '94%',
      icon: <TrendingUp color="info" sx={{ fontSize: 40 }} />,
      color: 'info'
    }
  ];

  const recentOnboardings = dashboardData?.recentOnboardings || [
    {
      id: 1,
      customerName: 'John Doe',
      company: 'Tech Corp',
      status: 'Completed',
      date: '2025-08-26'
    },
    {
      id: 2,
      customerName: 'Jane Smith',
      company: 'Finance Ltd',
      status: 'In Progress',
      date: '2025-08-26'
    },
    {
      id: 3,
      customerName: 'Bob Johnson',
      company: 'Health Inc',
      status: 'Completed',
      date: '2025-08-25'
    }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'in progress':
        return 'warning';
      case 'pending':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h4" component="div">
                      {stat.value}
                    </Typography>
                    <Typography color="text.secondary" variant="body2">
                      {stat.title}
                    </Typography>
                  </Box>
                  {stat.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Recent Onboardings
        </Typography>
        
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Customer Name</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentOnboardings.map((onboarding) => (
                <TableRow key={onboarding.id}>
                  <TableCell>{onboarding.customerName}</TableCell>
                  <TableCell>{onboarding.company}</TableCell>
                  <TableCell>
                    <Chip 
                      label={onboarding.status} 
                      color={getStatusColor(onboarding.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{onboarding.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Dashboard;
