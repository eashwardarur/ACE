import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const Navigation = ({ activeScreen, onChangeScreen, onSignUp }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'home' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('home')}
      >
        <MaterialIcons 
          name="home" 
          size={24} 
          color={activeScreen === 'home' ? '#3f51b5' : '#757575'} 
        />
        <Text style={[styles.navText, activeScreen === 'home' && styles.activeNavText]}>Home</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'bookings' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('bookings')}
      >
        <MaterialIcons 
          name="book" 
          size={24} 
          color={activeScreen === 'bookings' ? '#3f51b5' : '#757575'} 
        />
        <Text style={[styles.navText, activeScreen === 'bookings' && styles.activeNavText]}>Bookings</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'profile' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('profile')}
      >
        <MaterialIcons 
          name="person" 
          size={24} 
          color={activeScreen === 'profile' ? '#3f51b5' : '#757575'} 
        />
        <Text style={[styles.navText, activeScreen === 'profile' && styles.activeNavText]}>Profile</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navItem, activeScreen === 'about' && styles.activeNavItem]} 
        onPress={() => onChangeScreen('about')}
      >
        <MaterialIcons 
          name="info" 
          size={24} 
          color={activeScreen === 'about' ? '#3f51b5' : '#757575'} 
        />
        <Text style={[styles.navText, activeScreen === 'about' && styles.activeNavText]}>About</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.signUpButton}
        onPress={onSignUp}
      >
        <Text style={styles.signUpButtonText}>Sign Up</Text>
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
    paddingHorizontal: 8,
  },
  navItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeNavItem: {
    borderTopWidth: 3,
    borderTopColor: '#3f51b5',
  },
  navText: {
    fontSize: 12,
    color: '#757575',
    marginTop: 2,
  },
  activeNavText: {
    color: '#3f51b5',
    fontWeight: '500',
  },
  signUpButton: {
    backgroundColor: '#4a90e2',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
    margin: 8,
    marginLeft: 16,
  },
  signUpButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default Navigation;