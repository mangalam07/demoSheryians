import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = () => {
    if (phoneNumber.trim()) {
      navigation.navigate('Tiffin');
    }
  };

  return (
    <View style={styles.container}>
      {/* First Part: Logo and Title */}
      <View style={styles.topSection}>
        <View style={styles.logo}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>Login & Register vendor</Text>
        <View style={styles.decorativeLine} />
      </View>

      {/* Second Part: Form Container */}
      <View style={styles.bottomSection}>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="+91 9898989989"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />

          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By Continuing , you agree to Thali app{'\n'}
              <Text style={styles.linkText}>Terms of Use</Text> and <Text style={styles.linkText}>Privacy Policy</Text>
            </Text>
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>login</Text>
          </TouchableOpacity>

          <Text style={styles.registerText}>
            Login & Register as <Text style={styles.customerText}>Customer</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  topSection: {
    flex: 0.8,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius:20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    zIndex: 1,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  logo: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  logoImage: {
    width: 190,
    height: 190,
  },
  title: {
    top:60,
    fontSize: 18,
    fontWeight: '400',
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
  },
  decorativeLine: {
    top:67,
    height: 3,
    width: 100,
    backgroundColor: '#FF5722',
    borderRadius: 2,
  },
  formContainer: {
    width: '100%',
    maxWidth: 350,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  termsContainer: {
    marginBottom: 25,
  },
  termsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  linkText: {
    color: '#FF5722',
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: '#FF5722',
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  registerText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  customerText: {
    color: '#FF5722',
    fontWeight: '600',
  },
});

export default LoginScreen;
