import { Canvas, Path } from "@shopify/react-native-skia";
import { useMemo } from "react";
import { View } from "react-native";

import { shelfTheme } from "../theme/shelfTheme";
import { buildShelfScene } from "./shelfPaths";
import type { ShelfJarId } from "./shelfJars";

const BOARD_HEIGHT = 340;

type ShelfBoardProps = {
  placedIds: readonly ShelfJarId[];
  width: number;
};

export function ShelfBoard({ placedIds, width }: ShelfBoardProps) {
  const scene = useMemo(() => buildShelfScene(placedIds, width), [placedIds, width]);

  return (
    <View>
      <Canvas style={{ width, height: BOARD_HEIGHT }}>
        <Path path={scene.frame} color={shelfTheme.accent} />
        {scene.jars.map((jar) =>
          jar.onShelf ? (
            <Path key={`${jar.id}-body`} path={jar.body} color={jar.bodyColor} />
          ) : (
            <Path
              key={`${jar.id}-body`}
              path={jar.body}
              color={shelfTheme.accent}
              style="stroke"
              strokeWidth={2}
              opacity={0.5}
            />
          ),
        )}
        {scene.jars.map((jar) =>
          jar.onShelf ? (
            <Path key={`${jar.id}-lid`} path={jar.lid} color={jar.lidColor} />
          ) : (
            <Path
              key={`${jar.id}-lid`}
              path={jar.lid}
              color={shelfTheme.accent}
              style="stroke"
              strokeWidth={2}
              opacity={0.5}
            />
          ),
        )}
        {scene.jars.map((jar) => {
          if (!jar.detail) {
            return null;
          }
          if (jar.onShelf) {
            return <Path key={`${jar.id}-detail`} path={jar.detail} color={jar.detailColor} />;
          }
          if (!jar.strokeDetail) {
            return null;
          }
          return (
            <Path
              key={`${jar.id}-detail`}
              path={jar.detail}
              color={shelfTheme.accent}
              style="stroke"
              strokeWidth={2}
              opacity={0.5}
            />
          );
        })}
      </Canvas>
    </View>
  );
}
