import { HapticTab } from "@/components/HapticTab";
import TabBarBackground from "@/components/ui/TabBarBackground";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { Image } from "expo-image";
import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      
      screenOptions={{
        tabBarActiveTintColor: "white",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: "absolute",
            backgroundColor: "#301501",
            
          },
          default: {
            backgroundColor: "#301501",
          },
        }),
        
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "",
          headerShown: false,

          tabBarIcon: ({ color }) => (
            <Feather name="home" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="loop-mode"
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Entypo name="infinity" size={24} color={color} />
          ),
        }}
      />


      <Tabs.Screen
        name="map-explorer"
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Entypo name="map" size={24} color={color} />
          ),
        }}
      />


      <Tabs.Screen
        name="games"
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Image
              source={require("../../assets/images/ic_baseline-games.svg")}
              style={{ width: 28, height: 28, tintColor: color }}
              alt=""
            />
          ),
        }}
      />

      {/* <Tabs.Screen
        name="reward"
        options={{
          title: '',
          headerShown: false,
          tabBarIcon: ({ color }) => <Image source={require('../../assets/images/fluent_reward-12-filled.svg')} style={{ width: 28, height: 28, tintColor: color }}  alt='' />,
        }}
      /> */}
      <Tabs.Screen
        name="profile-user"
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="user" size={24} color={color} />
          ),
        }}
      />      
      
      <Tabs.Screen
        name="reward"
        options={{
          title: "",
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <SimpleLineIcons name="badge" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
