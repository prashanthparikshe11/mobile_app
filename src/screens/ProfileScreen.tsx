import React from "react";
import { View, Text, Pressable } from "react-native";
import { colors, spacing } from "../utils/theme";

type Props = {
  navigation: { navigate: (route: string) => void };
};

const ProfileScreen = ({ navigation }: Props) => {
  return (
    <View style={{ flex: 1, padding: spacing.md, backgroundColor: colors.white }}>
      <Text style={{ fontSize: 20, fontWeight: "700", color: colors.black }}>
        Profile
      </Text>
      <Text style={{ marginTop: 8, color: colors.gray400 }}>
        Settings + downloads + support
      </Text>
      <Pressable
        onPress={() => navigation.navigate("ProfileDetail")}
        style={{
          marginTop: spacing.sm,
          backgroundColor: colors.yellow,
          paddingVertical: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ textAlign: "center", fontWeight: "700", color: colors.black }}>
          Open profile detail
        </Text>
      </Pressable>
    </View>
  );
};

export default ProfileScreen;
