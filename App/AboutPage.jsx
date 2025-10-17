import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  Image
} from 'react-native';

const AboutPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={styles.placeholder}></View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Company Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>TRAVEL</Text>
          </View>
          <Text style={styles.companyName}>TravelEase</Text>
          <Text style={styles.tagline}>Discover the world, one journey at a time</Text>
        </View>

        {/* Our Story */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Story</Text>
          <Text style={styles.paragraph}>
            Founded in 2020, TravelEase began with a simple mission: to make travel planning seamless and enjoyable. 
            What started as a small team of travel enthusiasts has grown into a dedicated company committed to 
            providing exceptional travel experiences for our customers.
          </Text>
          <Text style={styles.paragraph}>
            Our journey has taken us across continents, building partnerships with the best hotels, tour operators, 
            and local guides to ensure that every trip booked through TravelEase exceeds expectations.
          </Text>
        </View>

        {/* Our Mission */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Mission</Text>
          <Text style={styles.paragraph}>
            At TravelEase, we believe that travel should be accessible to everyone. Our mission is to connect 
            travelers with authentic experiences while providing transparent pricing, reliable service, and 
            personalized recommendations.
          </Text>
          <View style={styles.missionPoints}>
            <View style={styles.missionPoint}>
              <View style={styles.pointIcon}>
                <Text style={styles.pointIconText}>✓</Text>
              </View>
              <Text style={styles.pointText}>Curate authentic travel experiences</Text>
            </View>
            <View style={styles.missionPoint}>
              <View style={styles.pointIcon}>
                <Text style={styles.pointIconText}>✓</Text>
              </View>
              <Text style={styles.pointText}>Promote sustainable tourism practices</Text>
            </View>
            <View style={styles.missionPoint}>
              <View style={styles.pointIcon}>
                <Text style={styles.pointIconText}>✓</Text>
              </View>
              <Text style={styles.pointText}>Support local communities worldwide</Text>
            </View>
            <View style={styles.missionPoint}>
              <View style={styles.pointIcon}>
                <Text style={styles.pointIconText}>✓</Text>
              </View>
              <Text style={styles.pointText}>Provide exceptional customer service</Text>
            </View>
          </View>
        </View>

        {/* Our Team */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our Team</Text>
          <Text style={styles.paragraph}>
            Our diverse team of travel experts, technology innovators, and customer service specialists work 
            together to create the best travel platform for our users.
          </Text>
          
          <View style={styles.teamContainer}>
            <View style={styles.teamMember}>
              <View style={styles.teamMemberPhoto}>
                <Text style={styles.teamMemberInitial}>S</Text>
              </View>
              <Text style={styles.teamMemberName}>Sarah Johnson</Text>
              <Text style={styles.teamMemberRole}>CEO & Founder</Text>
            </View>
            
            <View style={styles.teamMember}>
              <View style={styles.teamMemberPhoto}>
                <Text style={styles.teamMemberInitial}>M</Text>
              </View>
              <Text style={styles.teamMemberName}>Michael Chen</Text>
              <Text style={styles.teamMemberRole}>Head of Operations</Text>
            </View>
            
            <View style={styles.teamMember}>
              <View style={styles.teamMemberPhoto}>
                <Text style={styles.teamMemberInitial}>A</Text>
              </View>
              <Text style={styles.teamMemberName}>Aisha Patel</Text>
              <Text style={styles.teamMemberRole}>Lead Travel Expert</Text>
            </View>
          </View>
        </View>

        {/* Why Choose Us */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose Us</Text>
          
          <View style={styles.featureContainer}>
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🌟</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Curated Experiences</Text>
                <Text style={styles.featureDescription}>
                  Hand-picked destinations and activities vetted by our travel experts.
                </Text>
              </View>
            </View>
            
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>💰</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Best Price Guarantee</Text>
                <Text style={styles.featureDescription}>
                  We match or beat any comparable travel package price.
                </Text>
              </View>
            </View>
            
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🔒</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Secure Booking</Text>
                <Text style={styles.featureDescription}>
                  Advanced encryption and secure payment processing.
                </Text>
              </View>
            </View>
            
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>🌍</Text>
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Global Support</Text>
                <Text style={styles.featureDescription}>
                  24/7 customer service in multiple languages.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Text style={styles.contactLabel}>Email:</Text>
              <Text style={styles.contactValue}>support@travelease.com</Text>
            </View>
            
            <View style={styles.contactItem}>
              <Text style={styles.contactLabel}>Phone:</Text>
              <Text style={styles.contactValue}>+1 (555) 123-4567</Text>
            </View>
            
            <View style={styles.contactItem}>
              <Text style={styles.contactLabel}>Address:</Text>
              <Text style={styles.contactValue}>
                123 Travel Street, Suite 100
                San Francisco, CA 94105
              </Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.contactButtonText}>Send Us a Message</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#3f51b5',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
  },
  placeholder: {
    width: 40,
  },
  logoContainer: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#ffffff',
    marginBottom: 15,
  },
  logoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3f51b5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  logoText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  companyName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  tagline: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 15,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 15,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: '#424242',
    marginBottom: 15,
  },
  missionPoints: {
    marginTop: 10,
  },
  missionPoint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  pointIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pointIconText: {
    color: '#4caf50',
    fontWeight: 'bold',
  },
  pointText: {
    fontSize: 16,
    color: '#424242',
    flex: 1,
  },
  teamContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  teamMember: {
    alignItems: 'center',
    width: '30%',
    marginBottom: 20,
  },
  teamMemberPhoto: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  teamMemberInitial: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196f3',
  },
  teamMemberName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    textAlign: 'center',
    marginBottom: 3,
  },
  teamMemberRole: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
  },
  featureContainer: {
    marginTop: 5,
  },
  feature: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    color: '#757575',
    lineHeight: 20,
  },
  contactInfo: {
    marginBottom: 20,
  },
  contactItem: {
    marginBottom: 12,
  },
  contactLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 3,
  },
  contactValue: {
    fontSize: 16,
    color: '#424242',
  },
  contactButton: {
    backgroundColor: '#3f51b5',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 30,
  },
});

export default AboutPage;