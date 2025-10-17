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

const ProfilePage = () => {
  // Mock user data
  const userData = {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    memberSince: "January 2023",
    profileImage: null, // We'll use a placeholder
    savedDestinations: 12,
    completedTrips: 8,
    points: 2450
  };

  // Mock booking history
  const bookingHistory = [
    {
      id: 1,
      destination: "Paris, France",
      date: "15-20 Aug 2023",
      status: "Completed",
      price: "$1,200"
    },
    {
      id: 2,
      destination: "Tokyo, Japan",
      date: "10-18 Oct 2023",
      status: "Completed",
      price: "$1,500"
    },
    {
      id: 3,
      destination: "Bali, Indonesia",
      date: "05-12 Dec 2023",
      status: "Upcoming",
      price: "$950"
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImagePlaceholder}>
              <Text style={styles.profileImageText}>{userData.name.charAt(0)}</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userEmail}>{userData.email}</Text>
          <Text style={styles.memberSince}>Member since {userData.memberSince}</Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userData.savedDestinations}</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userData.completedTrips}</Text>
              <Text style={styles.statLabel}>Trips</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{userData.points}</Text>
              <Text style={styles.statLabel}>Points</Text>
            </View>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          
          <View style={styles.settingsContainer}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIconPlaceholder}>
                <Text style={styles.settingIconText}>🔒</Text>
              </View>
              <Text style={styles.settingText}>Security & Privacy</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIconPlaceholder}>
                <Text style={styles.settingIconText}>💳</Text>
              </View>
              <Text style={styles.settingText}>Payment Methods</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIconPlaceholder}>
                <Text style={styles.settingIconText}>🔔</Text>
              </View>
              <Text style={styles.settingText}>Notifications</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIconPlaceholder}>
                <Text style={styles.settingIconText}>🌐</Text>
              </View>
              <Text style={styles.settingText}>Language & Region</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Bookings */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Bookings</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.bookingsContainer}>
            {bookingHistory.map((booking) => (
              <TouchableOpacity key={booking.id} style={styles.bookingItem}>
                <View style={styles.bookingDetails}>
                  <Text style={styles.bookingDestination}>{booking.destination}</Text>
                  <Text style={styles.bookingDate}>{booking.date}</Text>
                  <View style={styles.bookingFooter}>
                    <Text 
                      style={[
                        styles.bookingStatus, 
                        booking.status === "Completed" ? styles.statusCompleted : styles.statusUpcoming
                      ]}
                    >
                      {booking.status}
                    </Text>
                    <Text style={styles.bookingPrice}>{booking.price}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Support & Help */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support & Help</Text>
          
          <View style={styles.supportContainer}>
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>Contact Support</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>FAQs</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>Terms & Conditions</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>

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
  editButton: {
    padding: 8,
  },
  editButtonText: {
    color: '#3f51b5',
    fontWeight: '600',
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    margin: 15,
    alignItems: 'center',
    elevation: 3,
  },
  profileImageContainer: {
    marginBottom: 15,
  },
  profileImagePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#3f51b5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#757575',
    marginBottom: 5,
  },
  memberSince: {
    fontSize: 14,
    color: '#9e9e9e',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#757575',
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: '#f0f0f0',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 15,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 15,
  },
  seeAllText: {
    color: '#3f51b5',
    fontWeight: '600',
  },
  settingsContainer: {
    marginTop: 5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingIconPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f2ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingIconText: {
    fontSize: 18,
  },
  settingText: {
    fontSize: 16,
    color: '#212121',
  },
  bookingsContainer: {
    marginTop: 5,
  },
  bookingItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  bookingDetails: {},
  bookingDestination: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 5,
  },
  bookingDate: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 10,
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingStatus: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },
  statusCompleted: {
    backgroundColor: '#e8f5e9',
    color: '#4caf50',
  },
  statusUpcoming: {
    backgroundColor: '#e3f2fd',
    color: '#2196f3',
  },
  bookingPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
  },
  supportContainer: {
    marginTop: 5,
  },
  supportItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  supportText: {
    fontSize: 16,
    color: '#212121',
  },
  logoutButton: {
    backgroundColor: '#f44336',
    borderRadius: 10,
    paddingVertical: 15,
    marginHorizontal: 15,
    marginTop: 10,
    marginBottom: 5,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 30,
  },
});

export default ProfilePage;