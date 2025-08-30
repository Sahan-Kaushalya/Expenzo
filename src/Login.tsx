import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    return (
        <KeyboardAvoidingView style={{ flex: 1 }}
            behavior={Platform.OS === 'android' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'android' ? 10 : 0}
        >
            <AlertNotificationRoot>
                <SafeAreaView style={styles.container}>
                    <View style={styles.container}>
                        <Text>Open up App.tsx to start working on your app!</Text>
                        <StatusBar style="auto" />
                    </View>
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
});
