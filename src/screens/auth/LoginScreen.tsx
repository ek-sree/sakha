import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import BackgroundCircles from '../../components/layouts/BackgroundCircles';
import Button from '../../components/elements/Button';
import { COLORS } from '../../theme/color';
import { typography } from '../../theme/typography';
import Input from '../../components/elements/Input';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/StackParams/AuthStackPatams';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  

  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList, 'Login'>>();

  return (
    <BackgroundCircles>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={[typography.heading, styles.title, { color: colors.primary }]}>Welcome back</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: 2 }]}>Sign in to your Sakha</Text>
          </View>

          {/* Google button */}
          <TouchableOpacity style={[styles.googleBtn, { borderColor: colors.surface }]} activeOpacity={0.8}>
            <View style={styles.googleIconPlaceholder}>
              <Text style={{ fontSize: 18 }}>G</Text>
            </View>
            <Text style={[typography.button, { color: colors.textPrimary }]}>Continue with Google</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={[styles.divider, { borderBottomColor: colors.surface }]} />
            <Text style={[typography.caption, { color: colors.textSecondary, marginHorizontal: 12 }]}>or</Text>
            <View style={[styles.divider, { borderBottomColor: colors.surface }]} />
          </View>

          {/* Email input */}
            <Input
              label="EMAIL OR PHONE"
              value={email}
              onChangeText={t => { setEmail(t); if (errors.email) setErrors(e => ({ ...e, email: undefined })); }}
              error={errors.email}
              icon={<Ionicons name='mail-outline' size={18} color='black' />}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

          {/* Password input */}
        <Input
            label="PASSWORD"
            value={password}
            onChangeText={t => { setPassword(t); if (errors.password) setErrors(e => ({ ...e, password: undefined })); }}
            error={errors.password}
            icon={<Ionicons name='lock-closed-outline' size={18} color='black' />}
            placeholder="Enter your password"
            secureTextEntry
          />

          <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 8 }}>
            <Text style={[typography.caption, { color: '#8C7AE6' }]}>Forgot password?</Text>
          </TouchableOpacity>

          <View style={{ marginTop: 20 }}>
            <Button label="Sign in" onPress={() => {}} style={{ width: width - 48 }} />
          </View>

          <View style={styles.footerRow}>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>New to Sakha? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={[typography.caption, { color: colors.textPrimary, fontWeight: '600' }]}>Create account →</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </BackgroundCircles>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 8,
    paddingBottom: 30,
  },
  title: {
    fontSize: 44,
    lineHeight: 48,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 18,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    gap: 12,
  },
  googleIconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  divider: {
    flex: 1,
    borderBottomWidth: 1,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
  inputIcon: {
    marginRight: 12,
    fontSize: 18,
    color: '#9A94A6',
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  footerRow: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
});