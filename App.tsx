import 'react-native-gesture-handler';
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Home from './src/screens/Home'
import Profile from './src/screens/Profile'
import Search from './src/screens/Search'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native'
import { BottomTabBarHeightContext, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName='Home'>
        <Stack.Screen 
          name='Home' 
          component={Home} 
          options={{
            title: "Home Screen",
            headerStyle:{
              backgroundColor: "red",
            },
            headerTitleStyle: {
              color: "white",
            },
          }}
        />
        <Stack.Screen 
          name='Profile' 
          component={Profile} 
        />
        <Stack.Screen 
          name='Search' 
          component={Search} 
        />
    </Stack.Navigator>
  )
}

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen 
      name="Profile" 
      component={Profile} />
      <Tab.Screen name="Search" component={Search} 
      options={
        {
          tabBarIcon: ({size, color}) => 
          (
            <Icon name="Home" size={30} color="#900" />
          )
        }
      }
      />
    </Tab.Navigator>
  );
}

const App = () => {
  return (
      <NavigationContainer>
            <MyTabs/>
      </NavigationContainer>
  )
}

export default App


const styles = StyleSheet.create({})