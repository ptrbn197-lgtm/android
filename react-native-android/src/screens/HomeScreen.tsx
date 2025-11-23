"use client"

import type React from "react"
import { useEffect } from "react"
import { View, ScrollView, StyleSheet, Text, TouchableOpacity, SafeAreaView } from "react-native"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import { useData } from "@/context/DataContext"
import { useAuth } from "@/context/AuthContext"
import type { NavigationProp } from "@react-navigation/native"

interface HomeScreenProps {
  navigation: NavigationProp<any>
}

interface MenuItem {
  id: string
  label: string
  description: string
  icon: string
  color: string
  route: string
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { user } = useAuth()
  const { loadData } = useData()

  useEffect(() => {
    loadData()
  }, [loadData])

  const menuItems: MenuItem[] = [
    {
      id: "1",
      label: "Presença",
      description: "Registro de presença e sangria",
      icon: "check-circle",
      color: "#2d5016",
      route: "Attendance",
    },
    {
      id: "2",
      label: "Produção",
      description: "Registro de produção em kg",
      icon: "chart-box",
      color: "#1976d2",
      route: "Production",
    },
    {
      id: "3",
      label: "Árvores",
      description: "Inventário de árvores",
      icon: "tree",
      color: "#388e3c",
      route: "Trees",
    },
    {
      id: "4",
      label: "Estimulação",
      description: "Aplicação de Ethrel",
      icon: "water-opacity",
      color: "#f57c00",
      route: "Stimulation",
    },
    {
      id: "5",
      label: "Pragas",
      description: "Controle de pragas",
      icon: "bug",
      color: "#c62828",
      route: "PestControl",
    },
    {
      id: "6",
      label: "Ranking",
      description: "Desempenho dos trabalhadores",
      icon: "trophy",
      color: "#ffa000",
      route: "Ranking",
    },
  ]

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Bem-vindo!</Text>
          <Text style={styles.userName}>{user?.name || "Usuário"}</Text>
          <Text style={styles.subtitle}>Sistema de Gestão do Seringal</Text>
        </View>

        <View style={styles.menuGrid}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem} onPress={() => navigation.navigate(item.route)}>
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <MaterialCommunityIcons name={item.icon} size={32} color="#fff" />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuDescription}>{item.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#fff",
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  userName: {
    fontSize: 18,
    color: "#2d5016",
    fontWeight: "600",
    marginTop: 4,
  },
  subtitle: {
    fontSize: 12,
    color: "#999",
    marginTop: 8,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 8,
    gap: 8,
  },
  menuItem: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 12,
    color: "#999",
  },
})
