import { posts } from "@/constants/items";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import moment from "moment";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../../context/AuthContext";
import "../../global.css";

const dimension = Dimensions.get("window");

export default function HomeScreen() {
  const { logout } = useAuth();

  return (
    // <Wrapper>
    <View className="">
      <StatusBar style="dark"/>
      <View className="mt-4 flex-1">
        {/* Header */}
        <View className="flex flex-row justify-between absolute top-0 right-0 left-0 pb-4 border-b border-gray-300 bg-white px-6 pt-10 z-20">
          <Image
            source={require("../../assets/images/kivaloop.png")}
            alt=""
            style={{ width: 100, height: 30 }}
          />
          <View>
            {/* <TouchableOpacity
              onPress={() => router.replace("/(shop)/dashboard")}
              className="px-4 py-2 rounded-lg bg-black "
            >
              <Text className="text-white font-extrabold">shop</Text>
            </TouchableOpacity> */}
          </View>
          <View className="flex flex-row gap-4">
            <TouchableOpacity onPress={() => router.replace("/profile-user")}>
              <Image
                source={require("@/assets/images/saad.jpg")}
                style={{ width: 30, height: 30, borderRadius: 50 }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Image
                source={require("@/assets/images/tabler_notification.svg")}
                style={{ width: 30, height: 30 }}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* <View className=" absolute mt-12"> */}
        <ScrollView className="mt-20 pt-6 px-6 h-screen absolute " contentContainerStyle={{ paddingBottom: 150 }}>
          {posts.map((post, i) => (
            <View key={i}>
              <TouchableOpacity className="flex flex-row gap-2 items-center">
                <Image
                  source={post.user.image}
                  alt=""
                  style={{ height: 50, width: 50, borderRadius: 50 }}
                />

                <View>
                  <Text className="text-xl font-bold">{post.user.name}</Text>
                  <Text className="text-sm font-bold text-gray-400">
                    {moment(post.created_at).format("HH MM A DD MMM YYYY")}
                  </Text>
                </View>
              </TouchableOpacity>

              <View className="mt-2 mb-6">
                <View>
                  <Text>{post.description}</Text>

                  <View className="mt-2 flex items-center">
                    <Image
                      source={post.image}
                      alt=""
                      style={{ height: 350, width: 290, objectFit: "cover" }}
                    />
                  </View>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* <View className="flex flex-row justify-center mt-12">
            <Image
              source={require("@/assets/images/barista.jpg")}
              style={{ width: 230, height: 200 }}
            />
          </View> */}

      {/* <View className="mt-6">
            <Text className="text-xl font-extrabold">Daily challanges</Text>

            <View className="flex flex-row justify-between">
              <View className="flex flex-row items-center mt-2">
                <Image
                  source={require("@/assets/images/lucide_coffee.svg")}
                  style={{ width: 32, height: 32 }}
                />
                <View>
                  <Text>Make 3 cup cappacino</Text>
                </View>
              </View>
              <View className="flex flex-row items-center gap-6">
                <View className="flex flex-row gap-2 items-center">
                  <Image
                    source={require("@/assets/images/fluent-emoji_coin.svg")}
                    style={{ width: 28, height: 28 }}
                  />
                  <Text className="text-xl font-bold">4</Text>
                </View>
                <View>
                  <TouchableOpacity className="bg-black rounded-lg px-4 py-2 w-fit">
                    <Text className="text-lg font-extrabold text-white">+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View> */}

      {/* <View className="mt-6">
            <Text className="text-xl font-extrabold">Favorite These Days</Text>

            <ScrollView horizontal={true} className="mt-2">
              {favoriteCoffee.map((item, i) => (
                <View
                  key={i}
                  className="mr-4 flex items-center border border-gray-300 bg-white px-7 py-3 rounded-2xl"
                >
                  <Image
                    source={item.image}
                    style={{ height: 62, width: 62 }}
                  />
                  <Text className="font-bold mt-2 text-center">
                    {item.name.split(" ").map((word, index) => (
                      <Text key={index}>
                        {word}
                        {"\n"}
                      </Text>
                    ))}
                  </Text>
                  <Text className="text-amber-800">{item.price}</Text>
                </View>
              ))}
              <View></View>
            </ScrollView>
          </View> */}

      {/* <View className="mt-6">
          <Text className="text-xl font-extrabold">Coffee Store</Text>

          <ScrollView horizontal={true} className="mt-2">
            {coffeStores.map((item, i) => (
              <View
                key={i}
                className="mr-4 flex items-center border border-gray-300 bg-white px-7 py-3 rounded-2xl"
              >
                <Text className="font-bold mt-2 text-center">
                  {item.name.split(" ").map((word, index) => (
                    <Text key={index}>
                      {word}
                      {"\n"}
                    </Text>
                  ))}
                </Text>
                <Text className="text-amber-800">{item.location}</Text>
              </View>
            ))}
          </ScrollView>
        </View> */}

      {/* <View className="mt-6">
            <Text className="text-xl font-extrabold">Mini games</Text>

            <ScrollView horizontal={true} className="mt-2">
              {miniGames.map((item, i) => (
                <View
                  key={i}
                  className="w-[150px] mr-4 flex flex-row gap-3 justify-center items-center border border-gray-300 bg-white px-4 py-3 rounded-2xl"
                >
                  <Image
                    source={item.image}
                    style={{ height: 55, width: 55 }}
                  />
                  <Text className="font-extrabold text-center">
                    {item.name.split(" ").map((word, index) => (
                      <Text key={index}>
                        {word}
                        {"\n"}
                      </Text>
                    ))}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View> */}

      {/* <View className="mt-6 mb-36">
          <Text className="text-xl font-extrabold">Leaderboard</Text>

          <ScrollView horizontal={true} className="mt-2">
            {leaderBoard.map((item, i) => (
              <View
                key={i}
                className="w-[150px] mr-4 flex flex-row gap-3 justify-center items-center border border-gray-300 bg-white px-4 py-3 rounded-2xl"
              >
                <Text className="font-extrabold">
                  {item.id}. {item.name}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View> */}
      {/* </View> */}
      {/* // </Wrapper> */}
    </View>
  );
}

const styles = StyleSheet.create({});
