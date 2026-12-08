import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { ShelfRouteList } from "../navigation/ShelfNavigator";
import { ShelfBoard } from "../shelf/ShelfBoard";
import { ShelfMark } from "../shelf/ShelfMark";
import { SHELF_JARS, shelfCountLine } from "../shelf/shelfJars";
import { useShelfJar } from "../shelf/useShelfJar";
import { shelfTheme } from "../theme/shelfTheme";

type Props = NativeStackScreenProps<ShelfRouteList, "ShelfHome">;

export function ShelfHomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const shelf = useShelfJar();
  const [width, setWidth] = useState(0);
  const full = shelf.placedIds.length >= SHELF_JARS.length;
  const empty = shelf.placedIds.length === 0;
  const openList = () => navigation.navigate("ShelfList");

  return (
    <View style={[styles.screen, { paddingTop: Math.max(insets.top, 16), paddingBottom: insets.bottom + 20 }]}>
      <View style={styles.header}>
        <Pressable
          onPress={openList}
          accessibilityRole="button"
          accessibilityLabel="Open jars"
          style={styles.brand}
        >
          <ShelfMark />
          <Text style={styles.headerName}>OLXtoto shelf</Text>
        </Pressable>
        <Pressable
          onPress={openList}
          accessibilityRole="button"
          accessibilityLabel="Open jars"
          style={styles.chip}
        >
          <Text style={styles.chipText}>Jars</Text>
        </Pressable>
      </View>

      {shelf.ready ? (
        <View style={styles.main}>
          <Text accessibilityLiveRegion="polite" style={styles.count}>
            {shelfCountLine(shelf.placedIds.length)}
          </Text>
          <View
            style={styles.board}
            onLayout={(event) => {
              const next = event.nativeEvent.layout.width;
              if (next !== width) {
                setWidth(next);
              }
            }}
          >
            {width > 0 ? <ShelfBoard width={width} placedIds={shelf.placedIds} /> : null}
            <View style={styles.names}>
              {SHELF_JARS.map((jar) => {
                const onShelf = shelf.placedIds.includes(jar.id);
                return (
                  <Text
                    key={jar.id}
                    style={[styles.name, { color: onShelf ? shelfTheme.accent : shelfTheme.down }]}
                  >
                    {jar.name}
                  </Text>
                );
              })}
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.main} />
      )}

      <View style={styles.actions}>
        <Pressable
          onPress={shelf.placeShelfJar}
          disabled={!shelf.ready || full}
          accessibilityRole="button"
          accessibilityState={{ disabled: !shelf.ready || full }}
          accessibilityLabel="Place a jar"
          style={({ pressed }) => [
            styles.button,
            pressed && styles.pressed,
            (!shelf.ready || full) && styles.disabled,
          ]}
        >
          <Text style={styles.buttonText}>Place a jar</Text>
        </Pressable>
        <Pressable
          onPress={shelf.takeShelfJar}
          disabled={!shelf.ready || empty}
          accessibilityRole="button"
          accessibilityState={{ disabled: !shelf.ready || empty }}
          accessibilityLabel="Take the last down"
          style={({ pressed }) => [
            styles.button,
            styles.buttonPale,
            pressed && styles.pressed,
            (!shelf.ready || empty) && styles.disabled,
          ]}
        >
          <Text style={styles.buttonText}>Take the last down</Text>
        </Pressable>
        <Pressable
          onPress={() => navigation.navigate("ShelfPage")}
          accessibilityRole="button"
          accessibilityLabel="Open the shelf"
          style={({ pressed }) => [styles.pageButton, pressed && styles.pressed]}
        >
          <Text style={styles.pageText}>Open the shelf</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: shelfTheme.field,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 6,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerName: {
    color: shelfTheme.accent,
    fontSize: 16,
    fontWeight: "600",
  },
  chip: {
    backgroundColor: shelfTheme.accent,
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: {
    color: shelfTheme.ink,
    fontSize: 15,
    fontWeight: "700",
  },
  main: {
    flex: 1,
  },
  count: {
    color: shelfTheme.accent,
    fontSize: 28,
    fontWeight: "700",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 4,
  },
  board: {
    flex: 1,
    justifyContent: "center",
  },
  names: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 4,
  },
  name: {
    flex: 1,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
  },
  actions: {
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  button: {
    backgroundColor: shelfTheme.accent,
    minHeight: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  buttonPale: {
    backgroundColor: shelfTheme.pale,
  },
  buttonText: {
    color: shelfTheme.ink,
    fontSize: 18,
    fontWeight: "700",
  },
  pageButton: {
    backgroundColor: shelfTheme.row,
    minHeight: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: shelfTheme.accent,
  },
  pageText: {
    color: shelfTheme.accent,
    fontSize: 18,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.35,
  },
});
