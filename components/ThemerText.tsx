import { GlobalStyles } from "@/styles/global-styles";
import React from "react";
import { Text, type TextProps, View } from "react-native";

interface Props extends TextProps {
  variant?: "h1" | "h2";
}

const ThemerText = ({ children, variant = "h1" }: Props) => {
  return (
    <View>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        style={[
          { color: "white", fontFamily: "Space-Mono" },
          variant === "h1" ? GlobalStyles.mainResult : GlobalStyles.subResult,
        ]}
      >
        {children}
      </Text>
    </View>
  );
};

export default ThemerText;
