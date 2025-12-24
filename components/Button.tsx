import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface ButtonProps {
  type: "black" | "white";
  onPress: VoidFunction;
  children: React.ReactNode;
  className?: string;
}

const Button = ({ type, onPress, children, className }: ButtonProps) => {
  if (type === "black") {
    return (
      <TouchableOpacity
        onPress={onPress}
        className={`bg-black rounded-lg px-4 py-2 flex flex-row justify-center gap-2 ${className}`}
      >
        <Text className="text-white font-extrabold text-xl">{children}</Text>
      </TouchableOpacity>
    );
  }
  if (type === "white") {
    return (
      <TouchableOpacity
        onPress={onPress}
        className={`border border-gray-300 rounded-lg px-4 py-2 flex flex-row justify-center gap-2 ${className}`}
      >
        {children}
      </TouchableOpacity>
    );
  }
  return null;
};

export default Button;

const styles = StyleSheet.create({});
