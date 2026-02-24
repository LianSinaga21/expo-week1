import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";

import Counter from "./components/Counter";
import Profile from "./components/Profile";

export default function App() {

  // input nama
  const [nameInput, setNameInput] = useState("");
  const [name, setName] = useState("Anonymous");

  // umur
  const [age, setAge] = useState(0);
  const [finalAge, setFinalAge] = useState(0);

  // tambah umur
  const handleIncrement = () => {
    setAge(age + 1);
  };

  // kurang umur
  const handleDecrement = () => {
    if (age > 0) {
      setAge(age - 1);
    }
  };

  // kirim value
  const handlePassValue = () => {

    if (nameInput === "") {
      setName("Anonymous");
    } else {
      setName(nameInput);
    }

    setFinalAge(age);
  };

  return (
    <View style={{ marginTop: 80, alignItems: "center" }}>
      
      <Text style={{ fontSize: 22 }}>Input Profile</Text>

      <TextInput
        placeholder="Masukkan Nama"
        value={nameInput}
        onChangeText={setNameInput}
        style={{
          borderWidth: 1,
          width: 220,
          padding: 8,
          marginTop: 10,
        }}
      />

      <Counter
        value={age}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handlePassValue={handlePassValue}
      />

      <Profile name={name} age={finalAge} />

    </View>
  );
}