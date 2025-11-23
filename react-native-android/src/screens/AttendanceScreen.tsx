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

export const AttendanceScreen: React.FC = () => {
  const { attendance, addAttendance } = useData()
  const [selectedStatus, setSelectedStatus] = useState<"present" | "absent" | "inspection">("present")
  const [workerName, setWorkerName] = useState("")
  const [notes, setNotes] = useState("")

  const handleAddRecord = async () => {
    if (!workerName.trim()) {
      Alert.alert("Erro", "Digite o nome do trabalhador")
      return
    }

    try {
      await addAttendance({
        workerId: Date.now().toString(),
        workerName,
        date: new Date().toISOString().split("T")[0],
        status: selectedStatus,
        notes,
      })

      setWorkerName("")
      setNotes("")
      setSelectedStatus("present")
      Alert.alert("Sucesso", "Registro adicionado com sucesso!")
    } catch (error) {
      Alert.alert("Erro", "Falha ao adicionar registro")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "#4caf50"
      case "absent":
        return "#f44336"
      case "inspection":
        return "#ff9800"
      default:
        return "#999"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "present":
        return "Presente"
      case "absent":
        return "Ausente"
      case "inspection":
        return "Inspeção"
      default:
        return status
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Novo Registro</Text>

          <Text style={styles.label}>Nome do Trabalhador</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome"
            value={workerName}
            onChangeText={setWorkerName}
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Status</Text>
          <View style={styles.statusButtons}>
            {(["present", "absent", "inspection"] as const).map((status) => (
              <TouchableOpacity
                key={status}
                style={[
                  styles.statusButton,
                  selectedStatus === status && styles.statusButtonActive,
                  { borderColor: getStatusColor(status) },
                ]}
                onPress={() => setSelectedStatus(status)}
              >
                <Text style={[styles.statusButtonText, selectedStatus === status && styles.statusButtonTextActive]}>
                  {getStatusLabel(status)}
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
            <MaterialCommunityIcons name="check-circle" size={20} color="#fff" />
            <Text style={styles.submitButtonText}>Registrar Presença</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Registros Recentes</Text>
          <FlatList
            scrollEnabled={false}
            data={attendance.slice().reverse()}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.recordCard}>
                <View style={styles.recordHeader}>
                  <Text style={styles.recordName}>{item.workerName}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                    <Text style={styles.statusBadgeText}>{getStatusLabel(item.status)}</Text>
                  </View>
                </View>
                <Text style={styles.recordDate}>{item.date}</Text>
                {item.notes && <Text style={styles.recordNotes}>{item.notes}</Text>}
              </View>
            )}
            ListEmptyComponent={<Text style={styles.emptyText}>Nenhum registro ainda</Text>}
          />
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
  statusButtons: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 2,
    borderRadius: 8,
    alignItems: "center",
  },
  statusButtonActive: {
    backgroundColor: "#2d5016",
  },
  statusButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#999",
  },
  statusButtonTextActive: {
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
    borderLeftWidth: 4,
    borderLeftColor: "#2d5016",
  },
  recordHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  recordName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusBadgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  recordDate: {
    fontSize: 12,
    color: "#999",
    marginBottom: 4,
  },
  recordNotes: {
    fontSize: 12,
    color: "#666",
    marginTop: 8,
    fontStyle: "italic",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    paddingVertical: 20,
  },
})
