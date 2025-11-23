import { GestureHandlerRootView } from "react-native-gesture-handler"
import { AuthProvider } from "@/context/AuthContext"
import { DataProvider } from "@/context/DataContext"
import { RootNavigator } from "@/navigation/RootNavigator"

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <DataProvider>
          <RootNavigator />
        </DataProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  )
}
