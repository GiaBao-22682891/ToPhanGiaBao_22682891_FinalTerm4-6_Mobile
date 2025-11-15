import { SQLiteProvider } from "expo-sqlite";
import "../global.css";
import { Redirect, Slot, Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Text } from "react-native";
import { initTable } from "@/db/db";

export default function Layout() {
  return (
    <SQLiteProvider databaseName="app.db" onInit={(db) => initTable(db)}>
      <SafeAreaProvider>
        <SafeAreaView className="flex flex-1">
          <Text className="text-xl font-bold text-center">
            Habit Tracker App
          </Text>
          <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="home/index" options={{ headerTitle: "Home" }} />
            <Stack.Screen name="form/index" options={{ headerTitle: "Form" }} />
            {/* <Stack.Screen name="trash/index" options={{ headerTitle: "Trash" }} /> */}
          </Stack>
        </SafeAreaView>
      </SafeAreaProvider>
    </SQLiteProvider>
  );
}
