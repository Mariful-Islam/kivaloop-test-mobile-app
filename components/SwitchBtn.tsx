import React from "react";
import { StyleSheet } from "react-native";
import SwitchToggle from "react-native-switch-toggle";

interface SwitchBtnProps {
    on: boolean
    onPress: VoidFunction
}


const SwitchBtn = ({on, onPress}: SwitchBtnProps) => {
  return (
    <SwitchToggle
      switchOn={on}
      onPress={onPress}
      circleColorOff="#C4C4C4"
      circleColorOn="#00D9D5"
      backgroundColorOn="white"
      backgroundColorOff="white"
      containerStyle={{
        width: 60,
        height: 30,
        borderRadius: 25,
        padding: 5,
        borderWidth: 1,
        borderColor: "#cdcdcd",
      }}
      circleStyle={{
        width: 20,
        height: 20,
        borderRadius: 10,
      }}
    />
  );
};

export default SwitchBtn;

const styles = StyleSheet.create({});
