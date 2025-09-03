import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

interface CardProps {
  title: string;
  amount: number;
  color: string;
  image: any; 
}

const Card: React.FC<CardProps> = ({ title, amount, color, image }) => {
  return (
    <View style={[styles.card, { backgroundColor: color }]}>
      <Image source={image} style={styles.image} />
      <View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardAmount}>Rs.{amount.toFixed(2)}</Text>
      </View>
    </View>
  );
};

interface CardContainerProps {
  budget: number;
  expenses: number;
  remaining: number;
}

const CardContainer: React.FC<CardContainerProps> = ({ budget, expenses, remaining }) => {
  return (
    <View style={styles.container}>
      <Card
        title="Income"
        amount={budget}
        color="#4CAF50"
        image={require("../../assets/icons/merchant.png")}
      />
      <Card
        title="Expenses"
        amount={expenses}
        color="#F44336"
        image={require("../../assets/icons/expenes.png")}
      />
      <Card
        title="Savings"
        amount={remaining}
        color="#2196F3"
        image={require("../../assets/icons/money-box.png")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  card: {
    flex: 1,
    flexDirection: "row",
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 3,
    alignItems: "center",
  },
  image: {
    width: 30,
    height: 30,
    marginRight: 10,
    resizeMode: "contain",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  cardAmount: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
    color: "#fff",
  },
});

export default CardContainer;
