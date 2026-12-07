import { View } from "react-native";

import { shelfTheme } from "../theme/shelfTheme";

/** Small header ring. The shelf below owns the screen. */
export function ShelfMark() {
  return (
    <View
      style={{
        width: 34,
        height: 34,
        borderRadius: 4,
        borderWidth: 3,
        borderColor: shelfTheme.accent,
        alignItems: "center",
        justifyContent: "flex-end",
        paddingBottom: 6,
      }}
    >
      <View
        style={{
          width: 18,
          height: 3,
          borderRadius: 1,
          backgroundColor: shelfTheme.accent,
        }}
      />
    </View>
  );
}
