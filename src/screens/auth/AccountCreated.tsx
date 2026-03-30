import { Image, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../theme/color";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../types/StackParams/AuthStackPatams";
import BackgroundCircles from "../../components/layouts/BackgroundCircles";
import { IMAGES } from "../../constants/image";
import { typography } from "../../theme/typography";
import Button from "../../components/elements/Button";
import SurfaceCardComponent from "../../components/layouts/SurfaceCard";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function AccountCreated() {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList, 'AccountCreated'>>();

  return (
    <BackgroundCircles>
        <ScrollView contentContainerStyle={styles.container} keyboardDismissMode='interactive'>
        <View style={{ paddingTop: 100 }}>
            <Image source={scheme === 'dark' ? IMAGES.LOGO.light : IMAGES.LOGO.dark} style={styles.imageStyle} />
        <Text style={[typography.body, { color: colors.textPrimary, textAlign: 'center', marginTop: 24 }]}>
          You're in, Arjun
        </Text>
        <Text style={[typography.captionMedium, { color: colors.textSecondary, textAlign: 'center', marginTop: 8, width: '70%', alignSelf: 'center' }]}>
          Your Sakha is ready. Start by creating your first group or inviting your people.
        </Text>

        <View>
            <SurfaceCardComponent>
                <View>
                <View style={styles.verifyInfoText}>
                    <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                    <Text>Phone: +91 1234567890</Text>
                </View>
                <View style={styles.verifyInfoText}>
                    <Ionicons name="checkmark-circle" size={18} color={colors.success} />
                    <Text>Email: example@example.com</Text>
                </View>
                </View>
            </SurfaceCardComponent>
        </View>

        <Button
        label="Get Started"
        onPress={() => navigation.navigate('Splash')}
        style={{ marginTop: 40 }}

        />
        </View>
        </ScrollView>
    </BackgroundCircles>
  );
}

const styles = StyleSheet.create({
     container: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    imageStyle: {
        width: 100, 
        height: 100, 
        alignSelf: 'center', 
        marginTop: 100
    },
    verifyInfoText: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        textAlign: 'center',
        marginTop: 2,
        paddingTop: 4,
    },
});