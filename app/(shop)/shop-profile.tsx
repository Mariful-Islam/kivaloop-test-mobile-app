import Button from "@/components/Button";
import SwitchBtn from "@/components/SwitchBtn";
import Wrapper from "@/components/Wrapper";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const ShopProfile = () => {
  const [open, setOpen] = useState<any>("12 hours");
  const [on, setOn] = useState<boolean>(false);

  const openHours = ["open", "close", "12 hours", "24 hours"];

  return (
    <Wrapper>
      <View>
        <View className="">
          <TouchableOpacity
            className="flex flex-row gap-2 items-center"
            onPress={() => router.replace("/(shop)/dashboard")}
          >
            <MaterialCommunityIcons
              name="keyboard-backspace"
              size={24}
              color="black"
            />
            <Text className="text-2xl font-bold">Setting</Text>
          </TouchableOpacity>

          <View className="mt-6 flex flex-col items-center justify-center">
            <Image
              source={require("@/assets/images/saad.jpg")}
              style={{ height: 100, width: 100, borderRadius: 50 }}
            />

            <View className="mt-6 flex items-center">
              <Text className="text-gray-700 text-2xl font-bold">
                Saad Islam
              </Text>
              <Text className="text-gray-400 text-lg font-bold">
                saad@gmail.com
              </Text>
            </View>
          </View>

          <View className="mt-6">
            <Text className="text-2xl font-bold">Setting Store Hours</Text>

            <View className="mt-2 flex flex-row gap-2">
              {openHours.map((item, i) => (
                <Button
                  key={i}
                  type="white"
                  onPress={() => setOpen(item)}
                  className={`${open === item && "bg-black"}`}
                >
                  <Text
                    className={`font-bold ${open === item && "text-white"}`}
                  >
                    {item}
                  </Text>
                </Button>
              ))}
            </View>
          </View>

          <View className="mt-6">
            <View className="flex flex-row justify-between mt-2">
              <Text className="text-lg font-bold">Ordering</Text>

              <SwitchBtn on={on} onPress={() => setOn(!on)} />
            </View>

            <View className="flex flex-row justify-between mt-2">
              <Text className="text-lg font-bold">Pick Up</Text>
              <SwitchBtn on={on} onPress={() => setOn(!on)} />
            </View>
            <View className="flex flex-row justify-between mt-2">
              <Text className="text-lg font-bold">Preparing</Text>
              <SwitchBtn on={on} onPress={() => setOn(!on)} />
            </View>
            <View className="flex flex-row justify-between mt-2">
              <Text className="text-lg font-bold">Reviews</Text>
              <SwitchBtn on={on} onPress={() => setOn(!on)} />
            </View>
          </View>
        </View>
      </View>
    </Wrapper>
  );
};

export default ShopProfile;

const styles = StyleSheet.create({});
