import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { BlurView } from 'expo-blur';
import { useApp } from '../context/AppContext';
import colors from '../theme/colors';

export default function ProfileScreen({ navigation }) {
  const { judge, logout } = useApp();

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926' }} 
      style={styles.background}
      blurRadius={15}
    >
      <BlurView intensity={70} tint="dark" style={styles.container}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>👤</Text>
          </View>
          <Text style={styles.judgeName}>{judge?.name || 'Judge'}</Text>
          <Text style={styles.judgeId}>ID: {judge?.id || 'N/A'}</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => {}}>
          <Text style={styles.buttonText}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </BlurView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center'
  },
  container: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    backgroundColor: colors.glass60,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(65,105,225,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'rgba(65,105,225,0.6)',
  },
  avatar: {
    fontSize: 50,
  },
  judgeName: {
    fontSize: 24,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    marginBottom: 5,
  },
  judgeId: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
  },
  button: {
    width: '100%',
    backgroundColor: 'rgba(65,105,225,0.3)',
    paddingVertical: 15,
    borderRadius: 10,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(65,105,225,0.5)',
  },
  logoutButton: {
    backgroundColor: 'rgba(220,20,60,0.3)',
    borderColor: 'rgba(220,20,60,0.5)',
    marginTop: 10,
  },
  buttonText: {
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    fontSize: 16,
    textAlign: 'center',
  },
});

