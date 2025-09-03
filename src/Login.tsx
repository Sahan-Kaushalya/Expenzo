import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ALERT_TYPE, AlertNotificationRoot, Dialog, Toast } from 'react-native-alert-notification';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootParamList } from '../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import Modal from 'react-native-modal';

type LoginUpNavigationProps = NativeStackNavigationProp<RootParamList, "Login">;

const PUBLIC_URL = "https://86b81d2e283a.ngrok-free.app";


export default function LoginScreen() {

    const navigator = useNavigation<LoginUpNavigationProps>();
    const [getEmail, setEmail] = React.useState("");
    const [getPassword, setPassword] = React.useState("");
    const [showPassword, setShowPassword] = React.useState(false);
    const [getUserName, setUserName] = React.useState("");
    const [isLoading, setLoading] = React.useState(false);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const jsonValue = await AsyncStorage.getItem('userData');
                if (jsonValue != null) {
                    const user = JSON.parse(jsonValue);
                    setUserName(user.username);
                    console.log("Retrieved Data:", user);

                } else {
                    const user = {
                        username: 'User',
                    };

                    setUserName(user.username);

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
                                    source={require("../assets/icon.png")} />
                            </View>

                            <View style={styles.appname}>
                                <Text style={styles.appTitle}>EXPENZO</Text>
                                <Text style={styles.appSubtitle}> Welcome Back {getUserName} ! , Please Sign in Your Account.</Text>
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Email Address:</Text>
                                <TextInput placeholder='Enter Your Email Address' inputMode='email' keyboardType='email-address' style={styles.input} onChangeText={setEmail} value={getEmail} />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Password :</Text>
                                <View style={styles.passwordWrapper}>
                                    <TextInput placeholder='Enter Your Password' style={styles.passInput} secureTextEntry={!showPassword} onChangeText={setPassword} value={getPassword} />
                                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                        <Ionicons name={showPassword ? "eye-off" : "eye"} size={22} color="#555" style={{ marginRight: 10 }} />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.buttonArea}>
                                <Pressable style={styles.loginButton}
                                    onPress={async () => {
                                        try {
                                            setLoading(true);

                                            const loginDetails = {
                                                email: getEmail,
                                                password: getPassword,
                                            };

                                            const loginJSON = JSON.stringify(loginDetails);

                                            const response = await fetch(PUBLIC_URL + "/Expenzo/SignIn", {
                                                method: "POST",
                                                body: loginJSON,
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

                                                    try {
                                                        setEmail("");
                                                        setPassword("");

                                                        const jsonValue = await AsyncStorage.getItem('userData');
                                                        if (jsonValue != null) {
                                                            await AsyncStorage.mergeItem('userData', JSON.stringify(json.loggedUser));
                                                            console.log("marge one");
                                                        } else {
                                                            await AsyncStorage.setItem('userData', JSON.stringify(json.loggedUser));
                                                            console.log("new one");
                                                        }
                                                        setTimeout(async () => {
                                                            const userValue=await AsyncStorage.getItem('userData');
                                                            if(userValue!=null){
                                                            navigator.navigate("Home");
                                                            }
                                                           
                                                        }, 1000);

                                                    } catch (error) {
                                                        console.error("Error reading data", error);
                                                    }
                                                } else {
                                                    Dialog.show({
                                                        type: ALERT_TYPE.WARNING,
                                                        title: json.title || "Warning",
                                                        textBody: json.message || "Login failed",
                                                        autoClose: 1000,
                                                    });
                                                }
                                            } else {
                                                Dialog.show({
                                                    type: ALERT_TYPE.DANGER,
                                                    title: "Error",
                                                    textBody: "Something went wrong. Please try again.",
                                                    autoClose: 1000,
                                                });
                                            }
                                        } catch {
                                            Dialog.show({
                                                type: ALERT_TYPE.DANGER,
                                                title: "Network Error",
                                                textBody: "Somthing Went to Worng.. Login Failed ....",
                                                autoClose: 500,
                                            });
                                        } finally {
                                            setLoading(false);
                                        }
                                    }}
                                >
                                    <Text style={styles.loginButtonText}>Login Now</Text>
                                </Pressable>
                                <Modal isVisible={isLoading} animationIn="fadeIn" animationOut="fadeOut">
                                    <View style={styles.loadingModal}>
                                        <ActivityIndicator size="large" color="#fff" />
                                        <Text style={styles.loadingText}>Signing you in...</Text>
                                    </View>
                                </Modal>
                            </View>

                            <View style={styles.buttonArea2}>
                                <Pressable style={styles.newButton}>
                                    <Text style={styles.newButtonText} onPress={() => { navigator.navigate("SignUp") }}>Create New Account</Text>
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

    area: {
        flex: 1,
        backgroundColor: '#ffffff',
        justifyContent: "center",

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
        color: "#f0f0f0ff",
        fontSize: 20,
    },

    appname: {
        alignItems: "center",
        marginBottom: 35,
    },

    appTitle: {
        fontWeight: "bold",
        textTransform: 'uppercase',
        color: "#2d2d35",
        fontSize: 50,
        marginBottom: 10,
    },

    appSubtitle: {
        fontWeight: "bold",
        color: "#005b9cff",
        fontStyle: "italic",
        fontSize: 18,
        marginBottom: 20,
    },

    inputContainer: {
        marginBottom: 20,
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
        marginTop: 6,
        marginBottom: 6,
    },

    buttonArea2: {
        marginTop: 6,
    },

    loginButton: {
        flex: 0.5,
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#005b9cff",
        backgroundColor: "#005b9cff",
    },

    loginButtonText: {
        color: "#f5f5f5ee",
        fontStyle: "normal",
        fontWeight: "bold",
        fontSize: 20,
    },

    newButton: {
        flex: 0.5,
        paddingVertical: 12,
        borderRadius: 16,
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#005b9cff",
    },

    newButtonText: {
        color: "#005b9cff",
        fontStyle: "normal",
        fontWeight: "bold",
        fontSize: 20,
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
});