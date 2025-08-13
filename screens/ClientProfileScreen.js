import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    ScrollView,
    Image,
    Modal,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';



export default function ClientProfileScreen({ navigation }) {
    const [selectedTab, setSelectedTab] = useState('Information');
    const [showOptions, setShowOptions] = useState(false);
    const [selectedCareTab, setSelectedCareTab] = useState('Physical Self-Care');
    const [showTerminateModal, setShowTerminateModal] = useState(false);

    const closeMenu = () => {
        setShowOptions(false);
    };

    const handleMenuOption = (option) => {
        closeMenu();
        switch (option) {
            case 'Upload Documents':
                navigation.navigate('UploadDocumentScreen');
                break;
            case 'Terminate Contract':
                setShowTerminateModal(true);
                break;
            // Add other cases for remaining options
        }
    };

    const handleTerminate = () => {
        setShowTerminateModal(false);
        // Add your terminate contract logic here
    };

    const renderSelfCareTab = () => (
        <View style={styles.sectionContainer}>
            <View style={styles.sectionBox}>
                <Text style={styles.sectionTitle}>Self-Care Evaluation</Text>
                <View style={styles.tabRow}>
                    {['Physical Self-Care', 'Emotional Self-Care'].map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tabButton, selectedCareTab === tab && styles.tabButtonActive]}
                            onPress={() => setSelectedCareTab(tab)}
                        >
                            <Text style={[styles.tabText, selectedCareTab === tab && styles.tabTextActive]}>
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.radioGroup}>
                    <Text style={styles.radioTitle}>1. Eat healthy foods</Text>
                    {["I don't do this well / rarely do this", "I do this quite well / sometimes do this", "I do this well / often do this", "I would like to improve this"].map((option, index) => (
                        <View key={index} style={styles.radioOption}>
                            <TouchableOpacity style={styles.radioCircle} />
                            <Text style={styles.radioText}>{option}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <TouchableOpacity
                style={styles.topBackButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#2B2E4A" />
            </TouchableOpacity>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Blue Background */}
                <View style={styles.blueBackground}>
                    <View style={styles.headerRow}>
                        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                            <Ionicons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>
                        <View style={styles.profileBlock}>
                            <View style={styles.profileCircle}>
                                <Image
                                    source={require('../assets/images/OBS1.png')}
                                    style={styles.profileImage}
                                />
                            </View>
                            <View>
                                <Text style={styles.welcomeText}>Sofia Johnson</Text>
                                <Text style={styles.subText}>California, USA, SD123</Text>
                                <Text style={styles.clientId}>ID: GH2357</Text>
                            </View>
                        </View>
                        <View style={styles.iconRow}>
                            <TouchableOpacity>
                                <Ionicons name="chatbubble" size={24} color="#fff" />
                            </TouchableOpacity>
                            <View style={{ position: 'relative' }}>
                                <TouchableOpacity onPress={() => setShowOptions(!showOptions)}>
                                    <Ionicons name="ellipsis-vertical" size={24} color="#fff" />
                                </TouchableOpacity>
                                {showOptions && (
                                    <>
                                        <TouchableOpacity
                                            style={styles.menuOverlay}
                                            activeOpacity={0}
                                            onPress={closeMenu}
                                        />
                                        <View style={styles.optionsMenu}>
                                            {[
                                                { text: 'Upload Documents', icon: 'document-outline', action: () => navigation.navigate('UploadDocumentScreen') },
                                                { text: 'Terminate Contract', icon: 'close-circle-outline', action: () => setShowTerminateModal(true) },
                                                { text: 'Add Session Note', icon: 'create-outline', action: () => { } },
                                                { text: 'Cancel Appointment', icon: 'calendar-outline', action: () => { } }
                                            ].map((option, index) => (
                                                <TouchableOpacity
                                                    key={index}
                                                    style={[
                                                        styles.optionItem,
                                                        index === 3 && { borderBottomWidth: 0 }
                                                    ]}
                                                    onPress={() => {
                                                        closeMenu();
                                                        option.action();
                                                    }}
                                                >
                                                    <Ionicons name={option.icon} size={20} color="#2B2E4A" style={styles.optionIcon} />
                                                    <Text style={styles.optionText}>{option.text}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    </>
                                )}
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.rescheduleButtonRectangle}
                        onPress={() => navigation.navigate('RescheduleScreen')}
                    >
                        <Ionicons name="time-outline" size={20} color="black" style={styles.rescheduleIcon} />
                        <Text style={styles.rescheduleButtonText}>Reschedule</Text>
                    </TouchableOpacity>
                </View>

                {/* Floating White Card */}
                <View style={styles.whiteCard}>
                    <View style={styles.sectionBox}>
                        <Text style={styles.overviewHeading}>Client Overview</Text>
                        <View style={styles.overviewContainer}>
                            <View style={[styles.overviewCard, styles.cardBackground]}>
                                <Text style={styles.overviewTitle}>4</Text>
                                <Text style={styles.overviewSubtitle}>Total{'\n'}Sessions</Text>
                            </View>
                            <View style={[styles.overviewCard, styles.cardBackground]}>
                                <Text style={styles.overviewTitle}>July, 4</Text>
                                <Text style={styles.overviewSubtitle}>Next{'\n'}Session</Text>
                            </View>
                            <View style={[styles.overviewCard, styles.cardBackground]}>
                                <Text style={[styles.overviewTitle, styles.statusStable]}>Stable</Text>
                                <Text style={styles.overviewSubtitle}>Current{'\n'}Status</Text>
                            </View>
                        </View>

                        <View style={styles.tabRow}>
                            {['Information', 'Session', 'Documents'].map((tab) => (
                                <TouchableOpacity
                                    key={tab}
                                    style={[styles.tabButton, selectedTab === tab && styles.tabButtonActive]}
                                    onPress={() => setSelectedTab(tab)}
                                >
                                    <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                                        {tab}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {selectedTab === 'Information' && (
                        <View style={styles.sectionContainer}>
                            <View style={styles.sectionBox}>
                                <Text style={styles.sectionTitle}>General Information</Text>
                                <View style={styles.infoRow}><Text style={styles.infoLabel}>Age</Text><Text style={styles.infoValue}>26</Text></View>
                                <View style={styles.infoRow}><Text style={styles.infoLabel}>Gender</Text><Text style={styles.infoValue}>Female</Text></View>
                                <View style={styles.infoRow}><Text style={styles.infoLabel}>Relationship Status</Text><Text style={styles.infoValue}>Single</Text></View>
                                <View style={styles.infoRow}><Text style={styles.infoLabel}>Medication</Text><Text style={styles.infoValue}>Yes</Text></View>
                                <View style={styles.infoRow}><Text style={styles.infoLabel}>Chronic Pain</Text><Text style={styles.infoValue}>No</Text></View>

                                <View style={styles.phqContainer}>
                                    <View style={styles.sectionBox}>
                                        <Text style={styles.sectionTitle}>PHQ-9 Score Report</Text>
                                        <View style={[styles.phqCard, styles.cardBackground]}>
                                            <Text style={styles.phqScore}>Score: 16 Medium Depression</Text>
                                            <Text style={styles.phqDate}>Last taken: 7 days ago</Text>
                                            <TouchableOpacity style={styles.phqButton}>
                                                <Text style={styles.phqButtonText}>View Full Report</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>

                                    <View style={styles.selfCareContainer}>
                                        <View style={styles.sectionBox}>
                                            <Text style={styles.sectionTitle}>Self-Care Evaluation</Text>
                                            <View style={styles.tabRow}>
                                                {['Physical Self-Care', 'Emotional Self-Care'].map((tab) => (
                                                    <TouchableOpacity
                                                        key={tab}
                                                        style={[styles.tabButton, selectedTab === tab && styles.tabButtonActive]}
                                                        onPress={() => setSelectedTab(tab)}
                                                    >
                                                        <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                                                            {tab}
                                                        </Text>
                                                    </TouchableOpacity>
                                                ))}
                                            </View>
                                            <View style={styles.radioGroup}>
                                                <Text style={styles.radioTitle}>1. Eat healthy foods</Text>
                                                {['I don’t do this well / rarely do this', 'I do this quite well / sometimes do this', 'I do this well / often do this', 'I would like to improve this'].map((option, index) => (
                                                    <View key={index} style={styles.radioOption}>
                                                        <TouchableOpacity style={styles.radioCircle} />
                                                        <Text style={styles.radioText}>{option}</Text>
                                                    </View>
                                                ))}
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                    )}

                    {selectedTab === 'Session' && (
                        <View style={styles.sectionContainer}>
                            <Text style={styles.sectionTitle}>Therapist Details</Text>
                            <View style={styles.therapistDetailsContainer}>
                                <View style={styles.therapistProfileBlock}>
                                    <View style={styles.therapistProfileCircle} />
                                    <View>
                                        <Text style={styles.therapistName}>Dr. Emily Carter</Text>
                                        <Text style={styles.therapistSpecialization}>Clinical Psychologist</Text>
                                    </View>
                                </View>
                                <View style={styles.therapistContactBlock}>
                                    <Text style={styles.contactLabel}>Contact:</Text>
                                    <Text style={styles.contactValue}>emily.carter@example.com</Text>
                                    <Text style={styles.contactValue}>+1 234 567 890</Text>
                                </View>
                            </View>
                        </View>
                    )}

                    {selectedTab === 'Documents' && (
                        <View style={styles.sectionContainer}>
                            <Text style={styles.sectionTitle}>Documents</Text>
                            <View style={styles.documentsList}>
                                {["Document1.pdf", "Document2.docx", "Document3.xlsx"].map((doc, index) => (
                                    <View key={index} style={styles.documentItem}>
                                        <Text style={styles.documentName}>{doc}</Text>
                                        <TouchableOpacity style={styles.documentButton}>
                                            <Text style={styles.documentButtonText}>View</Text>
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                            <TouchableOpacity
                                style={styles.uploadButton}
                                onPress={() => navigation.navigate('UploadDocumentScreen')}
                            >
                                <Text style={styles.uploadButtonText}>Upload Documents</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </ScrollView>

            <Modal
                visible={showTerminateModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowTerminateModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Are you sure?</Text>
                            <Text style={styles.modalSubtitle}>
                                This action will remove all upcoming events after termination date.
                            </Text>
                        </View>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setShowTerminateModal(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={handleTerminate}
                            >
                                <Text style={styles.deleteButtonText}>Yes, Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

export function UploadDocumentScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.uploadContainer}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#7D8CAE" />
                </TouchableOpacity>
                <Text style={styles.uploadTitle}>Upload Document</Text>
                <View style={styles.uploadCard}>
                    <Ionicons name="cloud-upload-outline" size={50} color="#7D8CAE" />
                    <Text style={styles.uploadText}>Upload your files or drag and drop here</Text>
                    <TouchableOpacity style={styles.uploadFilesButton}>
                        <Text style={styles.uploadFilesButtonText}>Upload Files</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FCFD',
    },
    topBackButton: {
        position: 'absolute',
        top: 40,
        left: 20,
        zIndex: 999,
        backgroundColor: '#92c7cf',
        borderRadius: 20,
        padding: 8,
        //elevation: 5,


    },
    blueBackground: {
        backgroundColor: '#92c7cf',
        height: 320,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        paddingHorizontal: 20,
        paddingTop: 50,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    profileBlock: {
        top: 30,
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginLeft: 15,
    },
    profileCircle: {

        top: -10,
        left: -5,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#fff',
        marginRight: 15,
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    welcomeText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 4,
    },
    subText: {
        color: '#fff',
        fontSize: 16,
        marginBottom: 4,
    },
    clientId: {
        color: '#fff',
        fontSize: 16,
        opacity: 0.9,
    },
    iconRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    whiteCard: {
        backgroundColor: '#fff',
        borderRadius: 25,
        marginHorizontal: 20,
        marginTop: -40,
        padding: 20,
        elevation: 5,
    },
    sectionBox: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    overviewHeading: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 20,
    },
    overviewContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    overviewCard: {
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        width: '30%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    cardBackground: {
        backgroundColor: '#F8FCFD',
    },
    overviewTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 8,
        textAlign: 'center',
    },
    statusStable: {
        color: '#4CAF50',
    },
    overviewSubtitle: {
        fontSize: 14,
        color: '#7D8CAE',
        textAlign: 'center',
        lineHeight: 20,
    },
    tabRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 10,
        marginHorizontal: 6,
        borderRadius: 15,
        backgroundColor: '#F1F5F7',
        alignItems: 'center',
    },
    tabButtonActive: {
        backgroundColor: '#A8D8E4',
    },
    tabText: {
        fontSize: 16,
        color: '#7D8CAE',
        fontWeight: '500',
    },
    tabTextActive: {
        color: '#2B2E4A',
        fontWeight: '600',
    },
    sectionContainer: {
        marginBottom: 20,
    },
    sectionBox: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 15,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
        paddingVertical: 5,
    },
    infoLabel: {
        fontSize: 16,
        color: '#7D8CAE',
    },
    infoValue: {
        fontSize: 16,
        color: '#2B2E4A',
        fontWeight: '500',
    },
    phqContainer: {
        marginBottom: 20,
        marginTop: 30,
    },
    phqCard: {
        borderRadius: 15,
        padding: 20,
        backgroundColor: '#F8FCFD',
    },
    phqScoreContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    phqScore: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2B2E4A',
    },
    phqDate: {
        fontSize: 16,
        color: '#7D8CAE',
        marginBottom: 15,
    },
    phqButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
    },
    phqButtonText: {
        fontSize: 16,
        color: '#92c7cf',
        fontWeight: '600',
    },
    selfCareContainer: {
        marginTop: 30,
    },
    selfCareTabContainer: {
        flexDirection: 'row',
        backgroundColor: '#F8FCFD',
        borderRadius: 15,
        padding: 5,
        marginBottom: 20,
    },
    selfCareTab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 12,
    },
    selfCareTabActive: {
        backgroundColor: '#fff',
    },
    selfCareTabText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#2B2E4A',
    },
    selfCareItemContainer: {
        backgroundColor: '#F8FCFD',
        borderRadius: 15,
        padding: 5,
    },
    selfCareItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
    },
    selfCareItemText: {
        fontSize: 16,
        color: '#2B2E4A',
        fontWeight: '500',
    },
    radioGroup: {
        marginBottom: 20,
    },
    radioTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 10,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#7D8CAE',
        marginRight: 10,
    },
    radioText: {
        fontSize: 16,
        color: '#7D8CAE',
    },
    documentsList: {
        marginBottom: 20,
    },
    documentItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        padding: 10,
        backgroundColor: '#E4F5F7',
        borderRadius: 10,
    },
    documentName: {
        fontSize: 16,
        color: '#2B2E4A',
    },
    documentButton: {
        backgroundColor: '#A8D8E4',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 10,
    },
    documentButtonText: {
        fontSize: 14,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    uploadButton: {
        backgroundColor: '#A8D8E4',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        alignSelf: 'center',
    },
    uploadButtonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    therapistDetailsContainer: {
        marginBottom: 20,
        padding: 20,
        backgroundColor: '#E4F5F7',
        borderRadius: 15,
    },
    therapistProfileBlock: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    therapistProfileCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#fff',
        marginRight: 10,
    },
    therapistName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2B2E4A',
    },
    therapistSpecialization: {
        fontSize: 16,
        color: '#7D8CAE',
    },
    therapistContactBlock: {
        marginTop: 10,
    },
    contactLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 5,
    },
    contactValue: {
        fontSize: 16,
        color: '#7D8CAE',
        marginBottom: 5,
    },
    uploadContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        position: 'absolute',
        top: 20,
        left: 20,
    },
    optionsMenu: {
        position: 'absolute',
        top: 35,
        right: 0,
        backgroundColor: '#fff',
        borderRadius: 10,
        elevation: 5,
        padding: 0,
        width: 200,
        zIndex: 1000,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    optionItem: {
        paddingVertical: 10,
        paddingHorizontal: 15,
    },
    optionText: {
        fontSize: 16,
        color: '#2B2E4A',
    },
    rescheduleButton: {
        top: 30,
        width: 60,
        backgroundColor: '#92c7cf',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        alignSelf: 'center',
        marginTop: 10,
    },
    rescheduleButtonWhite: {
        top: 10,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        alignSelf: 'center',
        marginTop: 10,
        elevation: 5,
    },
    rescheduleButtonText: {
        fontSize: 16,
        color: 'black',
        fontWeight: '600',
    },
    rescheduleButtonRectangle: {
        width: 10,
        top: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        borderRadius: 15,
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginTop: 10,
        width: '80%',
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    rescheduleIcon: {
        marginRight: 10,
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    uploadTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 20,
    },
    uploadCard: {
        width: '90%',
        padding: 20,
        borderRadius: 15,
        backgroundColor: '#F1F5F7',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E9EDF2',
    },
    uploadText: {
        fontSize: 16,
        color: '#7D8CAE',
        textAlign: 'center',
        marginVertical: 10,
    },
    uploadFilesButton: {
        backgroundColor: '#A8D8E4',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    uploadFilesButtonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        width: '80%',
        alignItems: 'center',
    },
    modalHeader: {
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: '#2B2E4A',
        marginBottom: 10,
    },
    modalSubtitle: {
        fontSize: 16,
        color: '#7D8CAE',
        textAlign: 'center',
        marginHorizontal: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 10,
    },
    cancelButton: {
        backgroundColor: '#F1F5F7',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
        width: '45%',
    },
    deleteButton: {
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
        width: '45%',
    },
    cancelButtonText: {
        fontSize: 16,
        color: '#2B2E4A',
        fontWeight: '600',
        textAlign: 'center',
    },
    deleteButtonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
        textAlign: 'center',
    },
});
