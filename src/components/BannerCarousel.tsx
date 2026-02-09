import React from "react";
import { View, Text, ScrollView, Pressable, Image } from "react-native";
import { colors, spacing } from "../utils/theme";

type BannerItem = {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  navigateTo: string;
};

type Props = {
  items: BannerItem[];
  onPress: (route: string) => void;
};

const BannerCarousel = ({ items, onPress }: Props) => {
  return (
    <View style={{ marginTop: spacing.md }}>
      <Text style={{ fontSize: 16, fontWeight: "700", color: colors.black }}>
        Highlights
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: spacing.sm }}
      >
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => onPress(item.navigateTo)}
            style={{
              width: 260,
              marginRight: spacing.md,
              backgroundColor: colors.white,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: colors.gray100,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: item.imageUrl }}
              style={{ width: "100%", height: 120, backgroundColor: colors.gray100 }}
            />
            <View style={{ padding: spacing.sm }}>
              <Text style={{ fontSize: 14, fontWeight: "700", color: colors.black }}>
                {item.title}
              </Text>
              <Text style={{ marginTop: 4, color: colors.gray400 }}>
                {item.subtitle}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
      <Text style={{ marginTop: 6, color: colors.gray400, fontSize: 12 }}>
        TODO: Replace banner images with MITRA assets.
      </Text>
    </View>
  );
};

export default BannerCarousel;
