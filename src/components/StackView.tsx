import React from "react";
import { View } from "react-native";

type Props = {
  routes: string[];
  render: Record<string, React.ReactNode>;
};

const StackView = ({ routes, render }: Props) => {
  const route = routes[routes.length - 1];
  return <View style={{ flex: 1 }}>{render[route]}</View>;
};

export default StackView;
