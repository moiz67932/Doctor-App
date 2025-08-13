

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import Checkbox from 'expo-checkbox'; // ✅ Expo-compatible checkbox

const SignUpScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [license, setLicense] = useState('');
    const [password, setPassword] = useState('');
    const [agree, setAgree] = useState(false);

    // ✅ Validation functions
    const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);
    const isValidPassword = (password) => password.length >= 6;

    const isFormValid =
        name.trim() !== '' &&
        isValidEmail(email) &&
        phone.trim() !== '' &&
        license.trim() !== '' &&
        isValidPassword(password) &&
        agree;

    const handleSignUp = () => {
        if (!isValidEmail(email)) {
            Alert.alert('Invalid Email', 'Please enter a valid email address.');
            return;
        }
        if (!isValidPassword(password)) {
            Alert.alert('Weak Password', 'Password must be at least 6 characters long.');
            return;
        }
        Alert.alert('Success', 'Signed Up Successfully!');
        // Add API call logic here
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // Adjust behavior for iOS and Android
        >
            <ScrollView contentContainerStyle={styles.scrollViewContainer}>
                {/* Logo */}
                <Image
                    source={require('../assets/images/Logo.png')}
                    style={styles.logo}
                />

                {/* Title */}
                <Text style={styles.title}>Sign Up</Text>

                {/* Name */}
                <Text style={styles.label}>Name</Text>
                <TextInput style={styles.input} placeholder="e.g John Smith" value={name} onChangeText={setName} />

                {/* Email */}
                <Text style={styles.label}>Email</Text>
                <TextInput style={styles.input} placeholder="example@gmail.com" keyboardType="email-address" value={email} onChangeText={setEmail} />

                {/* Phone */}
                <Text style={styles.label}>Phone Number</Text>
                <TextInput style={styles.input} placeholder="+49" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

                {/* License */}
                <Text style={styles.label}>License No.</Text>
                <TextInput style={styles.input} placeholder="e.g. MD-1234-01" value={license} onChangeText={setLicense} />

                {/* Password */}
                <Text style={styles.label}>Password</Text>
                <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

                {/* Checkbox */}
                <View style={styles.checkboxContainer}>
                    <Checkbox value={agree} onValueChange={setAgree} color={agree ? '#87ceeb' : undefined} />
                    <Text style={[styles.checkboxText, styles.label]}>
                        Agree to <Text style={styles.link}>terms & conditions</Text>
                    </Text>
                </View>

                {/* Sign Up Button */}
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: isFormValid ? '#87ceeb' : '#d3d3d3' }]}
                    onPress={handleSignUp}
                    disabled={!isFormValid}
                >
                    <Text style={styles.buttonText}>Sign Up</Text>
                </TouchableOpacity>

                {/* Login Link */}
                <View style={styles.bottomTextContainer}>
                    <Text style={styles.bottomText}>
                        Already have an account?{' '}
                        <Text
                            style={styles.link}
                            onPress={() => navigation.navigate('Login')}>
                            Log In a
                        </Text>
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollViewContainer: {
        flexGrow: 1,
        alignItems: 'center',
        padding: 20,
    },
    logo: {
        width: 220,
        height: 220,
        marginBottom: 10,
        resizeMode: 'contain',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#000',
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
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    checkboxText: {
        marginLeft: 8,
        fontSize: 14,
    },
    link: {
        color: '#8b5cf6', // Purple color for terms & log in link
        fontWeight: 'bold',
        alignSelf: 'flex-start', // ✅ Align to left
        marginBottom: 5,
        marginLeft: 8,
    },
    button: {
        width: '100%',
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    bottomTextContainer: {
        width: '100%',
        alignItems: 'center', // Ensures the text is centered
    },
    bottomText: {
        fontSize: 14,
        color: '#555',
        textAlign: 'center', // Ensure the text is centered
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#87ceeb', // ✅ Same as logo color
        alignSelf: 'flex-start', // ✅ Align to left
        marginBottom: 5,

    },
});

export default SignUpScreen;
