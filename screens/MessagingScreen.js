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
    ScrollView,
    Keyboard,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const initialConversations = [
    {
        id: '1',
        name: 'Darlene Steward',
        avatar: require('../assets/images/Logo.png'),
        lastMessage: 'Pls take a look at the images.',
        time: '18.31',
        unreadCount: 5,
        pinned: false,
        previous: false,
    },
    {
        id: '2',
        name: 'Johnson Smith',
        avatar: require('../assets/images/Logo.png'),
        lastMessage: "Yes, that's gonna work, hopefully.",
        time: '06.12',
        unreadCount: 0,
        pinned: false,
        previous: false,
    },
    {
        id: '3',
        name: 'Ronald Mccoy',
        avatar: require('../assets/images/Logo.png'),
        lastMessage: 'Thanks Ma’am',
        time: 'Yesterday',
        unreadCount: 0,
        pinned: false,
        previous: false,
    },
    {
        id: '4',
        name: 'Albert Bell',
        avatar: require('../assets/images/Logo.png'),
        lastMessage: "I'm happy this anime has such great animation!",
        time: 'Yesterday',
        unreadCount: 0,
        pinned: false,
        previous: false,
    },
    {
        id: '5',
        name: 'Old Client',
        avatar: require('../assets/images/Logo.png'),
        lastMessage: 'Thank you for your help.',
        time: '10.12.23',
        unreadCount: 0,
        pinned: false,
        previous: true,
    },
];

