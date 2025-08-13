import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Modal, Animated, Image } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const DashboardScreen = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('home');
    const [drawerVisible, setDrawerVisible] = useState(false);

    // Sync active tab with navigation state
    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            setActiveTab('home');
        });
        return unsubscribe;
    }, [navigation]);

    // Footer tab handler
    const handleFooterPress = (tab) => {
        if (tab === 'messages') {
            setActiveTab('messages');
            navigation.navigate('MessagingScreen', { screen: 'MessagingScreen' });
        }
        else if (tab === 'notifications') {
            setActiveTab('notifications');
            navigation.navigate('NotificationScreen', { screen: 'NotificationScreen' });
        }
        else if (tab === 'home') {
            setActiveTab('home');
            navigation.navigate('DashboardScreen', { screen: 'DashboardScreen' });
        }
        else if (tab === 'profile') {
            setActiveTab('profile');
            navigation.navigate('PeopleScreen', { screen: 'ProfileScreen' });
        }
    };

    // Stat card handler
    const handleStatPress = (type) => {
        if (type === 'calendar') {
            navigation.navigate('UpcomingSessionsScreen', { screen: 'UpcomingSessionsScreen' });
        } else if (type === 'messages') {
            navigation.navigate('MessagingScreen', { screen: 'MessagingScreen' });
        }
    };

    // Drawer options
    const drawerOptions = [
        { icon: 'person-outline', label: 'Profile' },
        { icon: 'wallet-outline', label: 'Earning' },
        { icon: 'calendar-outline', label: 'Availability' },
        { icon: 'settings-outline', label: 'Settings' },
        { icon: 'shield-outline', label: 'Terms and Conditions' },
    ];

    // Animation for drawer
    const [drawerAnim] = useState(new Animated.Value(width));

    React.useEffect(() => {
        if (drawerVisible) {
            Animated.timing(drawerAnim, {
                toValue: 0,
                duration: 200, // Reduced animation duration
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(drawerAnim, {
                toValue: width,
                duration: 200, // Reduced animation duration
                useNativeDriver: true,
            }).start();
        }
    }, [drawerVisible]);

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* Dim background when drawer is open */}
            <View style={{ flex: 1, opacity: drawerVisible ? 0.3 : 1 }}>
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }}>
                    {/* Blue Background */}
                    <View style={styles.blueBackground}>
                        <View style={styles.headerRow}>
                            <View style={styles.profileBlock}>
                                <View style={styles.profileCircle} />
                                <Text style={styles.welcomeText}>Hi, Dr. Emily</Text>
                                <Text style={styles.subText}>Hope you are doing well.</Text>
                            </View>
                            <TouchableOpacity style={{ top: -60, padding: 20 }} onPress={() => setDrawerVisible(true)}>
                                <Ionicons name="menu" size={38} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Floating White Card */}
                    <View style={styles.whiteCard}>
                        {/* Appointment */}
                        <View style={styles.appointmentCard}>
                            <View style={styles.appointmentRow}>
                                <View style={styles.imagePlaceholder} />
                                <View style={{ marginLeft: 10 }}>
                                    <Text style={styles.patientName}>Mary Smith</Text>
                                    <Text style={styles.condition}>Anxiety, Depression</Text>
                                </View>
                                <View style={styles.statusTag}>
                                    <Text style={styles.statusText}>UPCOMING</Text>
                                </View>
                            </View>
                            <View style={styles.appointmentFooter}>
                                <TouchableOpacity style={styles.roomButton}>
                                    <Text style={styles.roomButtonText}>Consultation Room</Text>
                                </TouchableOpacity>
                                <View style={styles.timeRow}>
                                    <FontAwesome name="clock-o" size={16} color="#000" style={{ marginRight: 3 }} />
                                    <Text style={styles.timeText}>10:30 am a</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Stats */}
                    <View style={styles.statsRow}>
                        <TouchableOpacity style={styles.statCard} onPress={() => handleStatPress('calendar')}>
                            <View style={{ position: 'absolute', top: 10, right: 10 }}>
                                <Ionicons name="calendar-outline" size={28} color="#87ceeb" />
                            </View>
                            <Text style={styles.statNumber}>4</Text>
                            <Text style={styles.statLabel}>Upcoming sessions</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.statCard} onPress={() => handleStatPress('messages')}>
                            <View style={{ position: 'absolute', top: 10, right: 10 }}>
                                <Ionicons name="mail-outline" size={28} color="#87ceeb" />
                            </View>
                            <Text style={styles.statNumber}>5</Text>
                            <Text style={styles.statLabel}>Unanswered Messages</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Today's Sessions */}
                    <View style={{ paddingHorizontal: 25, marginTop: 50 }}>
                        <Text style={styles.sectionTitle}>Today's Sessions</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
                            {[
                                { name: 'John Smith', emoji: '😟' },
                                { name: 'Sofia Bennet', emoji: '😕' },
                                { name: 'John Wheelers', emoji: '🙂' },
                            ].map((item, index) => (
                                <View key={index} style={styles.sessionCard}>
                                    <Image
                                        //source={require('../assets/images/OBS' + (index + 1) + '.png')}
                                        style={styles.sessionImage}
                                    />
                                    <Text style={styles.sessionName}>{item.name}</Text>
                                    <Text style={styles.sessionEmoji}>{item.emoji}</Text>
                                    <TouchableOpacity style={styles.viewProfileButton}>
                                        <Text style={styles.viewProfileText}>View Profile a</Text>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </ScrollView>
                    </View>

                    {/* Pending PHQ-9 Evaluation */}
                    <View style={styles.PHQ}>
                        <Text style={styles.sectionTitle1}>Pending PHQ-9 Evaluation</Text>
                        {[1, 2].map((item, index) => (
                            <View key={index} style={styles.pendingCard}>
                                <Image
                                    //source={require('../assets/images/OBS' + item + '.png')}
                                    style={styles.imagePlaceholderSmall}
                                />
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <Text style={styles.pendingName}>Chris Blake</Text>
                                    <Text style={styles.pendingDate}>Due: 7th July</Text>
                                </View>
                                <TouchableOpacity style={styles.reminderButton}>
                                    <Text style={styles.reminderText}>Send Reminder a</Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                        <TouchableOpacity>
                            <Text style={styles.loadMore}>Load More</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Weekly Stats */}
                    <View style={styles.chart}>
                        <Text style={styles.sectionTitle}>Weekly Session Statistic</Text>
                        <View style={styles.chartWrapper}>
                            {/* Y-axis */}
                            <View style={styles.yAxis}>
                                {[10, 8, 6, 4, 2, 0].map((num, index) => (
                                    <Text key={index} style={styles.yAxisText}>{num}</Text>
                                ))}
                            </View>
                            {/* Bars */}
                            <View style={styles.chartContainer}>
                                {[{ day: 'Sun', value: 3 }, { day: 'Mon', value: 5 }, { day: 'Tue', value: 7 }, { day: 'Wed', value: 5 }, { day: 'Thu', value: 6 }, { day: 'Fri', value: 10 }, { day: 'Sat', value: 4 }].map((item, index) => (
                                    <View key={index} style={styles.barItem}>
                                        <View style={[styles.bar, { height: item.value * 10 }]} />
                                        <Text style={styles.barLabel}>{item.day}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
            {/* Drawer Modal with updated design */}
            <Modal
                visible={drawerVisible}
                animationType="none"
                transparent
                onRequestClose={() => setDrawerVisible(false)}
            >
                <View style={styles.drawerModalContainer}>
                    <View style={styles.drawerModalOverlay} />
                    <Animated.View style={[styles.drawerModalContent, { transform: [{ translateX: drawerAnim }] }]}>
                        <View style={styles.drawerHeader}>
                            <Image source={require('../assets/images/Logo.png')} style={styles.drawerLogo} />
                            <TouchableOpacity onPress={() => setDrawerVisible(false)}>
                                <Ionicons name="close" size={28} color="#508C96" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.drawerDivider} />
                        {drawerOptions.map((opt, idx) => (
                            <TouchableOpacity key={opt.label} style={styles.drawerOption}>
                                <Ionicons name={opt.icon} size={22} color="#508C96" style={{ marginRight: 16 }} />
                                <Text style={styles.drawerOptionText}>{opt.label}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity style={styles.drawerLogout}>
                            <Text style={styles.drawerLogoutText}>Log Out</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </View>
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
        </View>
    );
};

const styles = StyleSheet.create({
    blueBackground: {
        backgroundColor: '#92c7cf',
        height: 300,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        paddingHorizontal: 20,
        paddingTop: 70
    },
    headerRow: {
        left: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    welcomeText: { left: 5, color: '#fff', fontSize: 25, fontWeight: 'bold' },
    subText: { left: 5, color: '#fff', fontSize: 16 },
    whiteCard: {
        top: 0,
        backgroundColor: '#fff',
        borderRadius: 20,
        marginHorizontal: 20,
        marginTop: -50,
        padding: 10,
        elevation: 10
    },
    profileBlock: {
        alignItems: 'flex-start'
    },
    profileCircle: {
        width: 110,
        height: 110,
        borderRadius: 60,
        backgroundColor: '#fff',
        marginBottom: 10
    },
    appointmentCard: {
        top: 4,
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 10,
        marginBottom: 20
    },
    appointmentRow: { flexDirection: 'row', alignItems: 'center' },
    imagePlaceholder: { width: 80, height: 80, borderRadius: 10, backgroundColor: '#eaeaea' },
    patientName: { top: 5, fontSize: 20, fontWeight: 'bold' },
    condition: {
        height: 50,
        top: 5,
        fontSize: 16,
        color: '#a7a2a2',
        width: '200%',
    },
    statusTag: {
        width: 100,
        height: 35,
        top: -30,
        backgroundColor: '#aad7d9',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 4,
        marginLeft: 'auto'
    },
    statusText: {
        color: '#fff', fontSize: 12, top: 6, fontWeight: 'bold', left: 3,
    },
    appointmentFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    roomButton: {
        top: 15,
        width: 160,
        height: 40,
        width: '60%',
        backgroundColor: '#eafaffff',
        borderWidth: 1,
        borderColor: '#65969d',
        borderRadius: 20,
        paddingVertical: 6,
        paddingHorizontal: 15,
    },
    roomButtonText: { top: 3, left: 25, fontSize: 16, color: '#65969d', fontWeight: 'bold' },
    timeRow: {
        top: 12,
        left: -2,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 0,
        marginRight: 10,
        backgroundColor: 'transparent',
    },
    timeText: {
        color: '#666',
        fontSize: 14,
        marginLeft: 2,
        marginTop: 0,
        paddingVertical: 0,
        paddingHorizontal: 0,
    },
    statsRow: { top: 20, left: 45, width: '85%', flexDirection: 'row', justifyContent: 'space-between' },
    statCard: {
        top: 10,
        left: -10,
        width: '20%',
        height: 150,
        backgroundColor: '#eafaffff',
        borderRadius: 20,
        padding: 20,
        paddingHorizontal: 50,
        width: '48%',
        alignItems: 'center'
    },
    statNumber: { top: 10, fontSize: 36, fontWeight: 'bold' },
    statLabel: { top: 18, fontSize: 14, color: '#65969d', textAlign: 'center', marginTop: 5 },
    PHQ: {
        left: 10,
        width: '95%',
        backgroundColor: '#ffffffff',
        borderRadius: 20,
        marginTop: 20,
        paddingBottom: 10,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        elevation: 2,
    },
    chart: {
        left: 10,
        width: '95%',
        backgroundColor: '#ffffff',
        shadowColor: '#00000029',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        borderRadius: 15,
        padding: 20,
        marginTop: 20,
        borderRadius: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        elevation: 5,
    },
    sectionTitle: { top: -10, fontSize: 18, fontWeight: 'bold', marginVertical: 10, color: '#000000' },
    sectionTitle1: { fontSize: 18, fontWeight: 'bold', marginVertical: 10, },
    sessionCard: {
        top: -5,
        width: 140,
        height: 200,
        backgroundColor: '#fff',
        borderRadius: 30,
        padding: 15,
        alignItems: 'center',
        marginHorizontal: 10,
        elevation: 1,
    },
    sessionImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 10,
    },
    sessionName: {
        top: -5,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#666',
        marginBottom: 5,
    },
    sessionEmoji: {
        fontSize: 20,
        marginBottom: 5,
    },
    viewProfileButton: {
        borderWidth: 1,
        borderColor: '#87ceeb',
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 10,
    },
    viewProfileText: {
        color: '#87ceeb',
        fontSize: 12,
    },
    pendingCard: {
        width: '100%',
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#eafaffff',
        marginVertical: 8,
        borderRadius: 30,
        paddingHorizontal: 10,
        paddingVertical: 15,
    },
    imagePlaceholderSmall: {
        width: 60,
        height: 60,
        borderRadius: 50,
        backgroundColor: '#f0f0f0',
    },
    pendingName: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    pendingDate: {
        fontSize: 12,
        color: '#666',
    },
    reminderButton: {
        backgroundColor: '#92c7cf',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 20,
    },
    reminderText: {
        color: '#fff',
        fontSize: 12,
    },
    loadMore: {
        textAlign: 'center',
        color: '#a3cfe1ff',
        marginVertical: 10,
        fontWeight: 'bold',
    },
    chartWrapper: { top: 5, flexDirection: 'row', marginTop: 20, height: 150 },
    yAxis: { justifyContent: 'space-between', marginRight: 10 },
    yAxisText: { fontSize: 12, color: '#666' },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flex: 1,
        alignItems: 'flex-end'
    },
    barItem: { alignItems: 'center', flex: 1 },
    bar: {
        width: 15,
        backgroundColor: '#87ceeb',
        borderRadius: 10,
        marginBottom: 5
    },
    barLabel: { fontSize: 12, color: '#666' },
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
    // Drawer styles
    drawerModalContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'stretch',
        backgroundColor: 'transparent',
    },
    drawerModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.15)',
    },
    drawerModalContent: {
        width: width * 0.75,
        backgroundColor: '#fff',
        borderTopLeftRadius: 32,
        borderBottomLeftRadius: 32,
        paddingTop: 32,
        paddingHorizontal: 24,
        paddingBottom: 24,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        alignSelf: 'stretch',
    },
    drawerHeader: {
        top: -60,

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    drawerLogo: {
        top: 100,
        left: 50,
        width: 190,
        height: 190,
        resizeMode: 'contain',
        marginBottom: 16,
    },
    drawerDivider: {
        height: 1,
        backgroundColor: '#EAF9FB',
        marginBottom: 16,
    },
    drawerOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderColor: '#EAF9FB',
    },
    drawerOptionText: {
        fontSize: 17,
        color: '#508C96',
        fontWeight: '500',
    },
    drawerLogout: {
        marginTop: 32,
        backgroundColor: '#92c7cf',
        borderRadius: 24,
        alignItems: 'center',
        paddingVertical: 12,
    },
    drawerLogoutText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '600',
    },
});

export default DashboardScreen;