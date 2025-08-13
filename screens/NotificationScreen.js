import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    SafeAreaView,
    Modal,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';


export default function NotificationScreen({ navigation }) {
    const notifications = [
        {
            id: '1',
            avatar: require('../assets/images/Logo.png'),
            content: 'Your session has been rescheduled to 25th July, 10 am.',
            time: '1m ago',
            unread: true,
        },
        {
            id: '2',
            avatar: require('../assets/images/Logo.png'),
            content: 'Your session will start within one hour. Check into the consultation room.',
            time: '1m ago',
            unread: true,
        },
        {
            id: '3',
            avatar: require('../assets/images/Logo.png'),
            content: 'Mary Smith updated her PHQ-9 report.',
            time: '1m ago',
            unread: true,
        },
        {
            id: '4',
            avatar: require('../assets/images/Logo.png'),
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            time: '1m ago',
            unread: true,
        },
    ];

    const [activeTab, setActiveTab] = useState('notifications');
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [notificationList, setNotificationList] = useState(notifications);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            setActiveTab('notifications');
        });
        return unsubscribe;
    }, [navigation]);

    const openModal = (notif) => {
        setSelectedNotification(notif);
        setModalVisible(true);
        markAsRead(notif.id);
    };

    const markAsRead = (id) => {
        setNotificationList((prevList) =>
            prevList.map((notif) =>
                notif.id === id ? { ...notif, unread: false } : notif
            )
        );
    };

    const handleFooterPress = (tab) => {
        setActiveTab(tab);
        if (tab === 'messages') {
            navigation.navigate('MessagingScreen', { screen: 'MessagingScreen' });
        } else if (tab === 'notifications') {
            navigation.navigate('NotificationScreen', { screen: 'NotificationScreen' });
        } else if (tab === 'home') {
            navigation.navigate('DashboardScreen', { screen: 'DashboardScreen' });
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ transform: [{ translateY: 20 }] }}>
                <Text style={styles.header}>Notifications</Text>
            </View>
            {notificationList.map((notif) => (
                <TouchableOpacity
                    key={notif.id}
                    style={styles.row}
                    onPress={() => openModal(notif)}
                >
                    <Image source={notif.avatar} style={styles.avatar} />
                    <View style={{ flex: 1 }}>
                        <Text style={styles.content}>{notif.content}</Text>
                        <Text style={styles.time}>{notif.time}</Text>
                    </View>
                    {notif.unread && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>2</Text>
                        </View>
                    )}
                </TouchableOpacity>
            ))}
            {/* Modal for notification content */}
            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalBackdrop}
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalHeader}>Notification</Text>
                        <Text style={styles.modalText}>{selectedNotification?.content}</Text>
                    </View>
                </TouchableOpacity>
            </Modal>
            {/* Footer */}
            <View style={styles.footer}>
                {[{ name: 'home', icon: 'home-outline' }, { name: 'profile', icon: 'person-outline' }, { name: 'messages', icon: 'chatbox-ellipses-outline' }, { name: 'notifications', icon: 'notifications-outline' }].map((tab, index) => (
                    <TouchableOpacity key={index} style={styles.footerIconWrapper} onPress={() => handleFooterPress(tab.name)}>
                        <View style={[
                            styles.iconContainer,
                            activeTab === tab.name ? styles.activeTab : styles.inactiveTab
                        ]}>
                            <Ionicons
                                name={tab.icon}
                                size={32}
                                color={activeTab === tab.name ? '#fff' : '#6e6e6e'}
                            />
                        </View>
                    </TouchableOpacity>
                ))}
            </View>
        </SafeAreaView>
    );
}



const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FCFD', paddingHorizontal: 0 },
    header: { marginTop: 50, fontSize: 22, fontWeight: '600', color: '#2B2E4A', textAlign: 'center', marginVertical: 20 },
    row: {
        top: 20,

        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        marginHorizontal: 16,
        marginBottom: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
    content: { fontSize: 15, fontWeight: '600', color: '#2B2E4A' },
    time: { fontSize: 13, color: '#7D8CAE', marginTop: 2 },
    badge: {
        backgroundColor: '#f84135',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginLeft: 8,
    },
    badgeText: { fontSize: 12, color: '#ffffff', fontWeight: '600' },
    modalBackdrop: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 32,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
    },
    modalHeader: { fontSize: 18, fontWeight: '600', color: '#2B2E4A', marginBottom: 12 },
    modalText: { fontSize: 16, color: '#2B2E4A', textAlign: 'center' },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#fff',
        paddingVertical: 20, // increased height
        borderTopWidth: 1,
        borderColor: '#eee',
        position: 'absolute',
        bottom: 0,
        width: '100%'
    },
    footerIconWrapper: { alignItems: 'center' },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeTab: {
        backgroundColor: '#87ceeb',
        borderColor: '#fff',
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    inactiveTab: {
        backgroundColor: '#fff',
        borderColor: '#fff',
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
});