import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { CustomTextInput, NIMInput } from "./input";

export default function Student() {

  const router = useRouter();

  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const [submittedName, setSubmittedName] = useState("");
  const [submittedNim, setSubmittedNim] = useState("");

  const handleSubmit = () => {
    setSubmittedName(name);
    setSubmittedNim(nim);
  };

  const handleDelete = () => {
    setSubmittedName("");
    setSubmittedNim("");
    setName("");
    setNim("");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Student Data</Text>

      <CustomTextInput
        label="Name"
        value={name}
        onChangeText={setName}
      />

      <NIMInput
        label="NIM"
        value={nim}
        onChangeText={setNim}
      />

      <Button
        title="Submit"
        onPress={handleSubmit}
      />

      <View style={styles.resultBox}>
        <Text style={styles.result}>Name: {submittedName}</Text>
        <Text style={styles.result}>NIM: {submittedNim}</Text>
      </View>

      <View style={styles.buttonSpace}>
        <Button
          title="Delete Data"
          onPress={handleDelete}
          color="red"
        />
      </View>

      <Button
        title="Back to Home"
        onPress={() => router.push("/")}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  resultBox: {
    marginTop: 20,
  },

  result: {
    fontSize: 16,
    marginTop: 5,
  },

  buttonSpace: {
    marginTop: 10,
  },

});