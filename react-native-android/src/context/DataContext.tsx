"use client"

import React, { createContext, useState, useCallback } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import type {
  AttendanceRecord,
  ProductionRecord,
  TreeData,
  StimulationRecord,
  PestControlRecord,
  Worker,
} from "@/types"

interface DataContextType {
  attendance: AttendanceRecord[]
  production: ProductionRecord[]
  trees: TreeData[]
  stimulation: StimulationRecord[]
  pestControl: PestControlRecord[]
  workers: Worker[]
  addAttendance: (record: Omit<AttendanceRecord, "id">) => Promise<void>
  addProduction: (record: Omit<ProductionRecord, "id">) => Promise<void>
  addStimulation: (record: Omit<StimulationRecord, "id">) => Promise<void>
  addPestControl: (record: Omit<PestControlRecord, "id">) => Promise<void>
  loadData: () => Promise<void>
}

export const DataContext = createContext<DataContextType | undefined>(undefined)

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([])
  const [production, setProduction] = useState<ProductionRecord[]>([])
  const [trees, setTrees] = useState<TreeData[]>([])
  const [stimulation, setStimulation] = useState<StimulationRecord[]>([])
  const [pestControl, setPestControl] = useState<PestControlRecord[]>([])
  const [workers, setWorkers] = useState<Worker[]>([])

  const loadData = useCallback(async () => {
    try {
      const [att, prod, tre, stim, pest, work] = await Promise.all([
        AsyncStorage.getItem("attendance"),
        AsyncStorage.getItem("production"),
        AsyncStorage.getItem("trees"),
        AsyncStorage.getItem("stimulation"),
        AsyncStorage.getItem("pestControl"),
        AsyncStorage.getItem("workers"),
      ])

      if (att) setAttendance(JSON.parse(att))
      if (prod) setProduction(JSON.parse(prod))
      if (tre) setTrees(JSON.parse(tre))
      if (stim) setStimulation(JSON.parse(stim))
      if (pest) setPestControl(JSON.parse(pest))
      if (work) setWorkers(JSON.parse(work))
    } catch (error) {
      console.error("Failed to load data:", error)
    }
  }, [])

  const addAttendance = useCallback(
    async (record: Omit<AttendanceRecord, "id">) => {
      const newRecord: AttendanceRecord = { ...record, id: Date.now().toString() }
      const updated = [...attendance, newRecord]
      setAttendance(updated)
      await AsyncStorage.setItem("attendance", JSON.stringify(updated))
    },
    [attendance],
  )

  const addProduction = useCallback(
    async (record: Omit<ProductionRecord, "id">) => {
      const newRecord: ProductionRecord = { ...record, id: Date.now().toString() }
      const updated = [...production, newRecord]
      setProduction(updated)
      await AsyncStorage.setItem("production", JSON.stringify(updated))
    },
    [production],
  )

  const addStimulation = useCallback(
    async (record: Omit<StimulationRecord, "id">) => {
      const newRecord: StimulationRecord = { ...record, id: Date.now().toString() }
      const updated = [...stimulation, newRecord]
      setStimulation(updated)
      await AsyncStorage.setItem("stimulation", JSON.stringify(updated))
    },
    [stimulation],
  )

  const addPestControl = useCallback(
    async (record: Omit<PestControlRecord, "id">) => {
      const newRecord: PestControlRecord = { ...record, id: Date.now().toString() }
      const updated = [...pestControl, newRecord]
      setPestControl(updated)
      await AsyncStorage.setItem("pestControl", JSON.stringify(updated))
    },
    [pestControl],
  )

  return (
    <DataContext.Provider
      value={{
        attendance,
        production,
        trees,
        stimulation,
        pestControl,
        workers,
        addAttendance,
        addProduction,
        addStimulation,
        addPestControl,
        loadData,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = React.useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within DataProvider")
  }
  return context
}
