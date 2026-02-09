import React from "react";
import { View, Text, Pressable } from "react-native";

type Props = {
  tabs: string[];
  active: string;
  onChange: (tab: any) => void;
};

const TabBar = ({ tabs, active, onChange }: Props) => {
  return (
    <View
      style={{
        flexDirection: "row",
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
        backgroundColor: "#FFFFFF",
      }}
    >
      {tabs.map((tab) => (
        <Pressable
          key={tab}
          onPress={() => onChange(tab)}
          style={{ flex: 1, padding: 12 }}
        >
          <Text
            style={{
              textAlign: "center",
              color: active === tab ? "#0E7B74" : "#6B7280",
              fontWeight: active === tab ? "700" : "500",
            }}
          >
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default TabBar;
