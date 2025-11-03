import React, { useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';

// Import all pages
import HomePage from './HomePage';
import ProfilePage from './ProfilePage';
import BookingsPage from './BookingsPage';
import AboutPage from './AboutPage';
import SignUpPage from './SignUpPage';
import Navigation from './Navigation';

const App = () => {
  const [activeScreen, setActiveScreen] = useState('home');

  // Function to render the active screen
  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomePage />;
      case 'profile':
        return <ProfilePage />;
      case 'bookings':
        return <BookingsPage />;
      case 'about':
        return <AboutPage />;
      case 'signup':
          return <SignUpPage onBack={() => setActiveScreen('home')} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Main Content Area */}
      <View style={styles.content}>
        {renderScreen()}
      </View>
      
      {/* Bottom Navigation */}
      <Navigation 
        activeScreen={activeScreen} 
        onChangeScreen={setActiveScreen} 
        onSignUp={() => setActiveScreen('signup')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
  },
});

export default App;