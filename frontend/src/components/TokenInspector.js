import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Alert,
  TextField
} from '@mui/material';
import { ExpandMore, Visibility, VisibilityOff } from '@mui/icons-material';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../authConfig';

const TokenInspector = () => {
  const { instance, accounts } = useMsal();
  const [tokens, setTokens] = useState({});
  const [showTokens, setShowTokens] = useState(false);
  const [decodedTokens, setDecodedTokens] = useState({});

  // Decode JWT token
  const decodeJWT = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return null;
    }
  };

  // Get tokens and log to console
  const getTokens = async () => {
    if (accounts.length > 0) {
      try {
        console.log('🔍 Token Inspector - Starting token acquisition...');
        
        // Get access token for your API
        const accessTokenResponse = await instance.acquireTokenSilent({
          ...loginRequest,
          account: accounts[0]
        });

        console.log('✅ Access Token Response:', accessTokenResponse);
        console.log('🎫 Access Token:', accessTokenResponse.accessToken);
        
        // Get ID token
        const idToken = accounts[0].idToken;
        console.log('🆔 ID Token:', idToken);

        const tokenData = {
          accessToken: accessTokenResponse.accessToken,
          idToken: idToken,
          expiresOn: accessTokenResponse.expiresOn,
          scopes: accessTokenResponse.scopes
        };

        setTokens(tokenData);

        // Decode tokens
        const decodedAccess = decodeJWT(accessTokenResponse.accessToken);
        const decodedId = idToken ? decodeJWT(idToken) : null;

        console.log('🔓 Decoded Access Token:', decodedAccess);
        console.log('🔓 Decoded ID Token:', decodedId);

        setDecodedTokens({
          accessToken: decodedAccess,
          idToken: decodedId
        });

        // Test API call with token
        testApiCall(accessTokenResponse.accessToken);

      } catch (error) {
        console.error('❌ Error acquiring tokens:', error);
      }
    }
  };

  // Test API call to backend
  const testApiCall = async (accessToken) => {
    try {
      console.log('🚀 Testing API call with token...');
      
      const response = await fetch('http://localhost:8080/api/user/profile', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('📡 API Response Status:', response.status);
      console.log('📡 API Response Headers:', response.headers);

      if (response.ok) {
        const data = await response.json();
        console.log('✅ API Response Data:', data);
      } else {
        const errorText = await response.text();
        console.log('❌ API Error Response:', errorText);
      }
    } catch (error) {
      console.error('❌ API Call Error:', error);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  const isTokenExpired = (exp) => {
    return Date.now() >= (exp * 1000);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        🔍 Token Inspector
      </Typography>
      
      <Alert severity="info" sx={{ mb: 3 }}>
        Use this tool to inspect your JWT tokens and test authentication. 
        Open your browser's Developer Tools (F12) and check the Console tab for detailed logs.
      </Alert>

      <Box sx={{ mb: 3 }}>
        <Button 
          variant="contained" 
          onClick={getTokens}
          sx={{ mr: 2 }}
        >
          Get Current Tokens
        </Button>
        
        <Button 
          variant="outlined" 
          onClick={() => setShowTokens(!showTokens)}
          startIcon={showTokens ? <VisibilityOff /> : <Visibility />}
        >
          {showTokens ? 'Hide' : 'Show'} Raw Tokens
        </Button>
      </Box>

      {Object.keys(tokens).length > 0 && (
        <>
          {/* Token Summary */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Token Summary
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                <Chip 
                  label={`Expires: ${tokens.expiresOn ? new Date(tokens.expiresOn).toLocaleTimeString() : 'N/A'}`}
                  color={tokens.expiresOn && new Date(tokens.expiresOn) > new Date() ? 'success' : 'error'}
                />
                <Chip 
                  label={`Scopes: ${tokens.scopes ? tokens.scopes.length : 0}`}
                  color="primary"
                />
              </Box>

              {tokens.scopes && (
                <Box>
                  <Typography variant="subtitle2">Granted Scopes:</Typography>
                  {tokens.scopes.map((scope, index) => (
                    <Chip key={index} label={scope} size="small" sx={{ mr: 1, mb: 1 }} />
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Decoded Token Details */}
          {decodedTokens.accessToken && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">🎫 Access Token Claims</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ mb: 2 }}>
                  <Chip 
                    label={`Expired: ${isTokenExpired(decodedTokens.accessToken.exp) ? 'Yes' : 'No'}`}
                    color={isTokenExpired(decodedTokens.accessToken.exp) ? 'error' : 'success'}
                    sx={{ mr: 1 }}
                  />
                  <Chip 
                    label={`Expires: ${formatDate(decodedTokens.accessToken.exp)}`}
                    color="info"
                  />
                </Box>
                
                <Typography variant="subtitle2" gutterBottom>Key Claims:</Typography>
                <TextField
                  multiline
                  fullWidth
                  value={JSON.stringify(decodedTokens.accessToken, null, 2)}
                  InputProps={{ readOnly: true }}
                  sx={{ fontFamily: 'monospace' }}
                />
              </AccordionDetails>
            </Accordion>
          )}

          {decodedTokens.idToken && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">🆔 ID Token Claims</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <TextField
                  multiline
                  fullWidth
                  value={JSON.stringify(decodedTokens.idToken, null, 2)}
                  InputProps={{ readOnly: true }}
                  sx={{ fontFamily: 'monospace' }}
                />
              </AccordionDetails>
            </Accordion>
          )}

          {/* Raw Tokens */}
          {showTokens && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h6">🔐 Raw Tokens (Base64)</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2">Access Token:</Typography>
                  <TextField
                    multiline
                    fullWidth
                    value={tokens.accessToken}
                    InputProps={{ readOnly: true }}
                    sx={{ fontFamily: 'monospace', fontSize: '0.8rem', mb: 2 }}
                  />
                </Box>
                
                {tokens.idToken && (
                  <Box>
                    <Typography variant="subtitle2">ID Token:</Typography>
                    <TextField
                      multiline
                      fullWidth
                      value={tokens.idToken}
                      InputProps={{ readOnly: true }}
                      sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}
                    />
                  </Box>
                )}
              </AccordionDetails>
            </Accordion>
          )}
        </>
      )}
    </Box>
  );
};

export default TokenInspector;
