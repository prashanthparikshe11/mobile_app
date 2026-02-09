import React from "react";
import { View, Text, Pressable } from "react-native";
import { colors, spacing } from "../utils/theme";

type Props = { navigation: { goBack: () => void } };

const StoreDetailScreen = ({ navigation }: Props) => {
  return (
    <View style={{ flex: 1, padding: spacing.md, backgroundColor: colors.white }}>
      <Text style={{ fontSize: 20, fontWeight: "700", color: colors.black }}>
        Product Detail
      </Text>
      <Text style={{ marginTop: 8, color: colors.gray400 }}>
        TODO: checkout flow
      </Text>
      <Pressable
        onPress={() => navigation.goBack()}
        style={{
          marginTop: spacing.sm,
          backgroundColor: colors.black,
          paddingVertical: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: colors.white, textAlign: "center", fontWeight: "700" }}>
          Back
        </Text>
      </Pressable>
    </View>
  );
};

export default StoreDetailScreen;
