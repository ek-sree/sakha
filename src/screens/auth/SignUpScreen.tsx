import { Dimensions, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import React, { Component, useState } from 'react'
import BackgroundCircles from '../../components/layouts/BackgroundCircles'
import { typography } from '../../theme/typography'
import { COLORS } from '../../theme/color';
import Input from '../../components/elements/Input';
import Button from '../../components/elements/Button';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/StackParams/AuthStackPatams';
import { IMAGES } from '../../constants/image';
import { validate } from '../../utils/validation';
import OtpVerifyModal from '../../components/common/OtpModal';

const { width } = Dimensions.get('window');


export default function SignUpScreen() {
    const scheme = useColorScheme();
    const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList, 'SignUp'>>();

    const [name, setName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ name?: string; phoneNumber?: string; email?: string; password?: string }>({});

    const [isPhoneVerified, setIsPhoneVerified] = useState(false);
    const [isEmailVerified, setIsEmailVerified] = useState(false);
    const [showPhoneVerifyModal, setShowPhoneVerifyModal] = useState(false);
    const [showEmailVerifyModal, setShowEmailVerifyModal] = useState(false);


    const handleSubmit = () => {
        if (!validate(name, phoneNumber, email, password, setErrors)) return;
        // proceed with sign-in

        // Handle form submission logic here
        console.log('Name:', name);
        console.log('Phone Number:', phoneNumber);
        console.log('Email:', email);
        console.log('Password:', password);
    }

    return (
        <>
            <BackgroundCircles>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}>
                    <ScrollView contentContainerStyle={styles.container} keyboardDismissMode='interactive'>

                        <View style={styles.header}>
                            <Text style={styles.title}>Create Account</Text>
                        </View>

                        {/* Google button */}
                        <TouchableOpacity style={[styles.googleBtn, { borderColor: colors.surface }]} activeOpacity={0.8}>
                            <View style={styles.googleIconPlaceholder}>
                                <View>
                                    <Image source={IMAGES.ICONS.google} style={{ width: 28, height: 28 }} />
                                </View>
                            </View>
                            <Text style={[typography.button, { color: colors.textPrimary }]}>Continue with Google</Text>
                        </TouchableOpacity>

                        {/* Divider */}
                        <View style={styles.dividerRow}>
                            <View style={[styles.divider, { borderBottomColor: colors.surface }]} />
                            <Text style={[typography.caption, { color: colors.textSecondary, marginHorizontal: 12 }]}>or</Text>
                            <View style={[styles.divider, { borderBottomColor: colors.surface }]} />
                        </View>


                        <Input
                            label='Name'
                            placeholder='Enter your name'
                            onChangeText={t => { setName(t); if (errors.name) setErrors(e => ({ ...e, name: undefined })); }}
                            icon={<Ionicons name='person-outline' size={18} color='black' />}
                            error={errors.name}
                        />

                        <Input
                            label='Phone Number'
                            placeholder='Enter your phone number'
                            onChangeText={t => { setPhoneNumber(t); if (errors.phoneNumber) setErrors(e => ({ ...e, phoneNumber: undefined })); }}
                            icon={<Ionicons name='call-outline' size={18} color='black' />}
                            error={errors.phoneNumber}
                            keyboardType='phone-pad'
                            verifyReq={!isPhoneVerified}
                            isVerified={isPhoneVerified}
                            onVerifyPress={() => setShowPhoneVerifyModal(true)}
                        />

                        <Input
                            label='Email'
                            placeholder='Enter your email'
                            onChangeText={t => { setEmail(t); if (errors.email) setErrors(e => ({ ...e, email: undefined })); }}
                            icon={<Ionicons name='mail-outline' size={18} color='black' />}
                            error={errors.email}
                            keyboardType='email-address'
                            autoCapitalize='none'
                            verifyReq={!isEmailVerified}
                            isVerified={isEmailVerified}
                            onVerifyPress={() => setShowEmailVerifyModal(true)}
                        />

                        <Input
                            label='Password'
                            placeholder='Enter your password'
                            onChangeText={t => { setPassword(t); if (errors.password) setErrors(e => ({ ...e, password: undefined })); }}
                            icon={<Ionicons name='lock-closed-outline' size={18} color='black' />}
                            error={errors.password}
                            secureTextEntry
                        />
                        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2, marginBottom: 24 }]}>1 upper case letter, 1 lower case letter, 1 number, 1 special character</Text>

                        <Button
                            label="Sign Up"
                            onPress={handleSubmit}
                            style={{ width: width - 48 }}
                        />
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={[typography.caption, { color: colors.textSecondary, textAlign: 'center', paddingTop: 14 }]}>Already a member of Sakha? <Text style={[typography.caption, { color: colors.textPrimary, fontWeight: '600' }]}>Sign in →</Text></Text>
                        </TouchableOpacity>
                    </ScrollView>
                </KeyboardAvoidingView>
            </BackgroundCircles>
            <OtpVerifyModal
                visible={showEmailVerifyModal}
                type="email"
                target={email}
                onVerify={async (code) => {
                    console.log('Verifying email with code:', code);
                }}
                onResend={async () => console.log('Resending email verification code to:', email)}
                onClose={() => setShowEmailVerifyModal(false)}
            />
        </>
    )
}


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        paddingTop: 28,
        paddingBottom: 30,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 20,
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
})