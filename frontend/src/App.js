import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MsalAuthenticationTemplate } from '@azure/msal-react';
import { InteractionType } from '@azure/msal-browser';
import { loginRequest } from './authConfig';
import Layout from './components/Layout';
import Home from './components/Home';
import Profile from './components/Profile';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import TokenInspector from './components/TokenInspector';

function App() {
  const authRequest = {
    ...loginRequest
  };

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/profile"
          element={
            <MsalAuthenticationTemplate
              interactionType={InteractionType.Redirect}
              authenticationRequest={authRequest}
            >
              <Profile />
            </MsalAuthenticationTemplate>
          }
        />
        <Route
          path="/onboarding"
          element={
            <MsalAuthenticationTemplate
              interactionType={InteractionType.Redirect}
              authenticationRequest={authRequest}
            >
              <Onboarding />
            </MsalAuthenticationTemplate>
          }
        />
        <Route
          path="/token-inspector"
          element={
            <MsalAuthenticationTemplate
              interactionType={InteractionType.Redirect}
              authenticationRequest={authRequest}
            >
              <TokenInspector />
            </MsalAuthenticationTemplate>
          }
        />
        <Route
          path="/dashboard"
          element={
            <MsalAuthenticationTemplate
              interactionType={InteractionType.Redirect}
              authenticationRequest={authRequest}
            >
              <Dashboard />
            </MsalAuthenticationTemplate>
          }
        />
      </Routes>
    </Layout>
  );
}

export default App;
