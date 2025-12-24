import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Row, Table } from "react-native-table-component";
import Button from "../Button";
import { useOrderItems } from "./orderItems";

const Orders = () => {
  const orders = useOrderItems()
  const cols = ["Customer Name", "Date", "Item", "Total", "Status"];

  return (
    <View className="mt-4">
      <Text className="text-xl font-extrabold">Live order status</Text>

      <View className="flex flex-row justify-end gap-4">

        <Button type="black" onPress={()=>null}>
          Export csv
        </Button>

        <Button type="white" onPress={()=>null}>
          <Image source={require('@/assets/images/mdi_sort.svg')} style={{height: 20, width: 20}}/>
          <Text className="text-xl font-extrabold">Date</Text>
        </Button>
      </View>

      <View className="mt-4 border border-gray-300 p-2 rounded-lg">
        <Table>
          <Row
            data={["Customer Name", "Date", "Item", "Total", "Status"]}
            textStyle={styles.tableHead}
          />
          {orders.map((order, i) => (
            <Row key={i} data={Object.values(order)} style={styles.row} textStyle={styles.rowText} />
          ))}
        </Table>

      </View>
    </View>
  );
};

export default Orders;

const styles = StyleSheet.create({
  tableHead: {
    fontWeight: "bold",
    marginBottom: 12,
    fontSize: 12
  },
  row: {
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
    // fontSize: 12
  },
  rowText: {
    fontSize: 12
  }
});
