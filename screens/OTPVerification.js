import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableWithoutFeedback, Keyboard, Image, TouchableOpacity, Alert } from 'react-native';

const OTPVerificationScreen = ({ navigation }) => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(60);
    const [isResendEnabled, setIsResendEnabled] = useState(false); // Track whether the resend button is enabled
    const [focusedIndex, setFocusedIndex] = useState(null);

    const logoColor = '#87ceeb';

    // Timer logic
    useEffect(() => {
        if (timer === 0) {
            setIsResendEnabled(true); // Enable resend button when timer reaches 0
            return;
        }

        const interval = setInterval(() => {
            setTimer((prevTimer) => prevTimer - 1);
        }, 1000);

        return () => clearInterval(interval); // Clear the interval when the component unmounts
    }, [timer]);

    // Logic for enabling the Verify button
    const isFormValid = otp.every(digit => digit !== ''); // Check if all OTP fields are filled

    const handleOtpChange = (text, index) => {
        const updatedOtp = [...otp];
        updatedOtp[index] = text;
        setOtp(updatedOtp);

        if (text !== '') {
            if (index < 3) {
                // Automatically move to the next box
                focusNextField(index);
            }
        } else if (text === '') {
            if (index > 0) {
                // Go to the previous box if backspace is pressed
                focusPreviousField(index);
            }
        }
    };

    const focusNextField = (index) => {
        if (index < otp.length - 1) {
            textInputs[index + 1].focus();
        }
    };

    const focusPreviousField = (index) => {
        if (index > 0) {
            textInputs[index - 1].focus();
        }
    };

    const textInputs = []; // To reference TextInput elements for focus management

    const handleVerify = () => {
        const otpCode = otp.join('');
        console.log('OTP Code:', otpCode);

        // Show the alert when the Verify button is clicked
        Alert.alert('Logged in Successfully', 'You have successfully logged in!', [
            { text: 'OK', onPress: () => navigation.navigate('DashboardScreen') }, // Redirect to Login screen after clicking OK
        ]);
    };

    const handleResendOtp = () => {
        setTimer(60); // Reset the timer to 60 seconds
        setIsResendEnabled(false); // Disable the resend button until the timer reaches 0
        // Add OTP resend logic here
    };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                <View style={styles.container}>
                    {/* Back Button */}
                    <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backButton}>
                        <Image
                            source={require('../assets/images/Back_Button.png')} // Replace with your image path
                            style={styles.backImage}
                        />
                    </TouchableOpacity>

                    {/* Logo at the top */}
                    <Image source={require('../assets/images/Logo.png')} style={styles.logo} />

                    <Text style={styles.title}>OTP Verification</Text>
                    <Text style={styles.subtitle}>Enter the verification code sent to your phone number and email address.</Text>

                    {/* OTP Input Fields */}
                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                style={[
                                    styles.otpBox,
                                    {
                                        borderColor: focusedIndex === index ? logoColor : '#ccc', // Change border color on focus
                                    },
                                ]}
                                keyboardType="numeric"
                                maxLength={1}
                                value={digit}
                                onChangeText={(text) => handleOtpChange(text, index)}
                                onFocus={() => setFocusedIndex(index)} // Set focused field index
                                onBlur={() => setFocusedIndex(null)} // Reset focused field index when blur
                                ref={(input) => textInputs[index] = input} // Reference for focus management
                            />
                        ))}
                    </View>

                    {/* Verify Button (Styled TouchableOpacity) */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: isFormValid ? '#87ceeb' : '#d3d3d3' }]}
                        onPress={handleVerify}
                        disabled={!isFormValid}
                    >
                        <Text style={styles.buttonText}>Verify</Text>
                    </TouchableOpacity>

                    {/* Timer */}
                    <Text style={styles.timerText}>
                        Resend OTP in {timer}s a
                    </Text>

                    {/* Resend OTP Button (Styled TouchableOpacity) */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: isResendEnabled ? '#87ceeb' : '#d3d3d3' }]}
                        onPress={handleResendOtp}
                        disabled={!isResendEnabled} // Disable the button until the timer reaches 0
                    >
                        <Text style={styles.buttonText}>Resend OTP</Text>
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
        top: 80,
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
    backText: {
        width: 100,
        height: 100,
        fontSize: 24,
        color: '#333',
    },
    logo: {
        top: -110,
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
    otpContainer: {

        top: -180,
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '70%',
        marginBottom: 20,
    },
    otpBox: {
        width: 55,
        height: 55,
        borderWidth: 2,
        borderRadius: 10,
        textAlign: 'center',
        fontSize: 22,
    },
    timerText: {
        top: -165,
        color: 'black',
        marginTop: 10,
    },
    button: {
        top: -160,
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

export default OTPVerificationScreen;
