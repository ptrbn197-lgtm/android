"use client"

import type React from "react"
import { useState } from "react"
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  FlatList,
  Alert,
} from "react-native"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import { useData } from "@/context/DataContext"

export const ProductionScreen: React.FC = () => {
  const { production, addProduction } = useData()
  const [workerId, setWorkerId] = useState("")
  const [kilograms, setKilograms] = useState("")
  const [qualityGrade, setQualityGrade] = useState<"A" | "B" | "C">("A")
  const [notes, setNotes] = useState("")

  const handleAddRecord = async () => {
    if (!workerId.trim() || !kilograms.trim()) {
      Alert.alert("Erro", "Preencha todos os campos obrigatórios")
      return
    }

    try {
      await addProduction({
        workerId,
        date: new Date().toISOString().split("T")[0],
        kilograms: Number.parseFloat(kilograms),
        qualityGrade,
        notes,
      })

      setWorkerId("")
      setKilograms("")
      setQualityGrade("A")
      setNotes("")
      Alert.alert("Sucesso", "Produção registrada com sucesso!")
    } catch (error) {
      Alert.alert("Erro", "Falha ao registrar produção")
    }
  }

  const totalProduction = production.reduce((sum, item) => sum + item.kilograms, 0)

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total de Produção</Text>
            <Text style={styles.summaryValue}>{totalProduction.toFixed(2)} kg</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Registros</Text>
            <Text style={styles.summaryValue}>{production.length}</Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Novo Registro de Produção</Text>

          <Text style={styles.label}>ID do Trabalhador</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o ID"
            value={workerId}
            onChangeText={setWorkerId}
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Quilogramas (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="0.00"
            value={kilograms}
            onChangeText={setKilograms}
            keyboardType="decimal-pad"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Grau de Qualidade</Text>
          <View style={styles.gradeButtons}>
            {(["A", "B", "C"] as const).map((grade) => (
              <TouchableOpacity
                key={grade}
                style={[styles.gradeButton, qualityGrade === grade && styles.gradeButtonActive]}
                onPress={() => setQualityGrade(grade)}
              >
                <Text style={[styles.gradeButtonText, qualityGrade === grade && styles.gradeButtonTextActive]}>
                  {grade}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Observações</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Adicione observações (opcional)"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleAddRecord}>
            <MaterialCommunityIcons name="plus-circle" size={20} color="#fff" />
            <Text style={styles.submitButtonText}>Registrar Produção</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Histórico de Produção</Text>
          <FlatList
            scrollEnabled={false}
            data={production.slice().reverse()}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.recordCard}>
                <View style={styles.recordHeader}>
                  <Text style={styles.recordLabel}>Trabalhador: {item.workerId}</Text>
                  <Text style={styles.recordValue}>{item.kilograms.toFixed(2)} kg</Text>
                </View>
                <View style={styles.recordFooter}>
                  <Text style={styles.recordDate}>{item.date}</Text>
                  <View style={[styles.gradeBadge, { backgroundColor: getGradeColor(item.qualityGrade) }]}>
                    <Text style={styles.gradeBadgeText}>Grau {item.qualityGrade}</Text>
                  </View>
                </View>
              </View>
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>Nenhum registro ainda</Text>}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const getGradeColor = (grade: string) => {
  switch (grade) {
    case "A":
      return "#4caf50"
    case "B":
      return "#ff9800"
    case "C":
      return "#f44336"
    default:
      return "#999"
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  summaryCard: {
    flexDirection: "row",
    margin: 12,
    gap: 8,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: "#2d5016",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#fff",
    opacity: 0.8,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 8,
  },
  formSection: {
    backgroundColor: "#fff",
    margin: 12,
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    fontSize: 14,
    color: "#333",
  },
  textArea: {
    paddingTop: 10,
    textAlignVertical: "top",
  },
  gradeButtons: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  gradeButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 8,
    alignItems: "center",
  },
  gradeButtonActive: {
    backgroundColor: "#2d5016",
    borderColor: "#2d5016",
  },
  gradeButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#999",
  },
  gradeButtonTextActive: {
    color: "#fff",
  },
  submitButton: {
    backgroundColor: "#2d5016",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  listSection: {
    marginHorizontal: 12,
    marginBottom: 20,
  },
  recordCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  recordHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  recordLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  recordValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#2d5016",
  },
  recordFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  recordDate: {
    fontSize: 12,
    color: "#999",
  },
  gradeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  gradeBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    paddingVertical: 20,
  },
})
