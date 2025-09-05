import { createStackNavigator } from "@react-navigation/stack";
import { Button } from "react-native";
import { TabNavigator } from "./TabNavigator";
import { AddExpenseScreen } from "../screens/AddExpense";

const Stack = createStackNavigator();

export function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={({ navigation }) => ({
          title: "DataSeed",
          headerRight: () => (
            <Button
              onPress={() => navigation.navigate("AddExpenseScreen")}
              title="add"
            />
          ),
        })}
      />
      <Stack.Screen
        name="AddExpenseScreen"
        component={AddExpenseScreen}
        options={() => ({
          title: "DataSeed",
        })}
      ></Stack.Screen>
    </Stack.Navigator>
  );
}
