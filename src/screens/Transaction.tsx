import React, { useState, useMemo, useEffect } from "react";
import {
    StyleSheet, Text, View, SectionList, TextInput, Image, Pressable, KeyboardAvoidingView, Platform,
    ActivityIndicator,
    TouchableOpacity,
    Button,
} from "react-native";
import { ALERT_TYPE, AlertNotificationRoot, Dialog } from "react-native-alert-notification";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootParamList } from "../../App";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import Modal from 'react-native-modal';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import CardContainer from "../component/CardContainer";


const PUBLIC_URL = "https://25f2fb5d7d16.ngrok-free.app";

type TransactionNavigationProps = NativeStackNavigationProp<RootParamList, "Home">;

export default function TransactionsScreen() {
    const navigator = useNavigation<TransactionNavigationProps>();

    const [gettotalIncome, setTotalIncome] = useState(0);
    const [gettotalExpenses, setTotalExpenses] = useState(0);
    const [gettotalRemaining, setTotalRemaining] = useState(0);


    const [isLoading, setIsLoading] = React.useState(false);
    const [incomeCount, setIncomeCount] = useState(0);

    const [searchQuery, setSearchQuery] = useState("");
    const [isTransLoading, setIsTransLoading] = useState(false);
    const [getUserEmail, setUserEmail] = React.useState("");
    const [timeFilter, setTimeFilter] = useState('thisMonth');

    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const [transactions, setTransactions] = useState
        <{ id: string; type: string; amount: number; category: string; date: string; note: string }[]>([]);

    useEffect(() => {
        const loadTransactionsdata = async () => {
            try {
                setIsTransLoading(true);

                const jsonValue = await AsyncStorage.getItem('userData');
                if (jsonValue != null) {
                    const user = JSON.parse(jsonValue);
                    setUserEmail(user.email);

                    const response = await fetch(PUBLIC_URL + "/Expenzo/LoadTransactionData?email=" + user.email + "&month=" + timeFilter);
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

                            console.log(json.cardData);
                            setTotalIncome(Number(json.cardData.budget));
                            setTotalExpenses(Number(json.cardData.expenses));
                            setTotalRemaining(Number(json.cardData.remaining));
                        } else {

                        }
                    } else {
                        console.error("Transaction Data loading Failed");
                    }
                }
            } catch (error) {
                console.error("Error loading transaction data", error);
            } finally {
                setIsTransLoading(false);
            }
        };

        loadTransactionsdata();
    }, [timeFilter, incomeCount]);

    const filteredTransactions = useMemo(() => {
        if (!searchQuery.trim()) return transactions;

        return transactions.filter(
            (item) =>
                item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.note.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.date.includes(searchQuery)
        );
    }, [searchQuery, transactions]);

    const sections = useMemo(() => {
        const grouped: { [key: string]: any[] } = {};
        filteredTransactions.forEach((tx) => {
            if (!grouped[tx.date]) grouped[tx.date] = [];
            grouped[tx.date].push(tx);
        });

        return Object.keys(grouped).map((date) => ({
            title: date,
            data: grouped[date],
        }));
    }, [filteredTransactions]);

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
                    <View style={[styles.container, { paddingTop: 10 }]}>

                        <View style={styles.searchContainer}>

                            <Picker
                                selectedValue={timeFilter}
                                onValueChange={(itemValue) => setTimeFilter(itemValue)}
                                style={styles.picker}
                            >
                                <Picker.Item label="This Month" value="thisMonth" />
                                <Picker.Item label="Last Month" value="lastMonth" />
                                <Picker.Item label="Last 3 Months" value="last3Months" />
                            </Picker>


                            <TextInput
                                style={styles.searchBar}
                                placeholder="Search by category, type or date..."
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                            />
                        </View>

                        <CardContainer
                            budget={gettotalIncome}
                            expenses={gettotalExpenses}
                            remaining={gettotalRemaining}
                        />

                        <SectionList
                            sections={sections}
                            keyExtractor={(item) => item.id}
                            ListEmptyComponent={
                                <View style={{ padding: 20, alignItems: "center" }}>
                                    <Text style={{ fontSize: 18, color: "#302310ff" }}>
                                        No Transactions Found
                                    </Text>
                                </View>
                            }
                            renderSectionHeader={({ section: { title } }) => (
                                <Text style={styles.sectionHeader}>{title}</Text>
                            )}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedItem(item);
                                        setModalVisible(true);
                                    }}
                                >
                                    <View style={styles.listItem}>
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
                                                {item.type} | {item.date}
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
                                </TouchableOpacity>
                            )}
                        />

                        <Modal
                            isVisible={modalVisible}
                            animationIn="slideInUp"
                            animationOut="slideOutDown"
                            onBackdropPress={() => setModalVisible(false)}
                        >
                            <View style={styles.modalContainer}>
                                <View style={styles.modalContent}>
                                    {selectedItem && (
                                        <>

                                            <Text style={styles.modalTitle}>{selectedItem.category}</Text>

                                            <View style={styles.modalDetails}>
                                                <Text style={styles.detailText}><Text style={styles.detailLabel}>Note:</Text> {selectedItem.note}</Text>
                                                <Text style={styles.detailText}><Text style={styles.detailLabel}>Type:</Text> {selectedItem.type}</Text>
                                                <Text style={styles.detailText}><Text style={styles.detailLabel}>Date:</Text> {selectedItem.date}</Text>
                                                <Text style={styles.detailText}><Text style={styles.detailLabel}>Amount:</Text> Rs. {selectedItem.amount}.00</Text>
                                            </View>

                                            <View style={styles.modalButtonContainer}>
                                                <Pressable
                                                    onPress={() => setModalVisible(false)}
                                                    style={({ pressed }) => [
                                                        styles.modalButton,
                                                        styles.closeButton,
                                                        pressed && { opacity: 0.7 },
                                                    ]}
                                                >
                                                    <Image
                                                        source={require("../../assets/icons/close.png")}
                                                        style={styles.iconImage}
                                                    />
                                                    <Text style={styles.buttonText}>Close</Text>
                                                </Pressable>

                                                <Pressable
                                                    onPress={async () => {
                                                        setIsLoading(true);
                                                        try {
                                                            const incomeData = {
                                                                email: getUserEmail,
                                                                id: selectedItem.id
                                                            };

                                                            const incomeDataJSON = JSON.stringify(incomeData);
                                                            console.log(incomeDataJSON);
                                                            const response = await fetch(PUBLIC_URL + "/Expenzo/DeleteData", {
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
                                                                        textBody: "Delete successfully",
                                                                        autoClose: 500,
                                                                    });

                                                                    setModalVisible(false);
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

                                                    style={({ pressed }) => [
                                                        styles.modalButton,
                                                        styles.deleteButton,
                                                        pressed && { opacity: 0.7 },
                                                    ]}
                                                >
                                                    <Image
                                                        source={require("../../assets/icons/delete.png")}
                                                        style={styles.iconImage}
                                                    />
                                                    <Text style={styles.buttonText}>Delete</Text>
                                                </Pressable>
                                            </View>
                                        </>
                                    )}
                                </View>
                            </View>
                        </Modal>

                    </View>


                    <Modal isVisible={isTransLoading} animationIn="fadeIn" animationOut="fadeOut">
                        <View style={styles.transLoadingModal}>
                            <Image
                                source={require("../../assets/icon.png")}
                                style={{ width: 70, height: 70, marginBottom: 15 }}
                            />
                            <ActivityIndicator size="large" color="#000000ff" />
                            <Text style={styles.transLoadingText}>Loading Transactions...</Text>
                        </View>
                    </Modal>
                </SafeAreaView>
            </AlertNotificationRoot>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    sectionHeader: {
        fontSize: 16,
        fontWeight: "bold",
        backgroundColor: "#f9f9f9",
        paddingVertical: 5,
        paddingHorizontal: 15,
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    listIcon: {
        width: 24,
        height: 24
    },
    listText: {
        fontSize: 16,
        fontWeight: "bold"
    },
    subText1: {
        fontSize: 14,
        color: "#888",
        fontWeight: "bold"
    },
    subText: {
        fontSize: 12,
        color: "#666"
    },
    listAmount: {
        fontSize: 16,
        fontWeight: "bold"
    },
    showView: {
        alignItems: "center",
        padding: 15
    },
    showBtn: {
        backgroundColor: "#007bff",
        padding: 10,
        borderRadius: 8
    },
    showBtnText: {
        color: "#fff",
        fontWeight: "bold"
    },

    headerbar: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 15,
        padding: 10,
        marginTop: -10,
        marginVertical: 5,
        width: '100%',
        backgroundColor: '#e7e4e4dc',
    },
    titleBar: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#202020ff"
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

    transLoadingModal: {
        backgroundColor: "rgba(255, 255, 255, 0.93)",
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
        textAlign: "center",
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 15,
        marginBottom: 10,
    },
    picker: {
        flex: 0.4,
        height: 45,
        backgroundColor: "#f1f1f1",
        fontSize: 10,
        borderRadius: 15,
        marginRight: 10,
    },
    searchBar: {
        flex: 0.6,
        height: 45,
        backgroundColor: "#f1f1f1",
        padding: 10,
        borderRadius: 5,
    },

    modalContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",

    },
    modalContent: {
        width: "85%",
        backgroundColor: "white",
        borderRadius: 15,
        padding: 25,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15,
        textAlign: "center",
        color: "#0f85da",
    },
    modalDetails: {
        marginBottom: 25,
    },
    detailText: {
        fontSize: 16,
        marginBottom: 8,
        color: "#333",
    },
    detailLabel: {
        fontWeight: "bold",
    },
    modalButtonContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
    },
    modalButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        marginHorizontal: 5,
    },
    closeButton: {
        backgroundColor: "#ccc",
    },
    deleteButton: {
        backgroundColor: "#ff4d4d",
    },
    iconImage: {
        width: 20,
        height: 20,
        marginRight: 8,
        resizeMode: "contain",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },


});
