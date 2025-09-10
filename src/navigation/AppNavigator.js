import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import TiffinScreen from '../screens/TiffinScreen';

const AppNavigator = () => {
    const Stack = createStackNavigator();
    
  return (
    <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Tiffin" component={TiffinScreen} />
        </Stack.Navigator>
      </NavigationContainer>
  )
}

export default AppNavigator