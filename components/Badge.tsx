import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Badge = ({ status }: { status: "Preparing" | "Ready" | "Pick up" }) => {
  return (
    <View>
      {status === "Preparing" && (
        <View style={[styles.badge, styles.preparing]}>
          <Text className="text-sm">{status}</Text>
        </View>
      )}
      {status === "Ready" && (
        <View style={[styles.badge, styles.ready]}>
          <Text className="text-sm">{status}</Text>
        </View>
      )}
      {status === "Pick up" && (
        <View style={[styles.badge, styles.pickup]}>
          <Text className="text-sm">{status}</Text>
        </View>
      )}
    </View>
  );
};

export default Badge;

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  preparing: {
    backgroundColor: "#fcd34d", // Tailwind yellow-300
  },
  ready: {
    backgroundColor: "#7dd3fc", // Tailwind sky-300
  },
  pickup: {
    backgroundColor: "#86efac", // Tailwind green-300
  },
});
