import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    Modal,
} from 'react-native';

const { width } = Dimensions.get('window');

const menuItems = [
    { id: 'business', title: 'Business', icon: '🍽️' },
    { id: 'subscription', title: 'Subscription', icon: '📱' },
    { id: 'leave-request', title: 'Leave Request', icon: '📝' },
    { id: 'security', title: 'Security', icon: '🛡️' },
    { id: 'help', title: 'Help', icon: '❓' },
    { id: 'feedback', title: 'Feedback', icon: '⭐' },
];

const MenuModal = ({ isVisible, onClose, onItemPress }) => {
    return (
        <Modal
            visible={isVisible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.container}>
                    <View style={styles.header}>
                            <Text style={styles.title}>MENU</Text> 
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                    </View>


                    <View style={styles.menuItems}>
                        {menuItems.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.menuItem}
                                onPress={() => {
                                    console.log('Menu item clicked:', item.title);
                                    onItemPress(item.id);
                                    onClose();
                                }}
                            >
                                <Text style={styles.menuIcon}>{item.icon}</Text>
                                <Text style={styles.menuTitle}>{item.title}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={styles.footer}>
                        <TouchableOpacity

                            style={styles.signOutButton}>
                            <Text style={styles.signOutText}>Sign-out →</Text>
                        </TouchableOpacity>
                        <Text style={styles.version}>Version : 01</Text>
                    </View>
                </View>
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                />
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        flexDirection: 'row',
        justifyContent: 'flex-start',
    },
    backdrop: {
        flex: 1,
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: width * 0.8,
    },
    container: {
        width: width * 0.8,
        height: '100%',
        backgroundColor: '#FF5722',
        paddingTop: 50,
        paddingHorizontal: 20,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 15,
        borderTopRightRadius: 0,
        borderBottomRightRadius: 0,
    },
    header: {
        flexDirection: 'row',
        alignItems:'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    closeButton: {
        padding: 10,
    },
    closeText: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    title: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    menuItems: {
        flex: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.2)',
    },
    menuIcon: {
        fontSize: 20,
        marginRight: 15,
        width: 30,
    },
    menuTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
    footer: {
        paddingBottom: 50,
    },
    signOutButton: {
        paddingVertical: 15,
        marginBottom: 20,
    },
    signOutText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
    version: {
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 14,
    },
});

export default MenuModal;
