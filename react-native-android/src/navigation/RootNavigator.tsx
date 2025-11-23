"use client"

import React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createStackNavigator } from "@react-navigation/stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import { useAuth } from "@/context/AuthContext"
import { SplashScreen } from "@/screens/SplashScreen"
import { LoginScreen } from "@/screens/LoginScreen"
import { HomeScreen } from "@/screens/HomeScreen"
import { AttendanceScreen } from "@/screens/AttendanceScreen"
import { ProductionScreen } from "@/screens/ProductionScreen"

const Stack = createStackNavigator()
const Tab = createBottomTabNavigator()

const screenOptions = {
  headerShown: true,
  headerStyle: {
    backgroundColor: "#2d5016",
  },
  headerTintColor: "#fff",
  headerTitleStyle: {
    fontWeight: "600",
    fontSize: 16,
  },
}

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: "#2d5016",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "600",
        },
        tabBarActiveTintColor: "#2d5016",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: "#f0f0f0",
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Seringal Fazenda Paraíso",
          tabBarLabel: "Início",
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{
          title: "Presença",
          tabBarLabel: "Presença",
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="check-circle" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Production"
        component={ProductionScreen}
        options={{
          title: "Produção",
          tabBarLabel: "Produção",
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="chart-box" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  )
}

export const RootNavigator: React.FC = () => {
  const { isSignedIn, isLoading } = useAuth()
  const [splashVisible, setSplashVisible] = React.useState(true)

  if (splashVisible) {
    return <SplashScreen onComplete={() => setSplashVisible(false)} />
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={screenOptions}>
        {isLoading ? (
          <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        ) : isSignedIn ? (
          <Stack.Screen name="Main" component={HomeTabs} options={{ headerShown: false }} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}
