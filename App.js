import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
    StyleSheet,
    Text,
    View,
    Button,
    Alert,
    Platform,
    NativeModules,
} from 'react-native';
import { goWithStyle } from '@pngme/react-native-sms-pngme-android';

export default function App() {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Log immediate and delayed so you can see if native modules register slightly later
        console.log(
            'react-native NativeModules keys (immediate):',
            Object.keys(NativeModules || {})
        );
        const t = setTimeout(() => {
            console.log(
                'react-native NativeModules keys (after 500ms):',
                Object.keys(NativeModules || {})
            );
        }, 500);
        return () => clearTimeout(t);
    }, []);

    const handlePress = async () => {
        if (loading) return;

        if (Platform.OS !== 'android') {
            Alert.alert('Platform Error', 'This SDK only works on Android.');
            return;
        }

        // Basic check for native module presence before calling
        const sdkModule = NativeModules?.SDKWrapper;
        if (!sdkModule) {
            Alert.alert(
                'Native Module Missing',
                'SDKWrapper native module was not found. Make sure you installed the native SDK, rebuilt the app (or created a custom dev client), and that the package is properly linked.\n\nIf you are using Expo Managed workflow you need a custom dev client / prebuilt native integration.'
            );
            console.warn(
                'SDKWrapper native module not found. Available NativeModules:',
                Object.keys(NativeModules || {})
            );
            return;
        }

        setLoading(true);

        try {
            await goWithStyle(
                {
                    clientKey:
                        'b4de2cc20ff6f0266f2e1cb9fdd840a365c26cfda4cca49fc1c49c2a9255ed9c',
                    companyName: 'Your Company Name',
                    externalId: 'unique-user-id',
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john.doe@example.com',
                    phoneNumber: '254734567890',
                },
                {  primaryColor: '#007AFF',
                    backgroundColor: '#FFFFFF',
                    textColor: '#000000',
                    buttonBackgroundColor: '#007AFF',
                    buttonTextColor: '#FFFFFF',
                    titleTextSize: 18,
                    bodyTextSize: 14,
                    buttonTextSize: 16,
                    customTitle: 'Custom Permission Title',
                    customSmsDescription: 'We need access to your SMS to provide better services.',
                    customPrivacyDescription: 'Your privacy is important to us.',
                    customButtonText: 'Grant Permission',
                    buttonCornerRadius: 8,
                    buttonElevation: 4,
                    privacyPolicyUrl: 'https://yourcompany.com/privacy',
                    eulaUrl: 'https://yourcompany.com/terms'}
            );

            Alert.alert('Success', 'SDK function executed without crashing.');
        } catch (e) {
            const message = e?.message ?? String(e);
            console.error('SDK call failed:', e);

            // Detect the common Android UI-thread error and provide actionable advice
            if (/ui thread|UI thread|Must be called on the UI thread/i.test(message)) {
                Alert.alert(
                    'SDK Error: UI thread required',
                    'The native SDK attempted a UI operation from a background thread. This must be fixed in the native module (run UI code on the Android main thread). Suggestion for native authors:\n\n• Wrap UI work in activity.runOnUiThread(...) or UiThreadUtil.runOnUiThread(...)\n• Use getCurrentActivity() when starting activities\n\nCheck Android Logcat for the full native stacktrace.'
                );
            } else if (/Activity.*does not exist|No current activity/i.test(message)) {
                Alert.alert(
                    'SDK Error: No current activity',
                    'The native SDK could not find a valid Activity. Ensure you call from a mounted React Native screen and that the native module uses getCurrentActivity().'
                );
            } else {
                Alert.alert('SDK function failed', message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={{ marginBottom: 16 }}>SDK Tester App</Text>
            <Button title={loading ? 'Running...' : 'Test Pngme SDK'} onPress={handlePress} disabled={loading} />
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
    },
});
