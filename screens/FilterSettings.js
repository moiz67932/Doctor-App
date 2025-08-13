import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
} from 'react-native';

export default function FilterSettings({ visible, onClose }) {
    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.modalBackdrop}
                activeOpacity={1}
                onPress={onClose}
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
    );
}

const styles = StyleSheet.create({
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
