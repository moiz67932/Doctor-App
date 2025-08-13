import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';

const RescheduleScreen = ({ navigation }) => {
    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');

    const onDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) {
            setDate(selectedDate);
            setSelectedDate(selectedDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }));
        }
    };

    const onTimeChange = (event, selectedTime) => {
        setShowTimePicker(false);
        if (selectedTime) {
            setTime(selectedTime);
            setSelectedTime(selectedTime.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            }));
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="#black" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Reschedule Management</Text>
            </View>

            <Text style={styles.subtitle}>Reschedule yourself and manage client's rescheduled sessions</Text>

            <View style={styles.rescheduleContainer}>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Client ID</Text>
                    <Text style={styles.value}>PSY12345</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Current Date</Text>
                    <Text style={styles.value}>20, June, 2025</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Current Time</Text>
                    <Text style={styles.value}>2:00 PM-2:45 PM</Text>
                </View>

                <View style={styles.pickerContainer}>
                    <Text style={styles.label}>Select New Date</Text>
                    <TouchableOpacity
                        style={styles.pickerButton}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={styles.pickerButtonText}>
                            {selectedDate || 'Select Date'}
                        </Text>
                        <Ionicons name="calendar-outline" size={20} color="#92c7cf" />
                    </TouchableOpacity>
                </View>

                <View style={styles.pickerContainer}>
                    <Text style={styles.label}>Select New Time</Text>
                    <TouchableOpacity
                        style={styles.pickerButton}
                        onPress={() => setShowTimePicker(true)}
                    >
                        <Text style={styles.pickerButtonText}>
                            {selectedTime || 'Select Time'}
                        </Text>
                        <Ionicons name="time-outline" size={20} color="#92c7cf" />
                    </TouchableOpacity>
                </View>

                {showDatePicker && (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={onDateChange}
                    />
                )}

                {showTimePicker && (
                    <DateTimePicker
                        value={time}
                        mode="time"
                        display="default"
                        onChange={onTimeChange}
                    />
                )}

                <TouchableOpacity
                    style={[
                        styles.rescheduleButton,
                        (!selectedDate || !selectedTime) && styles.rescheduleButtonDisabled
                    ]}
                    disabled={!selectedDate || !selectedTime}
                >
                    <Text style={styles.rescheduleButtonText}>Reschedule</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FCFD',
        padding: 20,
    },
    headerRow: {

        top: 70,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    backButton: {
        left: 90,
        top: -40,
        left: -10,
        padding: 5,

    },
    headerTitle: {
        left: -20,
        top: -10,
        fontSize: 20,
        fontWeight: '600',
        color: '#2B2E4A',
        marginLeft: 10,
    },
    subtitle: {
        top: 50,
        left: 10,
        width: '90%',
        fontSize: 14,
        color: '#7D8CAE',
        marginBottom: 20,
        marginLeft: 15,
    },
    rescheduleContainer: {
        top: 50,
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    infoRow: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        color: '#7D8CAE',
        marginBottom: 8,
    },
    value: {
        fontSize: 16,
        color: '#2B2E4A',
        fontWeight: '500',
    },
    pickerContainer: {
        marginBottom: 20,
    },
    pickerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F8FCFD',
        borderRadius: 10,
        padding: 15,
        borderWidth: 1,
        borderColor: '#E9EDF2',
    },
    pickerButtonText: {
        fontSize: 16,
        color: '#2B2E4A',
    },
    rescheduleButton: {
        backgroundColor: '#92c7cf',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        alignSelf: 'center',
        marginTop: 20,
        width: '100%',
    },
    rescheduleButtonDisabled: {
        opacity: 0.7,
    },
    rescheduleButtonText: {
        fontSize: 16,
        color: '#FFFFFF',
        fontWeight: '600',
        textAlign: 'center',
    },
});

export default RescheduleScreen;
