import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password.');
            return;
        }
    };

    return (
        <View style={styles.container}>
            {/* Logo */}
            <Image
                source={require('../assets/images/Logo.png')} // Replace with your logo
                style={styles.logo}
            />

            {/* Title */}
            <Text style={styles.title}>Log in</Text>

            {/* Email */}
            <TextInput
                style={styles.input}
                placeholder="example@gmail.com"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            {/* Password */}
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.forgotPasswordText} onPress={() => navigation.navigate('ForgotPasswordScreen')}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity
                style={styles.loginButton}
                onPress={() => {
                    if (!email || !password) {
                        Alert.alert('Error', 'Please enter both email and password.');
                    } else {
                        navigation.navigate('OTPVerificationScreen');
                    }
                }}
            >
                <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>


            {/* Sign up link */}
            <Text style={styles.signupText}>
                Don’t have an account?{' '}
                <Text style={styles.link} onPress={() => navigation.navigate('SignUp')}>
                    Sign up
                </Text>
            </Text>

            {/* Divider */}
            <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.orText}>   Or sign up with a</Text>
                <View style={styles.line} />
            </View>

            {/* Social Buttons */}
            <View style={styles.socialContainer}>
                <TouchableOpacity style={styles.socialButton}>
                    <Image source={require('../assets/images/phone-icon.jpeg')} style={styles.socialIcon} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                    <Image source={require('../assets/images/google-icon.png')} style={styles.socialIcon} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                    <Image source={require('../assets/images/mail-icon.png')} style={styles.socialIcon} />
                </TouchableOpacity>
            </View>
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        padding: 20
    },
    logo: {
        width: 200,
        height: 200,
        resizeMode: 'contain',
        marginTop: 40,
        marginBottom: 20
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20
    },
    forgotPasswordText: {
        top: -6,
        left: -70,
        fontSize: 14,
        color: '#8b5cf6', // Color for the link (can be customized)
        fontWeight: '600',
        marginBottom: 20, // Add some margin for spacing
    },

    input: {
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
    loginButton: {
        top: -20,
        width: '90%',
        backgroundColor: '#87ceeb',
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
        marginBottom: 15
    },
    loginText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    },
    signupText: {
        top: -20,
        fontSize: 14,
        color: '#555',
        marginBottom: 20
    },
    link: {
        color: '#87ceeb',
        fontWeight: '800'
    },
    dividerContainer: {
        top: -20,
        flexDirection: 'row',
        alignItems: 'center',
        width: '80%',
        marginVertical: 20
    },
    line: {
        width: '40%',
        flex: 1,
        height: 2,
        backgroundColor: '#dcdcdc'
    },
    orText: {
        marginHorizontal: 10,
        color: '#555'
    },
    socialContainer: {
        top: -20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '60%'
    },
    socialButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#dcdcdc',
        justifyContent: 'center',
        alignItems: 'center'
    },
    socialIcon: {
        width: 25,
        height: 25,
        resizeMode: 'contain'
    }
});

export default LoginScreen;
