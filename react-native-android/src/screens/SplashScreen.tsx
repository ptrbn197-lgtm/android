"use client"

import React, { useEffect } from "react"
import { View, Image, StyleSheet, Animated } from "react-native"

interface SplashScreenProps {
  onComplete: () => void
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current
  const opacityAnim = React.useRef(new Animated.Value(0)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start()

    const timer = setTimeout(() => {
      onComplete()
    }, 3000)

    return () => clearTimeout(timer)
  }, [onComplete, scaleAnim, opacityAnim])

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.imageContainer,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      >
        <Image source={require("@/assets/logo.png")} style={styles.logo} resizeMode="contain" />
      </Animated.View>

      <View style={styles.textContainer}>
        <Image source={require("@/assets/logo.png")} style={styles.smallLogo} resizeMode="contain" />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2d5016",
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    marginBottom: 40,
  },
  logo: {
    width: 200,
    height: 200,
  },
  smallLogo: {
    width: 100,
    height: 100,
  },
  textContainer: {
    alignItems: "center",
  },
})
