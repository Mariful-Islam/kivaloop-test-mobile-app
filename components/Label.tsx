import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface LabelProps {
  children: React.ReactNode;
}

const Label = ({ children }: LabelProps) => {
  return (
    <View style={{marginBottom: 4}}>
      <Text className="text-gray-500 text-lg font-bold">{children}</Text>
    </View>
  );
};

export default Label;

const styles = StyleSheet.create({});
