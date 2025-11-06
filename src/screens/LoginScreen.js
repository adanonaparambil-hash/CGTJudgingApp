import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Alert, ActivityIndicator } from 'react-native';
import { BlurView } from 'expo-blur';
import { useApp } from '../context/AppContext';
import colors from '../theme/colors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useApp();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'MainTabs' }],
      });
    } else {
      Alert.alert('Login Failed', result.error || 'Invalid credentials');
    }
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926' }} 
      style={styles.background}
      blurRadius={15}
    >
      <BlurView intensity={70} tint="dark" style={styles.container}>
        <Text style={styles.title}>CGT Judge Login</Text>
        <Text style={styles.subtitle}>Enter your credentials to continue</Text>

        <TextInput 
          placeholder="Judge ID / Email" 
          placeholderTextColor="#bbb" 
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput 
          placeholder="Password" 
          placeholderTextColor="#bbb" 
          secureTextEntry 
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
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
  title: {
    fontSize: 28,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
    marginBottom: 30,
  },
  input: {
    width: '100%',
    backgroundColor: colors.glass40,
    color: colors.textPrimary,
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    fontFamily: 'PoppinsRegular',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  button: {
    width: '100%',
    backgroundColor: 'rgba(65,105,225,0.4)',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(65,105,225,0.6)',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    fontSize: 18,
    textAlign: 'center',
  },
  forgotPassword: {
    marginTop: 15,
  },
  forgotPasswordText: {
    color: colors.blue,
    fontFamily: 'PoppinsRegular',
    fontSize: 14,
  },
});
