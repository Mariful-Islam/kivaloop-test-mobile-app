import "@/global.css";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header = () => {
  return (
    <View className="mt-3">
      <View className="">
        <View className="bg-[#7C4F2C] p-4 rounded-lg flex flex-row justify-between">
          <View>
            <Image
              source={require("@/assets/images/kivaloop-white.svg")}
              style={{ width: 120, height: 35 }}
            />
            <Text className="text-white text-md font-bold mt-6">
              Shop Partner Dashboard
            </Text>
          </View>

          <View className="bg-white rounded-lg p-2">
            <Text className="text-gray-600 font-extrabold">
              Today&apos;s Summery
            </Text>
            <View className="flex flex-row justify-between items-center gap-0 mt-1">
              <View className="flex gap-1">
                <Text>Order</Text>
                <Text>Revenue</Text>
                <Text>New Customer</Text>
              </View>
              <View className="flex gap-1 items-end">
                <Text className="text-end">47</Text>
                <Text>347.50</Text>
                <Text>12</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({});
