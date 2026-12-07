import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { ShelfRouteList } from "../navigation/ShelfNavigator";
import { SHELF_JARS, type ShelfJarId } from "../shelf/shelfJars";
import { useShelfJar } from "../shelf/useShelfJar";
import { shelfTheme } from "../theme/shelfTheme";

type Props = NativeStackScreenProps<ShelfRouteList, "ShelfList">;

const SWATCH: Record<ShelfJarId, { width: number; height: number; radius: number }> = {
  honey: { width: 28, height: 20, radius: 6 },
  salt: { width: 14, height: 32, radius: 4 },
  grain: { width: 24, height: 26, radius: 12 },
  oil: { width: 18, height: 30, radius: 9 },
};

export function ShelfListScreen(_props: Props) {
  const insets = useSafeAreaInsets();
  const shelf = useShelfJar();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
    >
      <Text style={styles.intro}>Each jar is on the shelf or down.</Text>
      {shelf.ready
        ? SHELF_JARS.map((jar) => {
            const onShelf = shelf.placedIds.includes(jar.id);
            const swatch = SWATCH[jar.id];
            const state = onShelf ? "On the shelf" : "Down";
            return (
              <View
                key={jar.id}
                style={styles.row}
                accessibilityLabel={`${jar.name}, ${state}`}
              >
                <View
                  style={{
                    width: swatch.width,
                    height: swatch.height,
                    borderRadius: swatch.radius,
                    backgroundColor: onShelf ? jar.body : "transparent",
                    borderWidth: onShelf ? 0 : 2,
                    borderColor: shelfTheme.accent,
                  }}
                />
                <View style={styles.copy}>
                  <Text style={styles.name}>{jar.name}</Text>
                  <Text style={[styles.state, { color: onShelf ? shelfTheme.accent : shelfTheme.down }]}>
                    {state}
                  </Text>
                </View>
              </View>
            );
          })
        : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: shelfTheme.field,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 10,
  },
  intro: {
    color: shelfTheme.pale,
    fontSize: 16,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: shelfTheme.row,
    borderRadius: 12,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: shelfTheme.pale,
    fontSize: 20,
    fontWeight: "700",
  },
  state: {
    fontSize: 16,
    fontWeight: "600",
  },
});
