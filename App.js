import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./home";
import UserList from "./userList";
import Profile from "./profile";
import Email from "./email";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen name="Home" component={Home} />

        <Stack.Screen
          name="UserList"
          component={UserList}
          options={{ title: "User List" }}
        />

        <Stack.Screen name="Profile" component={Profile} />

        <Stack.Screen name="Email" component={Email} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}