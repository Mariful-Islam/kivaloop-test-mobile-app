import { Image } from "expo-image";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import Input from "../Input";
import Label from "../Label";

const Promotions = () => {
  return (
    <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    style={{ flex: 1 }}
    keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
  >
    <ScrollView >
      <View style={{flex: 1}} className="pb-48">
        <View className="mt-4">
          <Image
            source={require("@/assets/images/promo.png")}
            style={{ height: 121, width: "100%" }}
          />
        </View>
        <Text className="text-2xl font-extrabold mt-4">Create Promotions</Text>

        <View className="mt-4 flex flex-row w-full justify-between">
          <View>
            <View>
              <View>
                <Label>Promotions name</Label>
                <Input placeholder="Promotions name" />
              </View>
            </View>
            <View className="flex flex-row gap-2 mt-4">
              <View>
                <Label>Promotions Type</Label>
                <Input placeholder="% discount" />
              </View>
              <View>
                <Label>{""}</Label>
                <Input type placeholder="buy one get one" />
              </View>
            </View>

            <View className="mt-4">
              <View>
                <Input placeholder="Start date and time" />
              </View>
              <View className="mt-4">
                <Input placeholder="End date and time" />
              </View>

              <View className="mt-4">
                <Input type placeholder="Minimum spend" />
              </View>

              <View className="mt-4">
                <Input type placeholder="End date and time " />
              </View>

              <View className="mt-4">
                <Input type placeholder="Limit per customer" />
              </View>
            </View>
          </View>

          <View>
            <View
              className="border border-gray-300 rounded-lg p-2 mb-48"
              style={{ height: 150, width: 100 }}
            >
              <Text>dfcvdf</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Promotions;

const styles = StyleSheet.create({});
