import React from "react";
import { View, Text, Pressable } from "react-native";
import BannerCarousel from "../components/BannerCarousel";
import { colors, spacing } from "../utils/theme";

type Props = {
  navigation: { navigate: (route: string) => void };
};

const HomeScreen = ({ navigation }: Props) => {
  const banners = [
    {
      id: "1",
      title: "Live Classes Today",
      subtitle: "Join the next class",
      imageUrl: "https://picsum.photos/seed/mitra1/600/400",
      navigateTo: "Classes",
    },
    {
      id: "2",
      title: "Test of the Day",
      subtitle: "Quick 15-min test",
      imageUrl: "https://picsum.photos/seed/mitra2/600/400",
      navigateTo: "Tests",
    },
    {
      id: "3",
      title: "New Crash Course",
      subtitle: "Limited seats",
      imageUrl: "https://picsum.photos/seed/mitra3/600/400",
      navigateTo: "Store",
    },
  ];

  return (
    <View style={{ flex: 1, padding: spacing.md, backgroundColor: colors.white }}>
      <Text style={{ fontSize: 22, fontWeight: "800", color: colors.black }}>
        MITRA
      </Text>
      <Text style={{ marginTop: 4, color: colors.gray400 }}>
        Your daily learning cockpit
      </Text>

      <BannerCarousel items={banners} onPress={(route) => navigation.navigate(route)} />

      <View
        style={{
          marginTop: spacing.lg,
          padding: spacing.md,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.gray100,
        }}
      >
        <Text style={{ fontWeight: "700", color: colors.black }}>Today’s Plan</Text>
        <Text style={{ marginTop: 6, color: colors.gray400 }}>
          Watch 1 lesson · Attempt 10 MCQs · Join live
        </Text>
        <Pressable
          onPress={() => navigation.navigate("HomeDetail")}
          style={{
            marginTop: spacing.sm,
            backgroundColor: colors.black,
            paddingVertical: 10,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: colors.white, textAlign: "center", fontWeight: "700" }}>
            Start Now
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default HomeScreen;
