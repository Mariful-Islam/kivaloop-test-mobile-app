import React from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Button from "../Button";

const dimension = Dimensions.get('window')


const Overview = () => {
  const items = [
    {
      name: "Weekly Revenue",
      value: "$2315",
    },
    {
      name: "Top Product",
      value: "Latte",
    },
    {
      name: "Loyalty Redemptions",
      value: "86",
    },
  ];

  return (
    <View className="mt-8">
      <View className="flex flex-row gap-2 ">
        {items.map((item, i) => (
          <View
            key={i}
            className="rounded-lg p-4 border border-gray-300"
            style={{width: dimension.width/3.5}}
          >
            <Text className="text-wrap break-words whitespace-normal text-lg font-extrabold">
              {item.name}
            </Text>
            <Text className="text-2xl font-extrabold mt-4">{item.value}</Text>
          </View>
        ))}
      </View>

      <View className="flex flex-row gap-3 mt-4">
        <View className="rounded-lg p-4 border border-gray-300">
          <Button type="black" onPress={()=>null}>
            Create Promotion
          </Button>

          <TouchableOpacity className="border border-gray-400 rounded-lg mt-2 px-4 py-2 text-center" onPress={()=>null}>
            <Text>Edit store info</Text>
          </TouchableOpacity>
        </View>
        <View className="rounded-lg p-4 border border-gray-300 max-w-[140px] min-w-[140px] w-[110px]"></View>
      </View>
    </View>
  );
};

export default Overview;

const styles = StyleSheet.create({});
