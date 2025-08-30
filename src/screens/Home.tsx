import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ALERT_TYPE, AlertNotificationRoot, Dialog } from 'react-native-alert-notification';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Modal from 'react-native-modal';
import React, { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from "@react-native-community/datetimepicker";

const PUBLIC_URL = "https://b9b9c1c86a21.ngrok-free.app";

export default function HomeScreen() {

  const [isBudgetModalVisible, setBudgetModalVisible] = useState(false);
  const [isExpenseModalVisible, setExpenseModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [getSelectedIncomeType, setSelectedIncomeType] = useState("0");
  const [getSelectedExpensesType, setSelectedExpensesType] = useState("0");
  const [getIncomeAmount, setIncomeAmount] = useState("");
  const [getExpensesAmount, setExpensesAmount] = useState("");
  const [getincomeNote, setIncomeNote] = useState("");
  const [getExpensesNote, setExpensesNote] = useState("");
  const [getdate, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [getIncomeType, setIncomeType] = React.useState<{ id: number; name: string }[]>([]);
  const [getEexpensesType, setExpensesType] = React.useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    const loadCategoryata = async () => {
      const response = await fetch(PUBLIC_URL + "/Expenzo/LoadCategoryData");

      if (response.ok) {

        const json = await response.json();
        setIncomeType(json.incomeList);
        setExpensesType(json.expensesList);
        console.log(json.incomeList);
        console.log(json.expensesList);
      } else {
        console.error("City Data loading Failed");
      }
    };

    loadCategoryata();
  }, []);

  const toggleBudgetModal = () => {
    setBudgetModalVisible(!isBudgetModalVisible);
    setIncomeAmount("");
    setIncomeNote("");
    setDate(new Date());
    setSelectedIncomeType("0");
  };

  const toggleExpenseModal = () => {
    setExpenseModalVisible(!isExpenseModalVisible);
    setExpensesNote("");
    setExpensesAmount("");
    setDate(new Date());
    setSelectedExpensesType("0");
  };



  const [transactions, setTransactions] = useState([
    { id: '1', type: 'Income', amount: 5000, category: 'Salary', date: '2025-08-29' },
    { id: '2', type: 'Expense', amount: 1200, category: 'Food', date: '2025-08-28' },
    { id: '3', type: 'Expense', amount: 3000, category: 'Bills', date: '2025-08-28' },
    { id: '4', type: 'Income', amount: 2000, category: 'Freelance', date: '2025-08-27' },
    { id: '5', type: 'Expense', amount: 1200, category: 'Food', date: '2025-08-28' },
    { id: '6', type: 'Expense', amount: 3000, category: 'Bills', date: '2025-08-28' },
    { id: '7', type: 'Income', amount: 2000, category: 'Freelance', date: '2025-08-27' },
    { id: '8', type: 'Income', amount: 2000, category: 'Freelance', date: '2025-08-27' },
  ]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }}
      behavior={Platform.OS === 'android' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'android' ? 10 : 0}
    >
      <AlertNotificationRoot>
        <SafeAreaView style={styles.container}>
          <View style={styles.headerbar}>
            <Image style={styles.iconBar} source={require("../../assets/icon.png")} />
            <View>
              <Text style={styles.titleBar}>EXPENZO</Text>
            </View>
          </View>

          <View style={styles.wrapper}>
            <LinearGradient
              colors={['#4c669f', '#3b5998', '#192f6a']}
              style={styles.card}
            >
              <Image style={styles.icon} source={require("../../assets/icons/merchant.png")} />
              <View>
                <Text style={styles.amount}>Rs. 1000.00</Text>
                <Text style={styles.title}>Monthly Budget</Text>
              </View>
            </LinearGradient>

            <LinearGradient
              colors={['#b34545ff', '#973232ff', '#6e0909ff']}
              style={styles.card}
            >
              <Image style={styles.icon} source={require("../../assets/icons/expenes.png")} />
              <View>
                <Text style={styles.amount}>Rs. -1000.00</Text>
                <Text style={styles.title}>Monthly Expenses</Text>
              </View>
            </LinearGradient>

            <LinearGradient
              colors={['#4c9f83ff', '#3b9865ff', '#196a3eff']}
              style={styles.card}
            >
              <Image style={styles.icon} source={require("../../assets/icons/money.png")} />
              <View>
                <Text style={styles.amount}>Rs. 1000.00</Text>
                <Text style={styles.title}>Reimaging Budget</Text>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.buttonContainer}>

            <Pressable style={styles.budgetbutton} onPress={toggleBudgetModal}>
              <Image style={styles.smicon} source={require("../../assets/icons/addmoney.png")} />
              <Text style={styles.buttonText}>Add Income</Text>
            </Pressable>

            <Pressable style={styles.expensesbutton} onPress={toggleExpenseModal}>
              <Image style={styles.smicon} source={require("../../assets/icons/addexpenses.png")} />
              <Text style={styles.buttonText}>Add Expenses</Text>
            </Pressable>

          </View>

          {/* Modal */}

          <Modal isVisible={isBudgetModalVisible} onBackdropPress={toggleBudgetModal}
            animationIn={'fadeIn'} animationOut={'fadeOutDownBig'}>
            <View style={styles.modalContent}>
              <View style={{ alignItems: "center" }}>
                <Text style={styles.modalTitle}>Add New Income</Text>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Select Income Type:</Text>
                <View style={styles.incomeSelect}>
                  <Picker style={styles.incomePicker} selectedValue={getSelectedIncomeType}
                    onValueChange={(itemValue) => setSelectedIncomeType(itemValue)}>
                    <Picker.Item label="Select Income Type" value={0} />
                    {getIncomeType.map((income) => (
                      <Picker.Item key={income.id} label={income.name} value={income.id} />
                    ))}
                  </Picker>
                </View>
              </View>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Income Amount :</Text>
                <TextInput placeholder='Enter Amount' style={styles.input} keyboardType='number-pad' inputMode='decimal' onChangeText={setIncomeAmount} value={getIncomeAmount} />
              </View>


              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Notes :</Text>
                <TextInput
                  placeholder="Enter Note"
                  style={styles.input}
                  value={getincomeNote}
                  onChangeText={setIncomeNote}
                />
              </View>


              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Select Date :</Text>
                <Pressable
                  onPress={() => setShowDatePicker(true)}
                  style={[styles.input, { justifyContent: "center" }]}
                >
                  <Text style={{ fontSize: 16, fontWeight: "700", color: "#141414ee" }}>
                    {getdate.toISOString().slice(0, 10)}
                  </Text>
                </Pressable>
                {showDatePicker && (
                  <DateTimePicker
                    value={getdate}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowDatePicker(false);
                      if (selectedDate) {
                        setDate(selectedDate);
                      }
                    }}
                  />
                )}
              </View>

              <View style={styles.buttonModelContainer}>
                <Pressable
                  style={styles.addButton}
                  onPress={async () => {
                    setIsLoading(true); // start loading
                    try {
                      const incomeData = {
                        type: 'income',
                        category: getSelectedIncomeType,
                        amount: getIncomeAmount,
                        note: getincomeNote,
                        date: getdate,
                      };

                      const incomeDataJSON = JSON.stringify(incomeData);
                      console.log(incomeDataJSON);
                      const response = await fetch(PUBLIC_URL + "/Expenzo/Signin", {
                        method: "POST",
                        body: incomeDataJSON,
                        headers: {
                          "Content-Type": "application/json",
                        },
                      });

                      if (response.ok) {
                        const json = await response.json();
                        if (json.status) {
                          Dialog.show({
                            type: ALERT_TYPE.SUCCESS,
                            title: "Success",
                            textBody: "Congrats! Logged in successfully",
                            autoClose: 500,
                          });

                        } else {
                         Dialog.show({
                          type: ALERT_TYPE.WARNING,
                          title: "Warning",
                          textBody: json.message,
                          autoClose: 1000,
                          
                        });
                        }
                      } else {
                        Dialog.show({
                          type: ALERT_TYPE.DANGER,
                          title: "Request Failed",
                          textBody: "Server not responding",
                          autoClose: 1000,
                          
                        });
                      }
                    } catch (err) {
                      console.error("Error: ", err);
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={{ color: "#fff", fontSize: 20 }}>Add Income</Text>
                  )}
                </Pressable>

                <Pressable style={styles.closeButton} onPress={toggleBudgetModal}>
                  <Text style={{ color: "#fff", fontSize: 20 }}>Close</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

          <Modal isVisible={isExpenseModalVisible} onBackdropPress={toggleExpenseModal}
            animationIn={'fadeIn'} animationOut={'fadeOutDownBig'}>
            <View style={styles.modalContent}>
              <View style={{ alignItems: "center" }}>
                <Text style={styles.modalTitle}>Add New Expenses</Text>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Select Expense Type:</Text>
                <View style={styles.incomeSelect}>
                  <Picker style={styles.incomePicker} selectedValue={getSelectedExpensesType}
                    onValueChange={(itemValue) => setSelectedExpensesType(itemValue)}>
                    <Picker.Item label="Select Expenses Type" value={0} />
                    {getEexpensesType.map((expenses) => (
                      <Picker.Item key={expenses.id} label={expenses.name} value={expenses.id} />
                    ))}
                  </Picker>
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Expense Amount :</Text>
                <TextInput placeholder='Enter Amount' style={styles.input} keyboardType='number-pad' inputMode='decimal' onChangeText={setExpensesAmount} value={getExpensesAmount} />
              </View>

              {/* Notes */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Notes :</Text>
                <TextInput
                  placeholder="Enter Note"
                  style={styles.input}
                  value={getExpensesNote}
                  onChangeText={setExpensesNote}
                />
              </View>

              {/* Date Picker */}
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Select Date :</Text>
                <Pressable
                  onPress={() => setShowDatePicker(true)}
                  style={[styles.input, { justifyContent: "center" }]}
                >
                  <Text style={{ fontSize: 16, fontWeight: "700", color: "#141414ee" }}>
                    {getdate.toISOString().slice(0, 10)}
                  </Text>
                </Pressable>
                {showDatePicker && (
                  <DateTimePicker
                    value={getdate}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                      setShowDatePicker(false);
                      if (selectedDate) {
                        setDate(selectedDate);
                      }
                    }}
                  />
                )}
              </View>

              <View style={styles.buttonModelContainer}>
                <Pressable style={styles.addButton}>
                  <Text style={{ color: "#fff", fontSize: 20 }}>Add Expenses</Text>
                </Pressable>
                <Pressable style={styles.closeButton} onPress={toggleExpenseModal}>
                  <Text style={{ color: "#fff", fontSize: 20 }}>Close</Text>
                </Pressable>
              </View>
            </View>
          </Modal>


          <StatusBar style="auto" />

          <View style={styles.titleArea}>
            <Text style={styles.title1}>Transactions</Text>
          </View>

          <ScrollView style={styles.listArea}>
            {transactions.map((item) => (
              <View key={item.id} style={styles.listItem}>

                {/* Icon */}
                <Image
                  source={
                    item.type === 'Income'
                      ? require('../../assets/icons/uptrend.png')
                      : require('../../assets/icons/downtrend.png')
                  }
                  style={styles.listIcon}
                />

                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.listText}>{item.category}</Text>
                  <Text style={styles.subText}>
                    {item.type === 'Income' ? 'Income' : 'Expense'} | {item.date}
                  </Text>
                </View>

                {/* Amount */}
                <Text
                  style={[
                    styles.listAmount,
                    { color: item.type === 'Income' ? 'green' : 'red' },
                  ]}
                >
                  {item.type === 'Income' ? '+' : '-'} Rs. {item.amount}
                </Text>
              </View>
            ))}
          </ScrollView>

        </SafeAreaView>
      </AlertNotificationRoot>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    borderRadius: 20,
    padding: 10,
    width: '90%',
    alignItems: 'center',
  },
  headerbar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    padding: 10,
    marginVertical: 5,
    width: '100%',
    backgroundColor: '#e7e4e4dc',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    padding: 10,
    marginVertical: 5,
    width: '100%',
  },
  icon: {
    width: 70,
    height: 70,
    marginRight: 35,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff"
  },
  title1: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#202020ff"
  },

  titleBar: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#202020ff"
  },

  amount: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginTop: 4
  },

  buttonContainer: {
    borderTopColor: "#0d0d0e33",
    borderBottomColor: "#0d0d0e33",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 1,
  },

  budgetbutton: {
    marginTop: 10,
    marginEnd: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#1147bdbe",
    paddingVertical: 6,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 10,
  },

  expensesbutton: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#d60707b7",
    paddingVertical: 6,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 10,
  },

  smicon: {
    width: 35,
    height: 35,
    marginRight: 10,
    resizeMode: "contain",
  },

  iconBar: {
    width: 30,
    height: 30,
    marginRight: 10,
    resizeMode: "contain",
  },

  buttonText: {
    color: "#ffff",
    fontSize: 18,
    fontWeight: "bold",
  },

  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
  },

  closeButton: {
    marginTop: 10,
    marginEnd: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#bd1111be",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 10,
  },

  addButton: {
    marginTop: 10,
    marginEnd: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "#079760dc",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 10,
  },

  buttonModelContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 1,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textTransform: 'uppercase',
    paddingBottom: 5,
    borderBottomWidth: 2,
  },

  inputContainer: {
    marginBottom: 12,
  },

  inputLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#141414ee",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#141414ee",
    borderRadius: 12,
    color: "#141414ee",
    padding: 12,
    fontSize: 16,
    fontWeight: '700',
    backgroundColor: "#ffffff81",
  },

  incomeSelect: {
    borderWidth: 1,
    borderColor: "#141414ee",
    borderRadius: 12,
    backgroundColor: "#ffffffee",
    elevation: 5,
    overflow: "hidden",

  },

  incomePicker: {
    height: 50,
    color: "#141414ee",
    paddingHorizontal: 10,
  },

  listArea: {
    marginTop: 15,
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    maxHeight: 500,

  },

  titleArea: {
    marginTop: 15,
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  listIcon: {
    width: 35,
    height: 35,
    resizeMode: "contain",
  },
  listText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  subText: {
    fontSize: 14,
    color: "#666",
  },
  listAmount: {
    fontSize: 18,
    fontWeight: "bold",
  },




});
