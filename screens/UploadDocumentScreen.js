import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const UploadDocumentScreen = ({ navigation }) => (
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FCFD',
    },
    uploadContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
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
});

export default UploadDocumentScreen;
