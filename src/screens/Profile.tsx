import { StatusBar } from 'expo-status-bar';
import Modal from 'react-native-modal';
import React, { useEffect } from 'react';
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ALERT_TYPE, AlertNotificationRoot, Dialog, Toast } from 'react-native-alert-notification';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


import { useNavigation } from '@react-navigation/native';
import { RootParamList } from '../../App';
import { Color } from 'react-native-alert-notification/lib/typescript/service';


type ProfileNavigationProps = NativeStackNavigationProp<RootParamList, "Profile">;

const PUBLIC_URL = "https://25f2fb5d7d16.ngrok-free.app";

export default function ProfileScreen() {

    const navigator = useNavigation<ProfileNavigationProps>();

    const [getFullName, setFullName] = React.useState("");
    const [getUserType, setUserType] = React.useState("");
    const [getFName, setFName] = React.useState("");
    const [getLName, setLName] = React.useState("");
    const [getUsername, setUsername] = React.useState("");
    const [getEmail, setEmail] = React.useState("");
    const [getCPassword, setCPassword] = React.useState("");
    const [getPassword, setPassword] = React.useState("");
    const [getDate, setDate] = React.useState("");
    const [showPassword, setShowPassword] = React.useState(false);
    const [isLoading, setLoading] = React.useState(false);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const jsonValue = await AsyncStorage.getItem('userData');
                if (jsonValue != null) {
                    const user = JSON.parse(jsonValue);
                    setFullName(user.firstName + ' ' + user.lastName);
                    setFName(user.firstName);
                    setLName(user.lastName);
                    setUsername(user.username);
                    setEmail(user.email);
                    setDate(user.created_at);
                    setUserType(user.userType);
                    console.log("Retrieved Data:", user);

                } else {
                    navigator.navigate("Login");
                }
            } catch (error) {
                console.error("Error reading data", error);
            }
        };

        checkUser();
    }, []);

    return (
        <KeyboardAvoidingView style={{ flex: 1 }}
            behavior={Platform.OS === 'android' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'android' ? 10 : 0}
        >
            <AlertNotificationRoot>
                <SafeAreaView style={styles.area}>
                    <ScrollView contentContainerStyle={styles.container}>
                        <StatusBar style="auto" />
                        <View>
                            <View style={styles.imageContainer}>
                                <Image
                                    style={styles.imagehere}
                                    source={{ uri: 'https://avatar.iran.liara.run/public/1' }} />
                                <Text style={styles.appTitle}>{getFullName} </Text>
                                <Text style={styles.appSubtitle}>@{getUsername} {" "}<View style={[
                                    styles.typeuser,
                                    { backgroundColor: getUserType === "Basic" ? "#5fc75cff" : "#7a0fb8ff" }
                                ]}
                                >
                                    <Text style={{ fontWeight: 'bold', color: 'white' }}>
                                        {getUserType}
                                    </Text>
                                </View></Text>

                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>First Name:</Text>
                                <TextInput inputMode='text' keyboardType='default' style={styles.input} onChangeText={setFName} value={getFName} />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Last Name:</Text>
                                <TextInput inputMode='text' keyboardType='default' style={styles.input} onChangeText={setLName} value={getLName} />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Username</Text>
                                <TextInput inputMode='text' keyboardType='default' style={styles.input} onChangeText={setUsername} value={getUsername} />
                            </View>


                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Email Address:</Text>
                                <TextInput readOnly style={[styles.input, styles.readonlyTxt]} onChangeText={setEmail} value={getEmail} />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Join Date & Time:</Text>
                                <TextInput readOnly style={[styles.input, styles.readonlyTxt]} onChangeText={setDate} value={getDate} />
                            </View>

                            {/* {getUserType === "Basic" ? (
                                <Pressable
                                    style={[styles.loginButton, { marginTop: 15, backgroundColor: "#ff9900", borderColor: "#ff9900" }]}
                                    onPress={() => {
                                        navigator.navigate('payment');
                                    }}
                                >
                                    <Text style={styles.loginButtonText}>Upgrade to Pro</Text>
                                </Pressable>
                            ) : (
                                <View style={styles.inputContainer}>
                                    <Text style={styles.inputLabel}>Account Type:</Text>
                                    <TextInput
                                        style={[styles.input, styles.readonlyTxt]}
                                        value="Pro User"
                                        editable={false}
                                    />
                                </View>
                            )} */}

                            <View style={styles.buttonArea}>
                                <Pressable style={styles.loginButton}>
                                    <Text style={styles.loginButtonText} onPress={async () => {
                                        try {
                                            setLoading(true);
                                            const signUpObject = {
                                                fname: getFName,
                                                lname: getLName,
                                                username: getUsername,
                                                email: getEmail,
                                            };

                                            const signInJSON = JSON.stringify(signUpObject);

                                            const response = await fetch(PUBLIC_URL + "/Expenzo/UpdateProfile", {
                                                method: "POST",
                                                body: signInJSON,
                                                headers: {
                                                    "Content-Type": "application/json",
                                                },
                                            });

                                            if (response.ok) {
                                                const json = await response.json();
                                                if (json.status) {
                                                    Dialog.show({
                                                        type: ALERT_TYPE.SUCCESS,
                                                        title: "Profile Updated",
                                                        textBody: "Your profile has been updated successfully!",
                                                        autoClose: 1000,
                                                    });

                                                    try {
                                                        const jsonValue = await AsyncStorage.getItem('userData');
                                                        if (jsonValue != null) {
                                                            await AsyncStorage.mergeItem('userData', JSON.stringify(json.loggedUser));
                                                            console.log("marge one");
                                                        } else {
                                                            await AsyncStorage.setItem('userData', JSON.stringify(json.loggedUser));
                                                            console.log("new one");
                                                        }
                                                        setTimeout(async () => {
                                                            const userValue = await AsyncStorage.getItem('userData');
                                                            if (userValue != null) {
                                                                setFName(JSON.parse(userValue).firstName);
                                                                setLName(JSON.parse(userValue).lastName);
                                                                setUsername(JSON.parse(userValue).username);
                                                                setFullName(JSON.parse(userValue).firstName + ' ' + JSON.parse(userValue).lastName);
                                                            }

                                                        }, 1000);

                                                    } catch (error) {
                                                        console.error("Error reading data", error);
                                                    }


                                                } else {
                                                    Dialog.show({
                                                        type: ALERT_TYPE.DANGER,
                                                        title: json.title || "Profile Update Failed",
                                                        textBody: json.message || "Something went wrong. Please try again.",
                                                        autoClose: 1500,
                                                    });
                                                }
                                            } else {
                                                Dialog.show({
                                                    type: ALERT_TYPE.DANGER,
                                                    title: "Server Error",
                                                    textBody: "Unable to connect to server. Please try again later.",
                                                    autoClose: 1500,
                                                });
                                            }

                                        } catch (error) {
                                            Dialog.show({
                                                type: ALERT_TYPE.DANGER,
                                                title: "Error",
                                                textBody: "An unexpected error occurred. Please try again.",
                                                autoClose: 1500,
                                            });
                                        } finally {
                                            setLoading(false);
                                        }
                                    }}>Update</Text>

                                </Pressable>
                                <Modal isVisible={isLoading} animationIn="fadeIn" animationOut="fadeOut">
                                    <View style={styles.loadingModal}>
                                        <ActivityIndicator size="large" color="#fff" />
                                        <Text style={styles.loadingText}>Updating your Account...</Text>
                                    </View>
                                </Modal>

                                <Pressable style={styles.newButton}>
                                    <Text style={styles.newButtonText} onPress={() => { navigator.navigate("Splash") }}>LogOut</Text>
                                </Pressable>

                            </View>


                        </View>
                    </ScrollView>
                </SafeAreaView>
            </AlertNotificationRoot>
        </KeyboardAvoidingView>

    );
}

