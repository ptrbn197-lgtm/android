export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "worker"
}

export interface AttendanceRecord {
  id: string
  workerId: string
  workerName: string
  date: string
  status: "present" | "absent" | "inspection"
  notes?: string
}

export interface ProductionRecord {
  id: string
  workerId: string
  date: string
  kilograms: number
  qualityGrade: "A" | "B" | "C"
  notes?: string
}

export interface TreeData {
  id: string
  section: string
  totalTrees: number
  producingTrees: number
  averageAgeYears: number
  lastMaintenance: string
}

export interface StimulationRecord {
  id: string
  section: string
  date: string
  applicationMethod: "cup" | "injection"
  ethrelPercentage: number
  treatsCount: number
  notes?: string
}

export interface PestControlRecord {
  id: string
  section: string
  date: string
  pestType: string
  severity: "low" | "medium" | "high"
  treatmentApplied: string
  notes?: string
}

export interface Worker {
  id: string
  name: string
  cpf: string
  specialty: string
  admissionDate: string
  status: "active" | "inactive"
}
