import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import BackgroundCircles from "../../components/layouts/BackgroundCircles";
import { COLORS } from "../../theme/color";
import { typography } from "../../theme/typography";
import Ionicons from "@react-native-vector-icons/ionicons";
import Input from "../../components/elements/Input";
import { useState } from "react";
import Button from "../../components/elements/Button";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../types/StackParams/AuthStackPatams";

export default function PhoneNumberVerify() {

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);
    const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList, 'PhoneVerify'>>();

    const [phoneNumber, setPhoneNumber] = useState('');
    const [error, setError] = useState('');

    return (
        <BackgroundCircles>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.container} keyboardDismissMode='interactive'>
                    <View>
                        <Text style={[typography.body, styles.title]}>Almost there</Text>
                    </View>
                    
                    <View style={styles.surfaceCard}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <View style={styles.avatarCircle}><Text style={typography.body}>A</Text></View>
                        </View>
                        <View style={styles.userDetails}>
                        <Text style={typography.name}>Arjun</Text>
                        <View style={styles.emailArea}>
                            <Text style={{ color: colors.textSecondary }}>arjun@gmail.com</Text>
                            <Ionicons name="checkmark-circle" size={16} color={colors.success} style={{ marginLeft: 6 }} />
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 4 }}>
                        </View>
                        </View>
                    </View>

                    <View style={styles.surfaceCard}>
                        <Text style={[typography.caption, styles.verificationInfoText]}><Text style={{ color: colors.primary, fontWeight: '400' }}> Name & email </Text>are from your Google account. We just need your <Text style={{ color: colors.primary, fontWeight: '400' }}>phone number</Text> to complete your Sakha.</Text>
                    </View>

                    <View style={{ marginTop: 38 }}>

                    <Input
                    label="Phone Number"
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    placeholder="Enter your phone number"
                    keyboardType="phone-pad"
                    error={error}
                    icon={<Ionicons name="call-outline" size={18} color="black" />}
                    verifyReq={true}
                    isVerified={false}
                    onVerifyPress={() => console.log('Verify phone number')}
                    />
                    </View>
                    <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 1 }]}> Your phone is used to verify your identity and help group members find you. We never share it publicly.</Text>
                
                <Button
                label="Join Sakha"
                onPress={() => navigation.navigate('AccountCreated')}
                style={{ marginTop: 48 }}
                />
                </ScrollView>
            </KeyboardAvoidingView>
        </BackgroundCircles>
    );
}

const createStyles = (colors: any) =>
    StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    title: {
        paddingTop: 38,
        paddingLeft: 14,
    },
    surfaceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 18,
        backgroundColor: colors.transparentCard,
        borderRadius: 14,
        padding: 24,
    },
    avatarCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.transparentCard,
        alignItems: 'center',
        justifyContent: 'center',
    },
    userDetails: {
        marginLeft: 12,
    },
    emailArea: {
        flexDirection: 'row',
         alignItems: 'center'
    },
    verificationInfoText: {
        color: colors.textSecondary,
    }
})