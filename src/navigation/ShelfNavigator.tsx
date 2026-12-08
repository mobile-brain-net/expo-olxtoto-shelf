import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ShelfHomeScreen } from "../screens/ShelfHomeScreen";
import { ShelfListScreen } from "../screens/ShelfListScreen";
import { ShelfPageScreen } from "../shelf/ShelfPageScreen";
import { shelfTheme } from "../theme/shelfTheme";

export type ShelfRouteList = {
  ShelfHome: undefined;
  ShelfList: undefined;
  ShelfPage: undefined;
};

const Stack = createNativeStackNavigator<ShelfRouteList>();

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: shelfTheme.field,
    card: shelfTheme.field,
    primary: shelfTheme.accent,
    text: shelfTheme.accent,
    border: shelfTheme.field,
    notification: shelfTheme.accent,
  },
};

export function ShelfNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="ShelfHome"
        screenOptions={{
          contentStyle: { backgroundColor: shelfTheme.field },
          headerStyle: { backgroundColor: shelfTheme.field },
          headerTintColor: shelfTheme.accent,
          headerTitleStyle: { color: shelfTheme.accent, fontWeight: "700" },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="ShelfHome" component={ShelfHomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ShelfList" component={ShelfListScreen} options={{ title: "Jars" }} />
        <Stack.Screen name="ShelfPage" component={ShelfPageScreen} options={{ title: "The shelf" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