const styles = StyleSheet.create({
    typeuser: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#fff",
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 50,
        overflow: "hidden",
        marginLeft: 8,
        textTransform: "uppercase"
    },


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

    area: {
        flex: 1,
        backgroundColor: '#f7f7f7ff',
        justifyContent: "center",

    },

    readonlyTxt: {
        backgroundColor: "#e9e9e9ff",
        fontSize: 16,
    },
    container: {
        flexGrow: 1,
        padding: 26,
        alignContent: "center",
    },

    imageContainer: {
        alignItems: "center",
        marginBottom: 10,
    },

    imagehere: {
        width: 120,
        height: 120,
        justifyContent: "center",
        alignItems: "center",
        borderStyle: "solid",
        borderRadius: 15,
        backgroundColor: "#f3f7fa83",
    },

    imageText: {
        fontWeight: "bold",
        color: "#005b9cff",
        fontSize: 35,
        marginBottom: 10,
    },

    appname: {
        alignItems: "center",
        marginBottom: 20,
    },

    appTitle: {
        fontWeight: "bold",
        marginTop: 10,
        textTransform: 'uppercase',
        color: "#2d2d35",
        fontSize: 20,
        marginBottom: 6,
    },

    appSubtitle: {
        fontWeight: "bold",
        color: "#9c9c9cff",
        fontStyle: "italic",
        fontSize: 18,
        marginBottom: 16,
    },

    inputContainer: {
        marginBottom: 8,
    },

    inputLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        color: "#005b9cff",
        marginBottom: 8,
    },

    input: {
        borderWidth: 1,
        borderColor: "#005b9cff",
        borderRadius: 12,
        color: "#005b9cff",
        padding: 12,
        fontSize: 16,
        backgroundColor: "#ffffff81",
    },

    passwordWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#005b9cff",
        borderRadius: 12,
        backgroundColor: "#ffffff81",
    },
    passInput: {
        flex: 1,
        color: "#005b9cff",
        padding: 12,
        fontSize: 16,
    },
    buttonArea: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 25,
        marginBottom: 6,
    },


    loginButton: {
        flex: 0.5,
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#009c60ff",
        backgroundColor: "#009c60ff",
    },

    loginButtonText: {
        color: "#f5f5f5ee",
        fontStyle: "normal",
        fontWeight: "bold",
        fontSize: 20,
    },

    newButton: {
        flex: 0.45,
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#cf3333ff",
    },

    newButtonText: {
        color: "#cf3333ff",
        fontStyle: "normal",
        fontWeight: "bold",
        fontSize: 20,
    }
});
