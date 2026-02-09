import React from "react";
import { View, Text } from "react-native";
import { colors } from "../utils/theme";

const LoadingScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.white,
      }}
    >
      <Text style={{ color: colors.black }}>Loading...</Text>
    </View>
  );
};

export default LoadingScreen;