export default function MessagingScreen({ navigation }) {
    const [conversations, setConversations] = useState(initialConversations);
    const [selectedTab, setSelectedTab] = useState('all');
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedConversationId, setSelectedConversationId] = useState(null);
    const [searchVisible, setSearchVisible] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [activeTab, setActiveTab] = useState('home');

    React.useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            setActiveTab('messages');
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
            navigation.navigate('ProfileScreen', { screen: 'ProfileScreen' });
        }
    };

    // Filter conversations based on the selected tab
    const getFilteredChats = () => {
        let filtered = conversations;
        if (selectedTab === 'unread') {
            filtered = filtered.filter((c) => c.unreadCount > 0 && !c.pinned && !c.previous);
        } else if (selectedTab === 'previous') {
            filtered = filtered.filter((c) => c.previous && !c.pinned);
        } else {
            filtered = filtered.filter((c) => !c.pinned && !c.previous);
        }
        if (searchText.trim()) {
            filtered = filtered.filter((c) =>
                c.name.toLowerCase().includes(searchText.trim().toLowerCase())
            );
        }
        return filtered;
    };

    // Get pinned chats separately for All view
    const getPinnedChats = () =>
        conversations.filter((c) => c.pinned && !c.previous);

    // Handler for long‑press on a chat item
    const onLongPressChat = (id) => {
        setSelectedConversationId(id);
        setModalVisible(true);
    };

    // Perform the selected action on the conversation
    const performAction = (action) => {
        setModalVisible(false);
        if (selectedConversationId == null) return;
        setConversations((prev) =>
            prev.map((c) => {
                if (c.id !== selectedConversationId) return c;
                if (action === 'pin') return { ...c, pinned: true };
                if (action === 'unpin') return { ...c, pinned: false };
                if (action === 'markRead') return { ...c, unreadCount: 0 };
                if (action === 'delete') return null;
                return c;
            }).filter(Boolean)
        );
        setSelectedConversationId(null);
    };

    // Render a single conversation row
    const renderChatRow = ({ item }) => (
        <TouchableOpacity
            style={styles.chatRow}
            onLongPress={() => onLongPressChat(item.id)}
            activeOpacity={0.7}
        >
            <Image source={item.avatar} style={styles.chatAvatar} />
            <View style={styles.chatInfo}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={styles.chatMessage}>{item.lastMessage}</Text>
            </View>
            <View style={styles.chatMeta}>
                <Text style={styles.chatTime}>{item.time}</Text>
                {item.unreadCount > 0 && (
                    <View style={styles.unreadBadge}>
                        <Text style={styles.unreadText}>{item.unreadCount}</Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );

    // Render pinned chats
    const renderPinnedChats = () => {
        const pinned = getPinnedChats();
        if (!pinned.length) return null;
        return (
            <View style={styles.pinnedContainer}>
                <Text style={styles.sectionHeader}>Pinned Chats</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                    {pinned.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.pinnedCard}
                            onLongPress={() => onLongPressChat(item.id)}
                            activeOpacity={0.7}
                        >
                            <Image source={item.avatar} style={styles.pinnedAvatar} />
                            <View style={{ marginLeft: 10 }}>
                                <Text style={styles.pinnedName}>{item.name}</Text>
                                <Text style={styles.pinnedMessage}>{item.lastMessage}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        );
    };

    // Modal options
    const getModalOptions = () => {
        const chat = conversations.find((c) => c.id === selectedConversationId);
        if (!chat) return [];
        const options = [];
        if (chat.pinned) {
            options.push({ label: 'Unpin Chat', action: 'unpin' });
        } else {
            options.push({ label: 'Pin Chat', action: 'pin' });
        }
        options.push({ label: 'Mark as Read', action: 'markRead' });
        options.push({ label: 'Delete Chat', action: 'delete' });
        return options;
    };

    // Search result
    const filteredChats = getFilteredChats();
    const noResult = searchText.trim() && filteredChats.length === 0;

    return (
        <SafeAreaView style={styles.container}>
            {renderPinnedChats()}
            <View style={styles.chatContainer}>
                <View style={styles.handle} />
                <View style={styles.headerRow}>
                    <Text style={styles.header}>Recent Chats</Text>
                    <TouchableOpacity onPress={() => setSearchVisible((v) => !v)}>
                        <Ionicons name="search" size={22} color="#2B2E4A" />
                    </TouchableOpacity>
                </View>
                {searchVisible && (
                    <View style={{ top: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                        <TextInput
                            style={{
                                flex: 1,
                                backgroundColor: '#F1F5F7',
                                borderRadius: 12,
                                paddingHorizontal: 12,
                                height: 40,
                                fontSize: 15,
                                color: '#2B2E4A',
                            }}
                            placeholder="Search by name"
                            value={searchText}
                            onChangeText={setSearchText}
                            onSubmitEditing={Keyboard.dismiss}
                        />
                        <TouchableOpacity onPress={() => { setSearchText(''); setSearchVisible(false); }}>
                            <Ionicons name="close" size={22} color="#2B2E4A" style={{ marginLeft: 8 }} />
                        </TouchableOpacity>
                    </View>
                )}
                <View style={styles.tabRow}>
                    {['all', 'unread', 'previous'].map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[
                                styles.tabButton,
                                selectedTab === tab && styles.tabButtonActive,
                            ]}
                            onPress={() => {
                                if (selectedTab !== tab) {
                                    setSelectedTab(tab);
                                }
                            }}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    selectedTab === tab && styles.tabTextActive,
                                ]}
                            >
                                {tab === 'all' ? 'All chats' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                {noResult ? (
                    <View style={{ alignItems: 'center', marginTop: 32 }}>
                        <Text style={{ color: '#7D8CAE', fontSize: 16 }}>No result found</Text>
                    </View>
                ) : (
                    <FlatList
                        data={filteredChats}
                        keyExtractor={(item) => item.id}
                        renderItem={renderChatRow}
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>
            {/* Modal for chat actions */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalBackdrop}
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                >
                    <View style={styles.modalContent}>
                        {getModalOptions().map((opt) => (
                            <TouchableOpacity
                                key={opt.action}
                                style={styles.modalOption}
                                onPress={() => performAction(opt.action)}
                            >
                                <Text style={styles.modalOptionText}>{opt.label}</Text>
                            </TouchableOpacity>
                        ))}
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
    container: {

        flex: 1,
        backgroundColor: '#F8FCFD',
        paddingHorizontal: 0,
    },
    handle: {
        top: 20,
        margintop: 40,
        width: 30,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#D0D4E0',
        alignSelf: 'center',
        marginTop: 8,
        marginBottom: 12,
    },
    headerRow: {
        top: 20,
        margintop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    header: {


        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
    },
    tabRow: {
        top: 30,
        margintop: 30,
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 8,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 8,
        marginHorizontal: 4,
        borderRadius: 6,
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
    sectionHeader: {

        fontSize: 16,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 8,
    },
    pinnedCard: {
        top: 80,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 12,
        borderRadius: 12,
        flex: 0.48,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    pinnedAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    pinnedName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2B2E4A',
    },
    pinnedMessage: {
        fontSize: 12,
        color: '#7D8CAE',
        marginTop: 2,
    },
    pinnedContainer: {
        top: 30,


        marginTop: 90,
        marginBottom: 20,
        paddingHorizontal: 16,
    },
    chatContainer: {

        margintop: 50,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 16,
        marginTop: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    chatRow: {
        height: 80,
        top: 20,
        margintop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderColor: '#E9EDF2',
    },
    chatAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
    },
    chatInfo: {
        flex: 1,
    },
    chatName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#2B2E4A',
    },
    chatMessage: {
        fontSize: 13,
        color: '#7D8CAE',
        marginTop: 2,
    },
    chatMeta: {
        alignItems: 'flex-end',
    },
    chatTime: {
        fontSize: 12,
        color: '#7D8CAE',
    },
    unreadBadge: {
        backgroundColor: '#A8D8E4',
        borderRadius: 12,
        paddingHorizontal: 6,
        paddingVertical: 2,
        marginTop: 4,
    },
    unreadText: {
        fontSize: 12,
        color: '#2B2E4A',
        fontWeight: '600',
    },
    modalBackdrop: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    modalContent: {
        top: 20,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 32,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    modalOption: {
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderColor: '#E9EDF2',
    },
    modalOptionText: {
        fontSize: 16,
        color: '#2B2E4A',
        textAlign: 'center',
    },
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
