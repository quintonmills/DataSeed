import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { LatestExpensesScreen } from "../screens/LatestExpenses";
import { AllExpensesScreen } from "../screens/AllExpenses";

const Tab = createBottomTabNavigator();

export function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Latest"
        component={LatestExpensesScreen}
        options={{
          title: "Latest Expenses",
        }}
      />
      <Tab.Screen
        name="All"
        component={AllExpensesScreen}
        options={{
          title: "All Expenses",
        }}
      />
    </Tab.Navigator>
  );
}
