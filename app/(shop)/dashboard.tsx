
import Button from "@/components/Button";
import CustomerInsight from "@/components/dashboard/CustomerInsight";
import Header from "@/components/dashboard/header";
import LoyalityProgram from "@/components/dashboard/LoyalityProgram";
import Orders from "@/components/dashboard/Orders";
import Overview from "@/components/dashboard/Overview";
import Promotions from "@/components/dashboard/Promotions";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<string>("Overview");

  const tabs = [
    "Overview",
    "Orders",
    "Promotions",
    "Customer Insight",
    "Loyality Program",
  ];

  return (
    <SafeAreaView className="pt-12 px-6 bg-white h-screen">
      <StatusBar barStyle="light-content" />

      <Button type="black" onPress={()=>router.replace('/(tabs)/home')}>
        home
      </Button>
      <Button type="black" onPress={()=>router.replace('/login-shop')} className="mt-4">
        Logout
      </Button>
      <View>
        <Header/>
        <View className="flex flex-row justify-between mt-4">
          {tabs.map((tab, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setActiveTab(tab)}
              className={`${
                activeTab === tab && "border-b-2 pb-1 border-gray-600"
              }`}
            >
              <Text
                className={`text-[11px] ${
                  activeTab === tab && "font-extrabold"
                }`}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View>
          {activeTab === "Overview" && <Overview />}

          {activeTab === "Orders" && <Orders />}

          {activeTab === "Promotions" && <Promotions />}

          {activeTab === "Customer Insight" && <CustomerInsight />}

          {activeTab === "Loyality Program" && <LoyalityProgram />}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({});
