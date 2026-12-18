import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  return (
    <>
      <StatusBar style={loggedInUser ? 'dark' : 'light'} />
      {loggedInUser ? (
        <DashboardScreen
          username={loggedInUser}
          onLogout={() => setLoggedInUser(null)}
        />
      ) : (
        <LoginScreen onLoginSuccess={(user) => setLoggedInUser(user)} />
      )}
    </>
  );
}
