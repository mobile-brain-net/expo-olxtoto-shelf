import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ShelfNavigator } from "./src/navigation/ShelfNavigator";
import { ShelfJarProvider } from "./src/shelf/useShelfJar";
import { shelfTheme } from "./src/theme/shelfTheme";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: shelfTheme.field }}>
      <SafeAreaProvider>
        <ShelfJarProvider>
          <StatusBar style="light" />
          <ShelfNavigator />
        </ShelfJarProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
