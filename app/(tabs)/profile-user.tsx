import Wrapper from "@/components/Wrapper";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Image } from "expo-image";
import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const dimension = Dimensions.get("window");

const ProfileUser = () => {
  return (
    <Wrapper style={{ backgroundColor: "#271407" } as any}>
      <View>
        <TouchableOpacity>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>

        <View className="flex items-center mt-6">
          <Image
            source={require("@/assets/images/saad.jpg")}
            style={{ height: 100, width: 100, borderRadius: 50 }}
          />

          <Text className="text-white text-2xl mt-4">Mariful Islam</Text>
          <Text className="text-gray-400 text-xl">@brew_mariful</Text>
        </View>

        <View className="flex flex-row justify-between mt-10">
          <View>
            <View
              className="h-20 w-20 bg-[#50392a] flex items-center justify-center"
              style={{ borderRadius: 50 }}
            >
              <AntDesign name="star" size={35} color="#d19c79" />
            </View>
            <Text className="font-bold text-xl text-white w-24 mt-3">
              Cold Brew Allelonado
            </Text>
          </View>
          <View>
            <View
              className="h-20 w-20 bg-[#50392a] flex items-center justify-center"
              style={{ borderRadius: 50 }}
            >
              <AntDesign name="star" size={35} color="#d19c79" />
            </View>

            <Text className="font-bold text-xl text-white w-24 mt-3">
              Cold Brew Allelonado
            </Text>
          </View>
          <View>
            <View
              className="h-20 w-20 bg-[#50392a] flex items-center justify-center"
              style={{ borderRadius: 50 }}
            >
              <AntDesign name="downcircle" size={35} color="#d19c79" />
            </View>

            <Text className="font-bold text-xl text-white w-24 mt-3">
              Cold Brew Allelonado
            </Text>
          </View>
          <View>
            <View
              className="h-20 w-20 bg-[#50392a] flex items-center justify-center"
              style={{ borderRadius: 50 }}
            >
              <AntDesign name="star" size={35} color="#d19c79" />
            </View>

            <Text className="font-bold text-xl text-white w-24 mt-3">
              Cold Brew Allelonado
            </Text>
          </View>
        </View>

        {/* Favorite Drink */}

        <View className="mt-10">
          <Text className="text-3xl text-white font-bold ">Favorite Drink</Text>

          <View className="mt-4 flex flex-row items-center gap-4">
            <View className="bg-[#3d3128] p-4 rounded-xl w-fit">
              <Image
                source={require("@/assets/images/ceramel.png")}
                style={{ height: 60, width: 60, borderRadius: 20 }}
              />
            </View>
            <Text className="text-white text-2xl font-bold">Ceramel Cappa</Text>
          </View>
        </View>

        {/* Recent Posts */}

        <View className="mt-10">
          <Text className="text-3xl text-white font-bold ">Recent Posts</Text>

          <TouchableOpacity className="mt-4 flex flex-row  gap-4 bg-[#3d3128] p-4 rounded-xl">
            <View className=" w-fit">
              <Image
                source={require("@/assets/images/ceramel.png")}
                style={{ height: 80, width: 80, borderRadius: 20 }}
              />
            </View>
            <Text
              className="text-white text-2xl font-bold box-border w-3/5"
              ellipsizeMode="tail"
            >
              Discover a hidden gem in BRooklyn boot not info here{" "}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Wrapper>
  );
};

export default ProfileUser;

const styles = StyleSheet.create({});

{
  /* <View className="mt-6">
        <View className="w-full border border-gray-200 rounded-lg p-4">
          <View className="flex flex-row items-center gap-6">
            <Image
              source={require("@/assets/images/saad.jpg")}
              style={{ height: 80, width: 80, borderRadius: 50 }}
              className="rounded-full"
            />

            <View>
              <Text className="text-xl font-bold">Mariful Islam Saad</Text>
              <Text className="font-medium text-lg">Expresso Expert</Text>
            </View>
          </View>

          <View className="mt-6 flex flex-row justify-between">
            <View className="flex gap-2">
              <View className="flex flex-row justify-between">
                <Text className="text-xl font-bold">Level 12</Text>
                <Text>7 day streak</Text>
              </View>
              <View className="flex flex-row">
                <View className="h-6 bg-black rounded-l-full w-32">

                </View>
                <View className="h-6 bg-gray-300 rounded-r-full w-20">
                    
                </View>
              </View>
            </View>

            <View className="flex justify-center items-center gap-2">
              <Image
                source={require("@/assets/images/americano.png")}
                style={{ height: 70, width: 70, borderRadius: 10 }}
              />
              <Text>Favourite Drink</Text>
            </View>
          </View>


          <View className="mt-6">
            <Button onPress={()=>null} type="white" className="bg-gray-200">
                <Text>Edit profile</Text>
            </Button>
          </View>
        </View>

        <View className="flex flex-row gap-4 flex-wrap mt-6">
            {userProfileCards.map((item, i)=> (
                <View key={i} className="border border-gray-300 p-4 flex justify-center items-center gap-6 rounded-lg" style={{width: dimension.width/2 - 25}}>
                    <Text className="text-3xl font-bold text-center">{item.name}</Text>
                    <Text className="text-xl font-bold text-center">{item.number}</Text>
                </View>
            ))}
           
        </View>

 


        <View className="mt-6 mb-48">
            <Button onPress={()=>null} type="black" className="">Favourite Recipes</Button>
            <Button onPress={()=>null} type="black" className="mt-4">Rewards</Button>

        </View>
      </View> */
}
