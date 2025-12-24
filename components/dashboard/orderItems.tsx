import React from "react";
import Badge from "../Badge";


interface orderItemsProps {
  name: string;
  date: string;
  item: string;
  total: number;
  status: React.ReactNode;
}

export const useOrderItems = (): orderItemsProps[] => {
  return [
    {
      name: "Alice Johnson",
      date: "2025-05-01",
      item: "Wireless Mouse",
      total: 25.99,
      status: <Badge status="Preparing" />,
    },
    {
      name: "Brian Lee",
      date: "2025-05-03",
      item: "Mechanical Keyboard",
      total: 89.5,
      status: <Badge status="Ready" />,
    },
    {
      name: "Carla Smith",
      date: "2025-05-04",
      item: "USB-C Hub",
      total: 45.0,
      status: <Badge status="Pick up" />,
    },
    {
      name: "Daniel Green",
      date: "2025-05-05",
      item: "27-inch Monitor",
      total: 199.99,
      status: <Badge status="Pick up" />,
    },
    {
      name: "Emma Brown",
      date: "2025-05-05",
      item: "Webcam",
      total: 59.99,
      status: <Badge status="Pick up" /> ,
    },
  ];
};
