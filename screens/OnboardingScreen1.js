import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const OnboardingScreen1 = ({ navigation }) => {
    return (
        <View style={styles.container}>
            {/* Logo */}
            <Image
                source={require('../assets/images/Logo.png')} // Replace with your logo path
                style={styles.logo}
            />

            {/* Main Illustration */}
            <Image
                source={require('../assets/images/OBS1.png')} // Replace with your onboarding image
                style={styles.illustration}
            />

            {/* Title */}
            <Text style={styles.title}>Stay Connected, Your Way</Text>

            {/* Description */}
            <Text style={styles.description}>
                Chat, voice, or video — choose how you communicate with clients. Seamless, secure, and flexible support at your fingertips.
            </Text>

            {/* Pagination Dots */}
            <View style={styles.pagination}>
                <View style={[styles.dot, styles.activeDot]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
            </View>



            {/* Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.skipText}>Skip

                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.nextButton} onPress={() => navigation.navigate('Onboarding2')}>
                    <Text style={styles.nextText}>➔</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        padding: 20,
        justifyContent: 'flex-start'
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        marginTop: 40,
        marginBottom: 20
    },
    illustration: {
        width: width * 0.7,
        height: height * 0.35,
        resizeMode: 'contain',
        marginVertical: 30
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        color: '#666',
        paddingHorizontal: 20,
        marginBottom: 40
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 30
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#d3d3d3',
        marginHorizontal: 4
    },
    activeDot: {
        backgroundColor: '#87ceeb'
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center', // ✅ Add alignment
        width: '100%',
        paddingHorizontal: 20 // ✅ Add some padding for spacing
    },
    skipButton: {
        backgroundColor: '#87ceeb',
        paddingVertical: 10,
        paddingHorizontal: 25,
        borderRadius: 20,
        alignItems: 'center', // ✅ Centers text
        alignItems: 'center' // ✅ Centers text
    },
    skipText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold'
    },
    nextButton: {
        width: 50,
        height: 50,
        borderWidth: 1,
        borderColor: '#87ceeb',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center'
    },
    nextText: {
        fontSize: 22,
        color: '#87ceeb'
    }
});

export default OnboardingScreen1;

