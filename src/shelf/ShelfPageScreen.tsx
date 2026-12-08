import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

import { shelfTheme } from "../theme/shelfTheme";
import { renderShelfPage } from "./renderShelfPage";
import { useShelfJar } from "./useShelfJar";

export function ShelfPageScreen() {
  const shelf = useShelfJar();
  const html = renderShelfPage(shelf.placedIds);

  return (
    <WebView
      source={{ html }}
      originWhitelist={["about:blank"]}
      javaScriptEnabled={false}
      domStorageEnabled={false}
      setSupportMultipleWindows={false}
      allowFileAccess={false}
      onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
      style={styles.page}
    />
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: shelfTheme.field,
  },
});
