import { Button, Text, TextInput } from "react-native";

export function AddExpenseScreen() {
  return (
    <>
      <Text>Expense Screen</Text>
      <Text>Add an expense</Text>
      <TextInput placeholder="Add expense" />
      <Button title="add"></Button>
    </>
  );
}
