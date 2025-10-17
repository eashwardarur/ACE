import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Navigation = ({ activeScreen, onChangeScreen }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'home' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('home')}
      >
        <Text style={[styles.navText, activeScreen === 'home' && styles.activeNavText]}>Home</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'bookings' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('bookings')}
      >
        <Text style={[styles.navText, activeScreen === 'bookings' && styles.activeNavText]}>Bookings</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'profile' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('profile')}
      >
        <Text style={[styles.navText, activeScreen === 'profile' && styles.activeNavText]}>Profile</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'about' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('about')}
      >
        <Text style={[styles.navText, activeScreen === 'about' && styles.activeNavText]}>About</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    height: 60,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeNavItem: {
    borderTopWidth: 3,
    borderTopColor: '#3f51b5',
  },
  navText: {
    fontSize: 14,
    color: '#757575',
  },
  activeNavText: {
    color: '#3f51b5',
    fontWeight: 'bold',
  },
});

export default Navigation;