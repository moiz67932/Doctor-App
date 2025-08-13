import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableWithoutFeedback, Keyboard, Image, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';

const PasswordResetScreen = ({ navigation }) => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const logoColor = '#87ceeb';


    const handleSubmit = () => {
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match.');
            return;
        }

        // If passwords match, show success alert and navigate to Login screen
        Alert.alert('Password Reset Successful', 'Your password has been successfully reset.', [
            { text: 'OK', onPress: () => navigation.navigate('Login') }, // Redirect to Login screen after clicking OK
        ]);
    };

    return (

        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                <View style={styles.container}>
                    {/* Back Button */}
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Image
                            source={require('../assets/images/Back_Button.png')} // Replace with your image path
                            style={styles.backImage}
                        />
                    </TouchableOpacity>

                    {/* Logo at the top */}
                    <Image source={require('../assets/images/Logo.png')} style={styles.logo} />

                    <Text style={styles.title}>Reset Password</Text>
                    <Text style={styles.subtitle}>Enter your new password below to reset your password.</Text>

                    {/* Password Input Field */}
                    <Text style={styles.label}>New Password</Text>
                    <TextInput
                        style={[styles.input, styles.passwordInput]}
                        secureTextEntry
                        placeholder="Enter new password"
                        value={password}
                        onChangeText={setPassword}
                    />

                    {/* Confirm Password Input Field */}
                    <Text style={styles.label}>Confirm Password</Text>
                    <TextInput
                        style={[styles.input, styles.passwordInput]}
                        secureTextEntry
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    />

                    {/* Submit Button (Styled TouchableOpacity) */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: password && confirmPassword ? logoColor : '#d3d3d3' }]}
                        onPress={handleSubmit}
                        disabled={!password || !confirmPassword}
                    >
                        <Text style={styles.buttonText}>Reset Password</Text>
                    </TouchableOpacity>
                </View>
            </TouchableWithoutFeedback>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    backButton: {
        position: 'absolute',
        left: 20,
        top: 90,
        padding: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 30,
        zIndex: 100,
        xIndex: 15,
        yindex: 15,
    },
    backImage: {
        width: 20,
        height: 20,
        resizeMode: 'contain',

    },
    logo: {

        top: -90,
        width: 180,
        height: 180,
        marginBottom: 80, // Adjust size as needed
    },
    title: {
        top: -180,
        fontSize: 24,
        fontWeight: 'bold',
        alignItems: 'center',
        aligntext: 'center',
        marginBottom: 50,
    },
    subtitle: {

        top: -210,
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',  // Center the subtitle
        width: '70%',  // Limit the width to wrap text
        lineHeight: 20,
    },
    label: {
        top: -180,
        left: 25,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#87ceeb',
        alignSelf: 'flex-start',
        marginBottom: 5,
    },
    input: {
        top: -160,
        width: '100%',
        height: 50,
        borderWidth: 1,
        borderColor: '#dcdcdc',
        borderRadius: 10,
        paddingHorizontal: 15,
        marginBottom: 15,
        backgroundColor: '#f9f9f9',
        opacity: 0.6,
    },
    passwordInput: {
        top: -180,
        width: '90%',
    },
    button: {
        top: -180,
        width: '80%',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default PasswordResetScreen;
