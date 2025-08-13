import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    FlatList,
    SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

/*
 * UpcomingSessionsScreen renders a scrollable list of upcoming
 * sessions.  Each card follows the design from the provided mockup:
 * the client's avatar appears on the left; their name, ID and
 * session start time appear centrally; a button linking to the
 * consultation room appears on the right.  A custom header with a
 * back arrow allows the user to return to the dashboard.
 */
const sessions = [
    {
        id: 'PSY2676',
        name: 'Emma Smith',
        startTime: '12:00 pm',
        //avatar: require('../assets/emma.png'),
    },
    {
        id: 'PSY2676',
        name: 'Emma Smith',
        startTime: '12:00 pm',
        //avatar: require('../assets/emma.png'),
    },
    {
        id: 'PSY2676',
        name: 'Emma Smith',
        startTime: '12:00 pm',
        //avatar: require('../assets/emma.png'),
    },
    {
        id: 'PSY2676',
        name: 'Emma Smith',
        startTime: '12:00 pm',
        //avatar: require('../assets/emma.png'),
    },
];

export default function UpcomingSessionsScreen() {
    const navigation = useNavigation();

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image source={item.avatar} style={styles.avatar} />
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.subText}>ID: {item.id}</Text>
                <Text style={styles.subText}>Starts: {item.startTime}</Text>
            </View>
            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Consultation Room</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.navigate('DashboardScreen')}>
                    <Ionicons name="chevron-back" size={28} color="#2B2E4A" />
                </TouchableOpacity>
                <Text style={styles.header}>Upcoming Sessions</Text>
                <View style={{ width: 28 }} />
            </View>
            <FlatList
                data={sessions}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 24 }}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FCFD',
        paddingHorizontal: 16,
    },
    headerRow: {
        top: 40,


        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
    },
    header: {
        top: 20,

        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
        textAlign: 'center',
    },
    card: {
        top: 80,
        backgroundColor: '#E4F5F7',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginBottom: 16,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 12,
    },
    infoContainer: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2B2E4A',
    },
    subText: {
        fontSize: 13,
        color: '#7D8CAE',
        marginTop: 2,
    },
    button: {

        backgroundColor: '#ffffff',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#92c7cf',
    },
    buttonText: {
        fontSize: 12,
        color: '#92c7cf',
        fontWeight: '500',
    },
});
