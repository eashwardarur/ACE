import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const HomePage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>TravelEase</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Discover Amazing Places</Text>
            <Text style={styles.heroSubtitle}>
              Find and book your perfect getaway with our easy-to-use travel app
            </Text>
            <TouchableOpacity style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Start Exploring</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Featured Destinations */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Destinations</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.destinationsScrollView}
          >
            {['Bali, Indonesia', 'Paris, France', 'Santorini, Greece', 'Tokyo, Japan'].map((destination, index) => (
              <View key={index} style={styles.destinationCard}>
                <View style={styles.destinationImagePlaceholder}>
                  <Text style={styles.destinationImageText}>{destination.charAt(0)}</Text>
                </View>
                <Text style={styles.destinationName}>{destination}</Text>
                <Text style={styles.destinationPrice}>From $899</Text>
                <TouchableOpacity style={styles.bookButton}>
                  <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
        
        {/* Popular Experiences */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Experiences</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.experiencesContainer}>
            {['Beach', 'Mountain', 'City', 'Cultural'].map((experience, index) => (
              <TouchableOpacity key={index} style={styles.experienceItem}>
                <View style={styles.experienceIconPlaceholder}>
                  <Text style={styles.experienceIconText}>{experience.charAt(0)}</Text>
                </View>
                <Text style={styles.experienceName}>{experience}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Special Offers */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Special Offers</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.offersContainer}>
            <TouchableOpacity style={styles.offerCard}>
              <View style={styles.offerContent}>
                <Text style={styles.offerTitle}>Summer Sale</Text>
                <Text style={styles.offerDescription}>Get 25% off on selected destinations</Text>
                <Text style={styles.offerCode}>Use code: SUMMER25</Text>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.offerCard}>
              <View style={styles.offerContent}>
                <Text style={styles.offerTitle}>Last Minute Deals</Text>
                <Text style={styles.offerDescription}>Up to 40% off on bookings this week</Text>
                <Text style={styles.offerCode}>Limited availability</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Newsletter Section */}
        <View style={styles.newsletterSection}>
          <Text style={styles.newsletterTitle}>Stay Updated</Text>
          <Text style={styles.newsletterDescription}>
            Subscribe to our newsletter for exclusive deals and travel tips
          </Text>
          <View style={styles.newsletterInput}>
            <TouchableOpacity style={styles.subscribeButton}>
              <Text style={styles.subscribeButtonText}>Subscribe</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3f51b5',
  },
  headerRight: {
    flexDirection: 'row',
  },
  headerButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#3f51b5',
  },
  headerButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  heroSection: {
    height: 400,
    backgroundColor: '#3f51b5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heroContent: {
    alignItems: 'center',
    maxWidth: 600,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 30,
  },
  heroButton: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
  },
  heroButtonText: {
    color: '#3f51b5',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionContainer: {
    padding: 20,
    backgroundColor: '#ffffff',
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
  },
  seeAllText: {
    color: '#3f51b5',
    fontWeight: '600',
  },
  destinationsScrollView: {
    marginLeft: -10,
  },
  destinationCard: {
    width: width * 0.7,
    maxWidth: 300,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    marginLeft: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  destinationImagePlaceholder: {
    height: 150,
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  destinationImageText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2196f3',
  },
  destinationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  destinationPrice: {
    fontSize: 16,
    color: '#757575',
    marginBottom: 15,
  },
  bookButton: {
    backgroundColor: '#3f51b5',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  experiencesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  experienceItem: {
    alignItems: 'center',
    width: '22%',
  },
  experienceIconPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e8eaf6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  experienceIconText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3f51b5',
  },
  experienceName: {
    fontSize: 14,
    color: '#212121',
    textAlign: 'center',
  },
  offersContainer: {
    marginTop: 5,
  },
  offerCard: {
    backgroundColor: '#e8eaf6',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  offerContent: {
    padding: 10,
  },
  offerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  offerDescription: {
    fontSize: 14,
    color: '#424242',
    marginBottom: 10,
  },
  offerCode: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3f51b5',
  },
  newsletterSection: {
    backgroundColor: '#3f51b5',
    padding: 30,
    alignItems: 'center',
    marginBottom: 15,
  },
  newsletterTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
  },
  newsletterDescription: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: 20,
  },
  newsletterInput: {
    width: '100%',
    maxWidth: 400,
  },
  subscribeButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: '#3f51b5',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomePage;