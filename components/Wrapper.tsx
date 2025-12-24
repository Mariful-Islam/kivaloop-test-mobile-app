import { StatusBar } from "expo-status-bar";
import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";

const Wrapper = ({
  className,
  children,
  style
}: {
  className?: string;
  style?: string;
  children: React.ReactNode;
}) => {
  return (
    <SafeAreaView>
      <ScrollView className={`px-5 pt-10 bg-white h-screen ${className}`} style={style as any}>
        <StatusBar style="light" />
        {children}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Wrapper;

const styles = StyleSheet.create({});
