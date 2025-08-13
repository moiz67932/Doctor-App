import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const SplashScreen = ({ navigation }) => {
    useEffect(() => {
        // Redirect to the next screen after 3 seconds
        setTimeout(() => {
            navigation.navigate('Onboarding1');
        }, 2000);
    }, []);

    return (
        <View style={styles.container}>
            <Image source={require('../assets/images/Logo.png')} style={styles.logo} />
            <Text style={styles.text}>ThePsy</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    text: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default SplashScreen;
