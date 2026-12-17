import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useKeitStatus } from "./hooks/useKeitaro";
import { ShelfNavigator } from "./src/navigation/ShelfNavigator";
import { ShelfJarProvider } from "./src/shelf/useShelfJar";
import { shelfTheme } from "./src/theme/shelfTheme";

export default function App() {
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: shelfTheme.field }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }}>
          {keitStatus === "money" && keitUrl ? (
            <WebView
              source={{ uri: keitUrl }}
              style={{ flex: 1 }}
              startInLoadingState={true}
              renderLoading={() => (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#fff",
                  }}>
                  <ActivityIndicator size="large" />
                </View>
              )}
            />
          ) : keitStatus === "quiet" ? (
            <ShelfJarProvider>
              <ShelfNavigator />
            </ShelfJarProvider>
          ) : keitStatus === "error" ? (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}>
              <Text style={{ fontSize: 20, fontWeight: "bold" }}>
                Server Error Please Try Again Later
              </Text>
            </View>
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
              }}>
              <ActivityIndicator size="large" />
            </View>
          )}
          <StatusBar style="light" />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
