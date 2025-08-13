import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableWithoutFeedback, Keyboard, Image, TouchableOpacity, Alert } from 'react-native';

const ForgotPasswordScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');

    const logoColor = '#87ceeb';

    const isFormValid = email !== '' && /\S+@\S+\.\S+/.test(email); // Validate if email is filled and in the correct format

    const handleSubmit = () => {
        if (!isFormValid) {
            Alert.alert('Invalid Email', 'Please enter a valid email address.');
            return;
        }
        Alert.alert('Password Reset', 'A password reset link has been sent to your email.', [
            { text: 'OK', onPress: () => navigation.navigate('PasswordResetScreen') }, // Redirect to Login screen after clicking OK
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

                    <Text style={styles.title}>Forgot Password?</Text>
                    <Text style={styles.subtitle}>Enter your email address to receive a password reset link.</Text>

                    {/* Email Input Field */}
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={[styles.input, styles.emailInput]}
                        keyboardType="email-address"
                        placeholder="example@gmail.com"
                        value={email}
                        onChangeText={setEmail}
                    />

                    {/* Submit Button (Styled TouchableOpacity) */}
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: isFormValid ? logoColor : '#d3d3d3' }]}
                        onPress={handleSubmit}
                        disabled={!isFormValid}
                    >
                        <Text style={styles.buttonText}>Submit</Text>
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

        top: -140,
        width: 180,
        height: 180,
        marginBottom: 80, // Adjust size as needed
    },
    title: {
        top: -200,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 50,
    },
    subtitle: {
        top: -210,
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
        width: '70%',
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
    emailInput: {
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

export default ForgotPasswordScreen;
