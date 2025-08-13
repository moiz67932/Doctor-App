import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TherapistProfileSettings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [formData, setFormData] = useState({
        email: 'example@gmail.com',
        name: 'e.g John Smith',
        phone: '+49',
        country: 'Germany',
        licenseNo: 'e.g. MD-1234-01',
        specialization: ['Anxiety', 'Relationship'],
    });

    const [accountData, setAccountData] = useState({
        email: 'example@gmail.com',
        password: '••••••••••',
        newPassword: '123ABC@!##',
    });

    const specializations = [
        'Anxiety',
        'Depression',
        'Eating Disorder',
        'OCD',
        'Relationship',
        'Stress'
    ];

    const renderProfileSettings = () => (
        <ScrollView style={styles.tabContent}>
            <View style={styles.profileImageContainer}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' }}
                    style={styles.profileImage}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={formData.email}
                        onChangeText={(text) => setFormData({ ...formData, email: text })}
                        placeholder="example@gmail.com"
                    />
                    <Ionicons name="chevron-down" size={20} color="#999" />
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                    style={styles.input}
                    value={formData.name}
                    onChangeText={(text) => setFormData({ ...formData, name: text })}
                    placeholder="e.g John Smith"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone Number</Text>
                <TextInput
                    style={styles.input}
                    value={formData.phone}
                    onChangeText={(text) => setFormData({ ...formData, phone: text })}
                    placeholder="+49"
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Country</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={formData.country}
                        onChangeText={(text) => setFormData({ ...formData, country: text })}
                        placeholder="Germany"
                    />
                    <Ionicons name="chevron-down" size={20} color="#999" />
                </View>
            </View>

            <TouchableOpacity style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>

            <View style={styles.professionalSection}>
                <Text style={styles.sectionTitle}>Professional Information</Text>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>License No.</Text>
                    <TextInput
                        style={styles.input}
                        value={formData.licenseNo}
                        onChangeText={(text) => setFormData({ ...formData, licenseNo: text })}
                        placeholder="e.g. MD-1234-01"
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Specialization</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value="Anxiety"
                            placeholder="Anxiety"
                            editable={false}
                        />
                        <Ionicons name="chevron-down" size={20} color="#999" />
                    </View>
                </View>

                <View style={styles.specializationDropdown}>
                    <Text style={styles.dropdownTitle}>Select Your Specialization</Text>
                    <View style={styles.searchContainer}>
                        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search"
                        />
                    </View>

                    {specializations.map((spec, index) => (
                        <TouchableOpacity key={index} style={styles.specializationOption}>
                            <Text style={styles.specializationText}>{spec}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.saveButton}>
                    <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );

    const renderAccountSettings = () => (
        <ScrollView style={styles.tabContent}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={accountData.email}
                        onChangeText={(text) => setAccountData({ ...accountData, email: text })}
                        placeholder="example@gmail.com"
                    />
                    <Ionicons name="chevron-down" size={20} color="#999" />
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    value={accountData.password}
                    secureTextEntry={true}
                    editable={false}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Enter New Password</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={accountData.newPassword}
                        onChangeText={(text) => setAccountData({ ...accountData, newPassword: text })}
                        placeholder="123ABC@!##"
                        secureTextEntry={false}
                    />
                    <Ionicons name="eye" size={20} color="#999" />
                </View>
            </View>

            <TouchableOpacity style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>

            <View style={styles.deleteSection}>
                <Text style={styles.deleteSectionTitle}>Delete My Account</Text>
                <Text style={styles.deleteDescription}>
                    Deleting your account will remove all the saved content. Are you sure you want to delete your account?
                </Text>
                <View style={styles.checkboxContainer}>
                    <View style={styles.checkbox} />
                </View>
                <TouchableOpacity>
                    <Text style={styles.deleteLink}>I want to delete my account</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity>
                    <Ionicons name="menu" size={24} color="#666" />
                </TouchableOpacity>
            </View>

            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'profile' && styles.activeTab]}
                    onPress={() => setActiveTab('profile')}
                >
                    <Text style={[styles.tabText, activeTab === 'profile' && styles.activeTabText]}>
                        Profile Settings
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'account' && styles.activeTab]}
                    onPress={() => setActiveTab('account')}
                >
                    <Text style={[styles.tabText, activeTab === 'account' && styles.activeTabText]}>
                        Account Settings
                    </Text>
                </TouchableOpacity>
            </View>

            {activeTab === 'profile' ? renderProfileSettings() : renderAccountSettings()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    tab: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        marginRight: 20,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: '#7dd3c4',
    },
    tabText: {
        fontSize: 16,
        color: '#666',
    },
    activeTabText: {
        color: '#333',
        fontWeight: '600',
    },
    tabContent: {
        flex: 1,
        paddingHorizontal: 20,
    },
    profileImageContainer: {
        alignItems: 'center',
        marginBottom: 30,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 8,
        padding: 12,
        fontSize: 14,
        backgroundColor: '#fff',
    },
    saveButton: {
        backgroundColor: '#7dd3c4',
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
        marginVertical: 20,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    professionalSection: {
        marginTop: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 20,
    },
    specializationDropdown: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        marginTop: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    dropdownTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 6,
        paddingHorizontal: 10,
        marginBottom: 15,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 8,
        fontSize: 14,
    },
    specializationOption: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    specializationText: {
        fontSize: 14,
        color: '#333',
    },
    deleteSection: {
        marginTop: 30,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    deleteSectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
    },
    deleteDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
        marginBottom: 15,
    },
    checkboxContainer: {
        marginBottom: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 3,
    },
    deleteLink: {
        color: '#7dd3c4',
        fontSize: 14,
        textDecorationLine: 'underline',
    },
});

export default TherapistProfileSettings;