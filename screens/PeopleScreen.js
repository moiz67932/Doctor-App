import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    FlatList,
    Modal,
    TextInput,
    Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const initialPeople = [
    {
        id: 'GHU234',
        name: 'Sofia Smith',
        location: 'Michigan, USA',
        date: 'June, 14',
        avatar: require('../assets/images/Logo.png'),
    },
    {
        id: 'GHU234',
        name: 'Sofia Smith',
        location: 'Michigan, USA',
        date: 'June, 14',
        avatar: require('../assets/images/Logo.png'),
    },
];

export default function PeopleScreen({ navigation }) {
    const [selectedTab, setSelectedTab] = useState('active');
    const [searchText, setSearchText] = useState('');
    const [filterVisible, setFilterVisible] = useState(false);

    const filteredPeople = initialPeople.filter((person) =>
        person.name.toLowerCase().includes(searchText.trim().toLowerCase())
    );

    const renderPerson = ({ item }) => (
        <View style={styles.card}>
            <Image source={item.avatar} style={styles.avatar} />
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.subText}>ID: {item.id}</Text>
                <Text style={styles.subText}>{item.location}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ClientProfileScreen')}>
                    <Text style={styles.buttonText}>View Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>{selectedTab === 'active' ? 'Consultation Room' : 'Session Summary'}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search by ID"
                    value={searchText}
                    onChangeText={setSearchText}
                />
                <TouchableOpacity onPress={() => setFilterVisible(true)}>
                    <Ionicons name="options-outline" size={24} color="#2B2E4A" />
                </TouchableOpacity>
            </View>
            <View style={styles.tabRow}>
                {['active', 'previous'].map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tabButton, selectedTab === tab && styles.tabButtonActive]}
                        onPress={() => setSelectedTab(tab)}
                    >
                        <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            <FlatList
                data={filteredPeople}
                keyExtractor={(item) => item.id}
                renderItem={renderPerson}
                showsVerticalScrollIndicator={false}
            />
            <Modal
                visible={filterVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setFilterVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalBackdrop}
                    activeOpacity={1}
                    onPress={() => setFilterVisible(false)}
                >
                    <View style={styles.modalContent}>
                        {['ID', 'Date', 'Basic Plan', 'Full-Support Plan', 'One-Time Session'].map((filter) => (
                            <TouchableOpacity key={filter} style={styles.filterOption}>
                                <Text style={styles.filterText}>{filter}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </TouchableOpacity>
            </Modal>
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
        marginTop: 80,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        backgroundColor: '#F1F5F7',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 40,
        fontSize: 15,
        color: '#2B2E4A',
    },
    tabRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 16,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 8,
        marginHorizontal: 4,
        borderRadius: 12,
        backgroundColor: '#F1F5F7',
        alignItems: 'center',
    },
    tabButtonActive: {
        backgroundColor: '#A8D8E4',
    },
    tabText: {
        fontSize: 14,
        color: '#7D8CAE',
        fontWeight: '500',
    },
    tabTextActive: {
        color: '#2B2E4A',
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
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
    buttonContainer: {
        flexDirection: 'row',
    },
    button: {
        backgroundColor: '#ffffff',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#92c7cf',
        marginLeft: 8,
    },
    buttonText: {
        fontSize: 12,
        color: '#92c7cf',
        fontWeight: '500',
    },
    modalBackdrop: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 32,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    filterOption: {
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderColor: '#E9EDF2',
    },
    filterText: {
        fontSize: 16,
        color: '#2B2E4A',
        textAlign: 'center',
    },
});
