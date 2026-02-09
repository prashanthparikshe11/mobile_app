import React from "react";
import { View, Text, Pressable } from "react-native";
import { colors, spacing } from "../utils/theme";

type Props = {
  navigation: { navigate: (route: string) => void };
};

const TestsScreen = ({ navigation }: Props) => {
  return (
    <View style={{ flex: 1, padding: spacing.md, backgroundColor: colors.white }}>
      <Text style={{ fontSize: 20, fontWeight: "700", color: colors.black }}>
        Tests
      </Text>
      <Text style={{ marginTop: 8, color: colors.gray400 }}>
        Topic + chapter + grand tests
      </Text>
      <Pressable
        onPress={() => navigation.navigate("TestsDetail")}
        style={{
          marginTop: spacing.sm,
          backgroundColor: colors.yellow,
          paddingVertical: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ textAlign: "center", fontWeight: "700", color: colors.black }}>
          Open test detail
        </Text>
      </Pressable>
    </View>
  );
};

export default TestsScreen;
