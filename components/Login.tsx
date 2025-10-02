import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Dimensions,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;
const isSmallDevice = height < 700;

interface LoginProps {
  onLogin: (user: { email: string; name: string }) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Campos requeridos', 'Por favor completa todos los campos obligatorios');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Correo inválido', 'Por favor ingresa una dirección de correo electrónico válida');
      return;
    }

    if (isSignUp && !name) {
      Alert.alert('Nombre requerido', 'Por favor ingresa tu nombre completo para registrarte');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Contraseña muy corta', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        email,
        name: name || email.split('@')[0]
      });

      Alert.alert(
        '¡Bienvenido!',
        `¡${isSignUp ? 'Cuenta creada' : 'Sesión iniciada'} exitosamente!`
      );
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View style={{ flex: 1 }}>
        <LinearGradient
          colors={['#667EEA', '#764BA2', '#2A2A72']}
          style={StyleSheet.absoluteFill}
        />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="partly-sunny" size={isTablet ? 80 : 60} color="white" />
              <Text style={styles.title}>ClimaApp</Text>
              <Text style={styles.subtitle}>
                Tu pronóstico del tiempo confiable
              </Text>
            </View>

            <Text style={styles.authTitle}>
              {isSignUp ? 'Crear Nueva Cuenta' : 'Iniciar Sesión'}
            </Text>
            <Text style={styles.authSubtitle}>
              {isSignUp ? 'Regístrate para comenzar' : 'Ingresa a tu cuenta'}
            </Text>
          </View>

          <View style={styles.form}>
            {isSignUp && (
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={isTablet ? 24 : 20} color="#666" />
                <TextInput
                  style={styles.input}
                  placeholder="Nombre completo"
                  placeholderTextColor="#999"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  editable={!isLoading}
                />
              </View>
            )}

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={isTablet ? 24 : 20} color="#666" />
              <TextInput
                style={styles.input}
                placeholder="correo@ejemplo.com"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                editable={!isLoading}
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={isTablet ? 24 : 20} color="#666" />
              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                editable={!isLoading}
              />
            </View>

            <TouchableOpacity
              style={[
                styles.authButton,
                isLoading && styles.authButtonDisabled
              ]}
              onPress={handleAuth}
              disabled={isLoading}
            >
              {isLoading ? (
                <Text style={styles.authButtonText}>Procesando...</Text>
              ) : (
                <Text style={styles.authButtonText}>
                  {isSignUp ? 'Crear Cuenta' : 'Iniciar Sesión'}
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.switchModeButton}
              onPress={() => setIsSignUp(!isSignUp)}
              disabled={isLoading}
            >
              <Text style={styles.switchModeText}>
                {isSignUp
                  ? '¿Ya tienes una cuenta? '
                  : '¿No tienes una cuenta? '}
                <Text style={styles.switchModeHighlight}>
                  {isSignUp ? 'Inicia sesión aquí' : 'Regístrate aquí'}
                </Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.features}>
              <Text style={styles.featuresTitle}>Con ClimaApp puedes:</Text>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                <Text style={styles.featureText}>Ver pronósticos precisos</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                <Text style={styles.featureText}>Recibir alertas personalizadas</Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                <Text style={styles.featureText}>Acceder a mapas satelitales</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: isTablet ? 40 : 20,
    minHeight: height,
  },
  header: {
    alignItems: 'center',
    marginBottom: isTablet ? 50 : 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: isTablet ? 30 : 20,
  },
  title: {
    fontSize: isTablet ? 42 : 32,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: isTablet ? 18 : 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 6,
    textAlign: 'center',
  },
  authTitle: {
    fontSize: isTablet ? 28 : 22,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  authSubtitle: {
    fontSize: isTablet ? 16 : 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 6,
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 24,
    padding: isTablet ? 32 : 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingHorizontal: isTablet ? 20 : 16,
    marginBottom: 16,
    height: isTablet ? 60 : 50,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: isTablet ? 18 : 16,
    color: '#333',
    fontWeight: '500',
  },
  authButton: {
    backgroundColor: '#667EEA',
    borderRadius: 16,
    height: isTablet ? 60 : 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#667EEA',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  authButtonDisabled: {
    backgroundColor: '#9AA5B8',
    shadowOpacity: 0.1,
  },
  authButtonText: {
    color: 'white',
    fontSize: isTablet ? 20 : 18,
    fontWeight: 'bold',
  },
  switchModeButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  switchModeText: {
    color: '#64748B',
    fontSize: isTablet ? 16 : 14,
    textAlign: 'center',
  },
  switchModeHighlight: {
    color: '#667EEA',
    fontWeight: 'bold',
  },
  features: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  featuresTitle: {
    fontSize: isTablet ? 18 : 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
    textAlign: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    marginLeft: 8,
    fontSize: isTablet ? 16 : 14,
    color: '#64748B',
    fontWeight: '500',
  },
});

export default Login;