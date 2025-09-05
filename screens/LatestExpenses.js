import { Text, TextInput, Button } from "react-native";
import { ListItem } from "react-native-elements";
import { useState } from "react";
import { FlatList } from "react-native";

export function LatestExpensesScreen() {
  const [expense, setExpense] = useState([]);
  const [text, setText] = useState("");

  function onPressHandler() {
    setExpense([...expense, { text }]);
    setText("");
  }
  return (
    <>
      <Text>Expense Screen</Text>
      <Text>Add an expense</Text>
      <TextInput
        onChangeText={setText}
        // value={text}
        placeholder="Add expense"
      />
      <Button onPress={onPressHandler} title="add"></Button>

      <FlatList
        data={expense}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ListItem>
            <Text>{item.text}</Text>
          </ListItem>
        )}
      ></FlatList>
    </>
  );
}
