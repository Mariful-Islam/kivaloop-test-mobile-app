import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";

const dimension = Dimensions.get("window");

export default function Login() {
  const { login } = useAuth();

  return (
    <SafeAreaView>
      <StatusBar style="dark"/>
        <View className="px-6">
          <View className="mt-16  w-full flex flex-row justify-center">
            <Image
              source={require("@/assets/images/kivaloop.png")}
              alt=""
              style={{ width: 165, height: 55 }}
            />
          </View>
          <View className="mt-8">
            <Text className="text-4xl font-bold text-gray-500 text-center">
              Come find your favorite coffee shop in here!
            </Text>
            <Text className="text-2xl font-bold text-gray-500 text-center mt-3">
              User
            </Text>
          </View>

          <View className="mt-8">
            <View className=" relative">
              <Image
                source={require("@/assets/images/oui_email.svg")}
                style={{
                  height: 28,
                  width: 28,
                  tintColor: "gray",
                  position: "absolute",
                  top: 10,
                  left: 10,
                  zIndex: 20,
                }}
              />
              <TextInput
                placeholder="Email"
                className=" z-10 placeholder:text-gray-400 focus:text-gray-600 border border-gray-500 rounded-lg focus:bg-white pl-[50px] py-4 pr-4"
              />
            </View>

            <View className="relative mt-4">
              <Image
                source={require("@/assets/images/key.svg")}
                style={{
                  height: 28,
                  width: 28,
                  tintColor: "gray",
                  position: "absolute",
                  top: 10,
                  left: 10,
                  zIndex: 20,
                }}
              />
              <TextInput
                placeholder="Password"
                className=" z-10 placeholder:text-gray-400 focus:text-gray-600 border border-gray-500 rounded-lg focus:bg-white pl-[50px] py-4 pr-4"
              />
            </View>
            <View className="flex flex-row justify-end mt-2">
              <TouchableOpacity>
                <Text className="font-bold">Forgot password?</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={login}
              className="mt-4 text-center flex flex-row justify-center bg-black py-4 rounded-lg"
            >
              <Text className="text-white text-lg font-bold">
                Sign With Email
              </Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity
              onPress={() => router.replace("/login-shop")}
              className="mt-4 text-center flex flex-row justify-center py-4 rounded-lg"
            >
              <Text className="text-black text-lg font-bold">
                Sign as shop partner
              </Text>
            </TouchableOpacity>
          </View>

          <View className="flex flex-row items-center gap-2 justify-center w-full mt-10 ">
            <View
              className="h-[1px] bg-gray-400"
              style={{ width: dimension.width / 2.6 }}
            ></View>
            <View className="">
              <Text className="text-gray-400">or</Text>
            </View>
            <View
              className="h-[1px] bg-gray-400"
              style={{ width: dimension.width / 2.6 }}
            ></View>
          </View>

          <View className=" mt-8">
            <TouchableOpacity className="mt-4 text-center flex flex-row items-center gap-4 justify-center py-4 border border-gray-600">
              <Image
                source={require("@/assets/images/google.svg")}
                style={{ height: 24, width: 24 }}
              />
              <Text className="text-lg font-bold">Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity className="mt-4 text-center flex flex-row items-center gap-4 justify-center bg-blue-800 py-4 ">
              <Image
                source={require("@/assets/images/fb.svg")}
                style={{ height: 24, width: 24 }}
              />
              <Text className="text-white text-lg font-bold">
                Continue with Facebook
              </Text>
            </TouchableOpacity>
          </View>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
