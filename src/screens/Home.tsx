import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, FlatList, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ALERT_TYPE, AlertNotificationRoot, Dialog } from 'react-native-alert-notification';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Modal from 'react-native-modal';
import React, { useCallback, useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from "@react-native-community/datetimepicker";
import { RouteProp, useFocusEffect, useNavigation } from '@react-navigation/native';
import { RootParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';


const PUBLIC_URL = "https://86b81d2e283a.ngrok-free.app";

type HomeNavigationProps = NativeStackNavigationProp<RootParamList, "Home">;


export default function HomeScreen() {

  const navigator = useNavigation<HomeNavigationProps>();

  const [getUserEmail, setUserEmail] = React.useState("");

  const [isBudgetModalVisible, setBudgetModalVisible] = React.useState(false);
  const [isExpenseModalVisible, setExpenseModalVisible] = React.useState(false);

  const [isTransLoading, setIsTransLoading] = useState(false);

  const [isLoading, setIsLoading] = React.useState(false);

  const [incomeCount, setIncomeCount] = useState(0);

  const [getBugdget, setBudget] = React.useState(0);
  const [getExpenses, setExpenses] = React.useState(0);
  const [getRemaining, setRemaining] = React.useState(0);

  const [getSelectedIncomeType, setSelectedIncomeType] = React.useState("0");
  const [getSelectedExpensesType, setSelectedExpensesType] = React.useState("0");
  const [getIncomeAmount, setIncomeAmount] = React.useState("");
  const [getExpensesAmount, setExpensesAmount] = React.useState("");
  const [getincomeNote, setIncomeNote] = React.useState("");
  const [getExpensesNote, setExpensesNote] = React.useState("");
  const [getdate, setDate] = React.useState(new Date());
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const [getIncomeType, setIncomeType] = React.useState<{ id: number; name: string }[]>([]);
  const [getEexpensesType, setExpensesType] = React.useState<{ id: number; name: string }[]>([]);

  const [transactions, setTransactions] = useState<
    { id: string; type: string; amount: number; category: string; date: string; note: string }[]
  >([]);

  useEffect(() => {

    const loadCategorydata = async () => {
      const jsonValue = await AsyncStorage.getItem('userData');
      if (jsonValue != null) {
        const user = JSON.parse(jsonValue);
        setUserEmail(user.email);
        console.log("Retrieved Data:", user);

        const response = await fetch(PUBLIC_URL + "/Expenzo/LoadCategoryData");
        if (response.ok) {

          const json = await response.json();
          setIncomeType(json.incomeList);
          setExpensesType(json.expensesList);


        } else {
          console.error("Category Data loading Failed");
        }

      }
    };

    loadCategorydata();
  }, []);

  const loadTransactions = async () => {
    try {
      setIsTransLoading(true);
      const response = await fetch(
        `${PUBLIC_URL}/Expenzo/LoadHomeScreenData?email=${encodeURIComponent(getUserEmail)}`
      );

      if (response.ok) {
        const json = await response.json();
        if (json.status) {

          const mappedTransactions = json.homeDataList.map((t: any) => ({
            id: t.id.toString(),
            type: t.type,
            amount: parseFloat(t.amount),
            category: t.category,
            date: t.date,
            note: t.note,
          }));

          setTransactions(mappedTransactions);
          console.log(transactions);
          setBudget(Number(json.cardData.budget));
          setExpenses(Number(json.cardData.expenses));
          setRemaining(Number(json.cardData.remaining));

        } else {
          setTransactions([]);
          setBudget(0);
          setExpenses(0);
          setRemaining(0);
          Dialog.show({
            type: ALERT_TYPE.WARNING,
            title: "Warning",
            textBody: json.message || "No transactions found!",
            autoClose: 1500,
          });
        }
      } else {
        console.error("Failed to fetch transactions");
        Dialog.show({
          type: ALERT_TYPE.DANGER,
          title: "Error",
          textBody: "Server not responding",
          autoClose: 1500,
        });
      }
    } catch (err) {
      console.error("Error while fetching transactions", err);
      Dialog.show({
        type: ALERT_TYPE.DANGER,
        title: "Network Error",
        textBody: "Something went wrong while fetching transactions",
        autoClose: 1500,
      });
    } finally {
      setIsTransLoading(false);
    }
  };

  useFocusEffect(
  useCallback(() => {
    if (getUserEmail) {
      loadTransactions();
    }
  }, [getUserEmail, incomeCount])
);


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
            <Pressable style={{ marginLeft: 'auto', backgroundColor: '#0f85daff', padding: 1.5, borderRadius: 60 }}
              onPress={() => navigator.navigate('Profile')}>
              <Image style={styles.profileIcon} source={{ uri: 'https://avatar.iran.liara.run/public/1' }} />
            </Pressable>
          </View>

          <View style={styles.wrapper}>
            <LinearGradient
              colors={['#4c669f', '#3b5998', '#192f6a']}
              style={styles.card}
            >
              <Image style={styles.icon} source={require("../../assets/icons/merchant.png")} />
              <View>
                <Text style={styles.amount}>Rs. {getBugdget}.00</Text>
                <Text style={styles.title}>Monthly Budget</Text>
              </View>
            </LinearGradient>

            <LinearGradient
              colors={['#b34545ff', '#973232ff', '#6e0909ff']}
              style={styles.card}
            >
              <Image style={styles.icon} source={require("../../assets/icons/expenes.png")} />
              <View>
                <Text style={styles.amount}>Rs. -{getExpenses}.00</Text>
                <Text style={styles.title}>Monthly Expenses</Text>
              </View>
            </LinearGradient>

            <LinearGradient
              colors={['#4c9f83ff', '#3b9865ff', '#196a3eff']}
              style={styles.card}
            >
              <Image style={styles.icon} source={require("../../assets/icons/money.png")} />
              <View>
                <Text style={styles.amount}>Rs. {getRemaining}.00</Text>
                <Text style={styles.title}>Remaining Budget</Text>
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

          <Modal isVisible={isTransLoading} animationIn="fadeIn" animationOut="fadeOut">
            <View style={styles.transLoadingModal}>
              <Image
                source={require("../../assets/icon.png")} // app icon
                style={{ width: 70, height: 70, marginBottom: 15 }}
              />
              <ActivityIndicator size="large" color="#fff" />
              <Text style={styles.transLoadingText}>Loading Transactions...</Text>
            </View>
          </Modal>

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
                    setIsLoading(true);
                    try {
                      const incomeData = {

                        email: getUserEmail,
                        category: getSelectedIncomeType,
                        amount: getIncomeAmount,
                        note: getincomeNote,
                        date: getdate.toISOString().slice(0, 10),
                      };

                      const incomeDataJSON = JSON.stringify(incomeData);
                      console.log(incomeDataJSON);
                      const response = await fetch(PUBLIC_URL + "/Expenzo/saveData", {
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
                            textBody: "New Income Added successfully",
                            autoClose: 500,
                          });

                          toggleBudgetModal();
                          setIncomeCount(prev => {
                            const updated = prev + 1;
                            return updated;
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
                      Dialog.show({
                        type: ALERT_TYPE.DANGER,
                        title: "Network Error",
                        textBody: "Somthing Went to Worng...",
                        autoClose: 1000,

                      });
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
                <Pressable

                  style={styles.addButton}
                  onPress={async () => {
                    setIsLoading(true);
                    try {
                      const incomeData = {
                        email: getUserEmail,
                        category: getSelectedExpensesType,
                        amount: getExpensesAmount,
                        note: getExpensesNote,
                        date: getdate.toISOString().slice(0, 10),
                      };

                      const incomeDataJSON = JSON.stringify(incomeData);
                      console.log(incomeDataJSON);
                      const response = await fetch(PUBLIC_URL + "/Expenzo/saveData", {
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
                            textBody: "New Expenses Added successfully",
                            autoClose: 1500,
                          });

                          toggleExpenseModal();
                          setIncomeCount(prev => {
                            const updated = prev + 1;
                            return updated;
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
                      Dialog.show({
                        type: ALERT_TYPE.DANGER,
                        title: "Network Error",
                        textBody: "Somthing Went to Worng...",
                        autoClose: 1000,

                      });
                    } finally {
                      setIsLoading(false);
                    }
                  }}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={{ color: "#fff", fontSize: 20 }}>Add Expenses</Text>
                  )}
                </Pressable>
                <Pressable style={styles.closeButton} onPress={toggleExpenseModal}>
                  <Text style={{ color: "#fff", fontSize: 20 }}>Close</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

          <Modal isVisible={isLoading} animationIn="fadeIn" animationOut="fadeOut">
            <View style={styles.loadingModal}>
              <ActivityIndicator size="large" color="#fff" />
              <Text style={styles.loadingText}>Creating your Account...</Text>
            </View>
          </Modal>


          <StatusBar style="auto" />

          <View style={styles.titleArea}>
            <Text style={styles.title1}>Transactions</Text>
          </View>

          <ScrollView style={styles.listArea}>
            {transactions.length === 0 ? (
              <View style={{ padding: 20, alignItems: "center" }}>
                <Text style={{ fontSize: 18, color: "#bba481ff" }}>
                  No Transactions This Month
                </Text>
              </View>
            ) : (
              transactions.map((item) => (
                <View key={item.id} style={styles.listItem}>
                  <Image
                    source={
                      item.type === "Income"
                        ? require("../../assets/icons/uptrend.png")
                        : require("../../assets/icons/downtrend.png")
                    }
                    style={styles.listIcon}
                  />

                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.listText}>{item.category}</Text>
                    <Text style={styles.subText1}>{item.note}</Text>
                    <Text style={styles.subText}>
                      {item.type === "Income" ? "Income" : "Expense"} | {item.date}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.listAmount,
                      { color: item.type === "Income" ? "green" : "red" },
                    ]}
                  >
                    {item.type === "Income" ? "+" : "-"} Rs. {item.amount}.00
                  </Text>
                </View>
              ))
            )}
            <View style={styles.showView}>
              <Pressable style={styles.showBtn}>
                <Text
                  style={styles.showBtnText}
                  onPress={() => {
                    navigator.navigate("Transaction");
                  }}
                >
                  Show More
                </Text>
              </Pressable>
            </View>
          </ScrollView>


        </SafeAreaView>
      </AlertNotificationRoot>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  loadingModal: {
    backgroundColor: "rgba(0,0,0,0.8)",
    padding: 30,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#fff",
    marginTop: 15,
    fontSize: 18,
    fontWeight: "600"
  },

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

  profileIcon: {
    width: 30,
    height: 30,
    resizeMode: "contain",
    marginLeft: 'auto',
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
    padding: 6,
    maxHeight: 350,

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
    paddingVertical: 8,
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
    fontSize: 10,
    color: "#666",
  },
  subText1: {
    fontSize: 14,
    color: "#797979ff",
    fontWeight: "bold",
  },
  listAmount: {
    fontSize: 18,
    fontWeight: "bold",
  },
  transLoadingModal: {
    backgroundColor: "rgba(248, 248, 248, 0.85)",
    padding: 30,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  transLoadingText: {
    color: "#000000ff",
    marginTop: 15,
    fontSize: 18,
    fontWeight: "600",
  },
  showView: {
    marginVertical: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  showBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  showBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

});
