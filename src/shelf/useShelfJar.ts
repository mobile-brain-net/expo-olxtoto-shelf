import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { createElement } from "react";

import { readShelfJars, SHELF_JAR_IDS, type ShelfJarId } from "./shelfJars";

const SHELF_STORE_KEY = "shelf.jar.places.v1";

export function placeShelfJar(placedIds: readonly ShelfJarId[]): ShelfJarId[] {
  const next = SHELF_JAR_IDS.find((id) => !placedIds.includes(id));
  if (!next) {
    return [...placedIds];
  }
  return [...placedIds, next];
}

export function takeShelfJar(placedIds: readonly ShelfJarId[]): ShelfJarId[] {
  if (placedIds.length === 0) {
    return [...placedIds];
  }
  return placedIds.slice(0, -1);
}

type ShelfJarState = {
  placedIds: ShelfJarId[];
  ready: boolean;
  placeShelfJar: () => void;
  takeShelfJar: () => void;
};

const ShelfJarContext = createContext<ShelfJarState | null>(null);

export function ShelfJarProvider({ children }: { children: ReactNode }) {
  const [placedIds, setPlacedIds] = useState<ShelfJarId[]>(["honey"]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(SHELF_STORE_KEY)
      .then((raw) => {
        if (!live) {
          return;
        }
        setPlacedIds(readShelfJars(raw));
        setReady(true);
      })
      .catch(() => {
        if (!live) {
          return;
        }
        setReady(true);
      });
    return () => {
      live = false;
    };
  }, []);

  const place = useCallback(() => {
    setPlacedIds((current) => {
      const next = placeShelfJar(current);
      void AsyncStorage.setItem(SHELF_STORE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const take = useCallback(() => {
    setPlacedIds((current) => {
      const next = takeShelfJar(current);
      void AsyncStorage.setItem(SHELF_STORE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const value: ShelfJarState = {
    placedIds,
    ready,
    placeShelfJar: place,
    takeShelfJar: take,
  };

  return createElement(ShelfJarContext.Provider, { value }, children);
}

export function useShelfJar(): ShelfJarState {
  const value = useContext(ShelfJarContext);
  if (!value) {
    throw new Error("useShelfJar must sit inside ShelfJarProvider");
  }
  return value;
}
