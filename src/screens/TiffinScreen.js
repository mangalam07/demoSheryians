import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import MenuModal from '../components/MenuModal.js';

const TiffinScreen = ({ navigation }) => {
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Breakfast');
  const [activeCountCard, setActiveCountCard] = useState('Confirm');
  const [activeNavTab, setActiveNavTab] = useState('Profile');
  const [countData, setCountData] = useState({
    confirmed: 5,
    cancelled: 3,
    total: 8
  });

  const users = [
    { id: '1', name: 'Aman sharma', timeRemaining: '20 remaining', status: 'confirmed', avatar: require('../assets/profile.png') },
    { id: '2', name: 'Aman sharma', timeRemaining: '20 remaining', status: 'cancelled', avatar: require('../assets/profile.png') },
    { id: '3', name: 'Aman sharma', timeRemaining: '20 remaining', status: 'pending', avatar: require('../assets/profile.png') },
    { id: '4', name: 'Aman sharma', timeRemaining: '20 remaining', status: 'pending', avatar: require('../assets/profile.png') },
  ];

  const handleMenuItemPress = (itemId) => {
    console.log('Menu item pressed:', itemId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return '#4CAF50';
      case 'cancelled':
        return '#F44336';
      case 'pending':
        return '#FF9800';
      default:
        return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return '✓';
      case 'cancelled':
        return '⚫';
      case 'pending':
        return '⏸';
      default:
        return '?';
    }
  };

  return (
    <View style={styles.container}>

    {/* Menu Modal */}
      <MenuModal
        isVisible={isMenuVisible}
        onClose={() => setIsMenuVisible(false)}
        onItemPress={handleMenuItemPress}
      />

      {/* Test Modal for debugging */}
      {isMenuVisible && (
        <View style={{
          position: 'absolute',
          top: 100,
          right: 10,
          backgroundColor: 'red',
          padding: 10,
          borderRadius: 5,
          zIndex: 9999,
        }}>
          <Text style={{ color: 'white', fontSize: 12 }}>
            Modal State: {isMenuVisible ? 'VISIBLE' : 'HIDDEN'}
          </Text>
        </View>
      )}

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => {
            console.log('Menu button clicked!');
            console.log('Current isMenuVisible:', isMenuVisible);
            setIsMenuVisible(true);
            console.log('setIsMenuVisible(true) called');
          }}
          activeOpacity={0.8}
        >
          <Image
            source={require('../assets/menu.png')}
            style={styles.menuIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>APNA THALI</Text>
          <Text style={styles.headerSubtitle}>Id : Rest-02</Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.notificationButton} activeOpacity={0.8}>
            <Image
              source={require('../assets/carbon_delivery.png')}
              style={styles.menuIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationButton} activeOpacity={0.8}>
            <Image
              source={require('../assets/bellIcon.png')}
              style={styles.menuIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Meal Type Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Breakfast' && styles.activeTab]}
          onPress={() => setActiveTab('Breakfast')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, activeTab === 'Breakfast' && styles.activeTabText]}>Breakfast</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Lunch' && styles.activeTab]}
          onPress={() => setActiveTab('Lunch')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, activeTab === 'Lunch' && styles.activeTabText]}>Lunch</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Dinner' && styles.activeTab]}
          onPress={() => setActiveTab('Dinner')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, activeTab === 'Dinner' && styles.activeTabText]}>Dinner</Text>
        </TouchableOpacity>
      </View>

      {/* Meal Count Cards */}
      <View style={styles.countCardsContainer}>
        <TouchableOpacity
          style={styles.countCard}
          onPress={() => setActiveCountCard('Confirm')}
          activeOpacity={0.8}
        >
          <View style={styles.countNumberCircle}>
            <Text style={styles.countNumber}>{countData.confirmed}</Text>
          </View>
          <View style={[styles.countDot, styles.greenDot]} />
          <Text style={styles.countLabel}>Confirm</Text>
          {activeCountCard === 'Confirm' && <View style={styles.activeCardIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.countCard}
          onPress={() => setActiveCountCard('Cancel')}
          activeOpacity={0.8}
        >
          <View style={styles.countNumberCircle}>
            <Text style={styles.countNumber}>{countData.cancelled}</Text>
          </View>
          <View style={[styles.countDot, styles.redDot]} />
          <Text style={styles.countLabel}>Cancel</Text>
          {activeCountCard === 'Cancel' && <View style={styles.activeCardIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.countCard}
          onPress={() => setActiveCountCard('Total')}
          activeOpacity={0.8}
        >
          <View style={styles.countNumberCircle}>
            <Text style={styles.countNumber}>{countData.total}</Text>
          </View>
          <View style={[styles.countDot, styles.blueDot]} />
          <Text style={styles.countLabel}>Total</Text>
          {activeCountCard === 'Total' && <View style={styles.activeCardIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtonsContainer}>
        <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
          <Text style={styles.actionButtonIcon}>🏠</Text>
          <Text style={styles.actionButtonText}>Upload Today Meal !</Text>
          <Text style={styles.actionButtonSubtext}>🔒</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} activeOpacity={0.8}>
          <Text style={styles.actionButtonIcon}>🍽️</Text>
          <Text style={styles.actionButtonText}>Is Meal Prepared ?</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Image
            source={require('../assets/search.png')}
            style={styles.searchIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Eg. Aman, Tej, etc"
            placeholderTextColor="#999"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* User List */}
      <ScrollView style={styles.userList}>
        {users.map((user, index) => (
          <View key={user.id} style={styles.userRowContainer}>
            <View style={styles.indexContainer}>
              <Text style={styles.indexText}>1</Text>
            </View>
            <View style={styles.userItem}>
              <View style={styles.userInfo}>
                <View style={styles.userAvatar}>
                  <Image source={user.avatar} style={styles.avatarImage} resizeMode="cover" />
                </View>
                <View style={styles.userDetails}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userTime}>{user.timeRemaining}</Text>
                </View>
              </View>
              <View style={styles.userStatus}>
                <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(user.status) }]}>
                  <Text style={styles.statusIcon}>{getStatusIcon(user.status)}</Text>
                </View>
                <Text style={styles.statusText}>Attendance</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, activeNavTab === 'Home' && styles.activeNavItem]} 
          activeOpacity={0.8}
          onPress={() => setActiveNavTab('Home')}
        >
          <Image 
            source={require('../assets/home-icon.png')} 
            style={[
              styles.navIcon, 
              activeNavTab === 'Home' && styles.activeNavIcon,
              {
                height:50,
                width:50,
              }
            ]} 
            resizeMode="contain" 
          />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeNavTab === 'Chart' && styles.activeNavItem]} 
          activeOpacity={0.8}
          onPress={() => setActiveNavTab('Chart')}
        >
          <Image 
            source={require('../assets/chart-icon.png')} 
            style={[
              styles.navIcon, 
              activeNavTab === 'Chart' && styles.activeNavIcon
            ]} 
            resizeMode="contain" 
          />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeNavTab === 'Profile' && styles.activeNavItem]} 
          activeOpacity={0.8}
          onPress={() => setActiveNavTab('Profile')}
        >
          <Image 
            source={require('../assets/profile-icon.png')} 
            style={[
              styles.navIcon, 
              activeNavTab === 'Profile' && styles.activeNavIcon
            ]} 
            resizeMode="contain" 
          />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeNavTab === 'Users' && styles.activeNavItem]} 
          activeOpacity={0.8}
          onPress={() => setActiveNavTab('Users')}
        >
          <Image 
            source={require('../assets/users-icon.png')} 
            style={[
              styles.navIcon, 
              activeNavTab === 'Users' && styles.activeNavIcon
            ]} 
            resizeMode="contain" 
          />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, activeNavTab === 'Settings' && styles.activeNavItem]} 
          activeOpacity={0.8}
          onPress={() => setActiveNavTab('Settings')}
        >
          <Image 
            source={require('../assets/settings-icon.png')} 
            style={[
              styles.navIcon, 
              activeNavTab === 'Settings' && styles.activeNavIcon
            ]} 
            resizeMode="contain" 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 10
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingTop: 50,
  },
  menuButton: {
    padding: 10,
    height:50,
    width:50,
    justifyContent:'center',
    alignItems:'center',
  },
  menuIcon: {
    width: 24,
    height: 24,
    tintColor: '#333',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  headerLeft: {
    flex: 1,
    marginLeft: 10,
  },
  headerRight: {
    flexDirection: 'row',
  },
  notificationButton: {
    padding: 10,
  },
  notificationIcon: {
    fontSize: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 10,
  },
  activeTab: {
    backgroundColor: '#FF5722',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: 'white',
  },
  countCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  countCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    paddingVertical: 35,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    position: 'relative',
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    // Android Shadow
    elevation: 8,
  },
  activeCardIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 20,
    right: 20,
    height: 4,
    backgroundColor: '#FF5722',
    borderRadius: 2,
  },
  countNumberCircle: {
    width: 55,
    height: 55,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    backgroundColor: 'white',
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Android Shadow
    elevation: 20,
  },
  countNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF5722',
  },
  countDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginVertical: 5,
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    // Android Shadow
    elevation: 4,
  },
  greenDot: {
    backgroundColor: '#4CAF50',
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 10,
    shadowRadius: 3,
    // Android Shadow
    elevation: 15,
  },
  redDot: {
    backgroundColor: '#F44336',
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 10,
    shadowRadius: 3,
    // Android Shadow
    elevation: 15,
  },
  blueDot: {
    backgroundColor: '#2196F3',
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 10,
    shadowRadius: 3,
    // Android Shadow
    elevation: 15,
  },
  countLabel: {
    fontSize: 18,
    fontWeight: '400',
    color: '#FF5722',
  },
  actionButtonsContainer: {
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  actionButton: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.6,
    borderColor: '#FF5722',
  },
  actionButtonIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  actionButtonText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  actionButtonSubtext: {
    fontSize: 16,
  },
  searchContainer: {
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 19,
    borderWidth: 0.6,
    borderColor: '#000',
    paddingHorizontal: 15,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    tintColor: '#666',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#333',
  },
  userList: {
    flex: 1,
    paddingHorizontal: 15,
  },
  userRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userItem: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  indexContainer: {
    width: 30,
    height: 30,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    backgroundColor: '#FDB8A0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FA4A0C',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF5722',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarImage: {
    width: 45,
    height: 45,
    borderRadius: 10,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  userTime: {
    fontSize: 13,
    fontWeight: '400',
    color: '#666',
  },
  userStatus: {
    alignItems: 'center',
  },
  statusIndicator: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  statusIcon: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 10,
    color: '#666',
  },
  bottomNav: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: '#FFEFFE',
    paddingVertical: 10,
    paddingHorizontal: 7,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginHorizontal: 18,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    marginHorizontal: 5,
    backgroundColor: 'white',
    borderRadius: 15,
    height: 55,
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    // Android Shadow
    elevation: 5,
  },
  activeNavItem: {
    backgroundColor: '#FF5722',
    borderRadius: 15,
    marginHorizontal: 5,
    height: 70, // Extra height for active tab
    paddingVertical: 10,
    // Enhanced shadow for active item
    shadowColor: '#FF5722',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 12,
    // Scale effect
    transform: [{ scaleY: 1.1 }],
  },
  navIcon: {
    width: 24,
    height: 24,
    tintColor: '#666',
    marginBottom: 4,
  },
  activeNavIcon: {
    width: 28,
    height: 28,
    tintColor: 'white',
    marginBottom: 6,
  },
  navText: {
    fontSize: 10,
    color: '#666',
  },
  activeNavText: {
    fontSize: 11,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default TiffinScreen;
