import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  TextInput
} from 'react-native';

const BookingsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  
  // Mock booking data
  const bookings = {
    upcoming: [
      {
        id: 1,
        destination: "Bali, Indonesia",
        hotel: "Bali Beach Resort & Spa",
        checkIn: "Dec 5, 2023",
        checkOut: "Dec 12, 2023",
        guests: 2,
        status: "Confirmed",
        price: "$950",
        image: null // Placeholder
      },
      {
        id: 2,
        destination: "New York, USA",
        hotel: "Manhattan Grand Hotel",
        checkIn: "Jan 15, 2024",
        checkOut: "Jan 20, 2024",
        guests: 1,
        status: "Pending",
        price: "$1,200",
        image: null
      }
    ],
    past: [
      {
        id: 3,
        destination: "Paris, France",
        hotel: "Le Grand Paris Hotel",
        checkIn: "Aug 15, 2023",
        checkOut: "Aug 20, 2023",
        guests: 2,
        status: "Completed",
        price: "$1,200",
        image: null
      },
      {
        id: 4,
        destination: "Tokyo, Japan",
        hotel: "Tokyo Bay Resort",
        checkIn: "Oct 10, 2023",
        checkOut: "Oct 18, 2023",
        guests: 2,
        status: "Completed",
        price: "$1,500",
        image: null
      },
      {
        id: 5,
        destination: "Rome, Italy",
        hotel: "Roman Heritage Hotel",
        checkIn: "Nov 5, 2023",
        checkOut: "Nov 10, 2023",
        guests: 3,
        status: "Completed",
        price: "$1,100",
        image: null
      }
    ],
    canceled: [
      {
        id: 6,
        destination: "London, UK",
        hotel: "The London Royal",
        checkIn: "Sep 20, 2023",
        checkOut: "Sep 25, 2023",
        guests: 2,
        status: "Canceled",
        price: "$1,300",
        image: null
      }
    ]
  };

  const renderBookingCard = (booking) => {
    return (
      <View key={booking.id} style={styles.bookingCard}>
        <View style={styles.bookingHeader}>
          <View style={styles.destinationImagePlaceholder}>
            <Text style={styles.destinationImageText}>{booking.destination.charAt(0)}</Text>
          </View>
          <View style={styles.bookingHeaderInfo}>
            <Text style={styles.destinationName}>{booking.destination}</Text>
            <Text style={styles.hotelName}>{booking.hotel}</Text>
            <View style={styles.statusContainer}>
              <Text 
                style={[
                  styles.statusText, 
                  booking.status === "Confirmed" ? styles.statusConfirmed :
                  booking.status === "Pending" ? styles.statusPending :
                  booking.status === "Completed" ? styles.statusCompleted :
                  styles.statusCanceled
                ]}
              >
                {booking.status}
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.bookingDetails}>
          <View style={styles.bookingDetailRow}>
            <View style={styles.bookingDetailItem}>
              <Text style={styles.bookingDetailLabel}>Check-in</Text>
              <Text style={styles.bookingDetailValue}>{booking.checkIn}</Text>
            </View>
            <View style={styles.bookingDetailItem}>
              <Text style={styles.bookingDetailLabel}>Check-out</Text>
              <Text style={styles.bookingDetailValue}>{booking.checkOut}</Text>
            </View>
          </View>
          
          <View style={styles.bookingDetailRow}>
            <View style={styles.bookingDetailItem}>
              <Text style={styles.bookingDetailLabel}>Guests</Text>
              <Text style={styles.bookingDetailValue}>{booking.guests} {booking.guests > 1 ? 'Persons' : 'Person'}</Text>
            </View>
            <View style={styles.bookingDetailItem}>
              <Text style={styles.bookingDetailLabel}>Total Price</Text>
              <Text style={styles.bookingDetailValue}>{booking.price}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.bookingActions}>
          {(booking.status === "Confirmed" || booking.status === "Pending") && (
            <>
              <TouchableOpacity style={styles.viewDetailsButton}>
                <Text style={styles.viewDetailsButtonText}>View Details</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.modifyButton}>
                <Text style={styles.modifyButtonText}>Modify</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
          
          {booking.status === "Completed" && (
            <>
              <TouchableOpacity style={styles.viewDetailsButton}>
                <Text style={styles.viewDetailsButtonText}>View Details</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.reviewButton}>
                <Text style={styles.reviewButtonText}>Write Review</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.bookAgainButton}>
                <Text style={styles.bookAgainButtonText}>Book Again</Text>
              </TouchableOpacity>
            </>
          )}
          
          {booking.status === "Canceled" && (
            <>
              <TouchableOpacity style={styles.viewDetailsButton}>
                <Text style={styles.viewDetailsButtonText}>View Details</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.bookAgainButton}>
                <Text style={styles.bookAgainButtonText}>Book Again</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>Filter</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search bookings..."
          placeholderTextColor="#9e9e9e"
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
            Past
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'canceled' && styles.activeTab]}
          onPress={() => setActiveTab('canceled')}
        >
          <Text style={[styles.tabText, activeTab === 'canceled' && styles.activeTabText]}>
            Canceled
          </Text>
        </TouchableOpacity>
      </View>

      {/* Booking List */}
      <ScrollView 
        style={styles.bookingList}
        showsVerticalScrollIndicator={false}
      >
        {bookings[activeTab].length > 0 ? (
          bookings[activeTab].map(booking => renderBookingCard(booking))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              No {activeTab} bookings found.
            </Text>
          </View>
        )}
        
        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* New Booking Button */}
      <TouchableOpacity style={styles.newBookingButton}>
        <Text style={styles.newBookingButtonText}>+ New Booking</Text>
      </TouchableOpacity>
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
  filterButton: {
    padding: 8,
  },
  filterButtonText: {
    color: '#3f51b5',
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#3f51b5',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#757575',
  },
  activeTabText: {
    color: '#3f51b5',
    fontWeight: 'bold',
  },
  bookingList: {
    flex: 1,
    padding: 15,
  },
  bookingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  bookingHeader: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  destinationImagePlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  destinationImageText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2196f3',
  },
  bookingHeaderInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  destinationName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 3,
  },
  hotelName: {
    fontSize: 16,
    color: '#424242',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 15,
  },
  statusConfirmed: {
    backgroundColor: '#e8f5e9',
    color: '#4caf50',
  },
  statusPending: {
    backgroundColor: '#fff8e1',
    color: '#ffa000',
  },
  statusCompleted: {
    backgroundColor: '#e3f2fd',
    color: '#2196f3',
  },
  statusCanceled: {
    backgroundColor: '#ffebee',
    color: '#f44336',
  },
  bookingDetails: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  bookingDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  bookingDetailItem: {
    flex: 1,
  },
  bookingDetailLabel: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 3,
  },
  bookingDetailValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#212121',
  },
  bookingActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  viewDetailsButton: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  viewDetailsButtonText: {
    color: '#2196f3',
    fontWeight: '600',
  },
  modifyButton: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  modifyButtonText: {
    color: '#4caf50',
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#ffebee',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#f44336',
    fontWeight: '600',
  },
  reviewButton: {
    flex: 1,
    backgroundColor: '#fff8e1',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  reviewButtonText: {
    color: '#ffa000',
    fontWeight: '600',
  },
  bookAgainButton: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  bookAgainButtonText: {
    color: '#4caf50',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#757575',
  },
  bottomSpacing: {
    height: 80,
  },
  newBookingButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#3f51b5',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    elevation: 4,
  },
  newBookingButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookingsPage;