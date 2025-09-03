import { StatusBar } from 'expo-status-bar';
import Modal from 'react-native-modal';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ALERT_TYPE, AlertNotificationRoot, Dialog, Toast } from 'react-native-alert-notification';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useNavigation } from '@react-navigation/native';
import { RootParamList } from '../../App';


type SignUpNavigationProps = NativeStackNavigationProp<RootParamList, "SignUp">;

const PUBLIC_URL = "https://86b81d2e283a.ngrok-free.app";

export default function SignUpScreen() {

    const navigator = useNavigation<SignUpNavigationProps>();

    const [getFName, setFName] = React.useState("");
    const [getLName, setLName] = React.useState("");
    const [getUsername, setUsername] = React.useState("");
    const [getEmail, setEmail] = React.useState("");
    const [getCPassword, setCPassword] = React.useState("");
    const [getPassword, setPassword] = React.useState("");
    const [showPassword, setShowPassword] = React.useState(false);
    const [showCPassword, setShowCPassword] = React.useState(false);
    const [isLoading, setLoading] = React.useState(false);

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
                                    source={require("../../assets/icon.png")} />
                            </View>

                            <View style={styles.appname}>
                                <Text style={styles.appTitle}>EXPENZO</Text>
                                <Text style={styles.imageText}>Create New Account</Text>
                                <Text style={styles.appSubtitle}>Fill in the information below to create your Account.</Text>
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>First Name:</Text>
                                <TextInput placeholder='Enter Your First Name' inputMode='text' keyboardType='default' style={styles.input} onChangeText={setFName} value={getFName} />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Last Name:</Text>
                                <TextInput placeholder='Enter Your First Name' inputMode='text' keyboardType='default' style={styles.input} onChangeText={setLName} value={getLName} />
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Username</Text>
                                <TextInput placeholder='Enter Your Username' inputMode='text' keyboardType='default' style={styles.input} onChangeText={setUsername} value={getUsername} />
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

                            <View style={styles.inputContainer}>
                                <Text style={styles.inputLabel}>Confirm Password :</Text>
                                <View style={styles.passwordWrapper}>
                                    <TextInput placeholder='Enter Your Confirm Password' style={styles.passInput} secureTextEntry={!showCPassword} onChangeText={setCPassword} value={getCPassword} />
                                    <TouchableOpacity onPress={() => setShowCPassword(!showCPassword)}>
                                        <Ionicons name={showCPassword ? "eye-off" : "eye"} size={22} color="#555" style={{ marginRight: 10 }} />
                                    </TouchableOpacity>
                                </View>
                            </View>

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
                                                password: getPassword,
                                                cpassword: getCPassword,
                                            };

                                            const signInJSON = JSON.stringify(signUpObject);

                                            const response = await fetch(PUBLIC_URL + "/Expenzo/SignUp", {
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
                                                        title: "Success",
                                                        textBody: "Your account has been created successfully!",
                                                        autoClose: 1000,
                                                    });

                                                    setFName("");
                                                    setLName("");
                                                    setUsername("");
                                                    setEmail("");
                                                    setPassword("");
                                                    setCPassword("");

                                                    setTimeout(() => {
                                                        navigator.navigate("Login");
                                                    }, 1200);


                                                } else {
                                                    Dialog.show({
                                                        type: ALERT_TYPE.DANGER,
                                                        title: json.title || "Sign Up Failed",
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
                                    }}>SignUp Now</Text>

                                </Pressable>
                                <Modal isVisible={isLoading} animationIn="fadeIn" animationOut="fadeOut">
                                    <View style={styles.loadingModal}>
                                        <ActivityIndicator size="large" color="#fff" />
                                        <Text style={styles.loadingText}>Creating your Account...</Text>
                                    </View>
                                </Modal>

                                <Pressable style={styles.newButton}>
                                    <Text style={styles.newButtonText} onPress={() => { navigator.navigate("Login") }}>Login Now</Text>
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
        width: 85,
        height: 85,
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
        textTransform: 'uppercase',
        color: "#2d2d35",
        fontSize: 30,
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
        marginBottom: 15,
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
        marginTop: 6,
        marginBottom: 6,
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
        flex: 0.45,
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
    }
});
