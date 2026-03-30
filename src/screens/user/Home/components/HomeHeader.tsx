import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../../../theme/color";
import { typography } from "../../../../theme/typography";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function HomeHeader({ name, onAvatarPress }: { name: string; onAvatarPress: () => void }) {

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    return (
        <View style={styles.container}>
            <View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={styles.avatarCircle}><Text style={typography.body}>A</Text></View>
                    <View>
                    <Text >Good Morning</Text>
                    <Text style={typography.body}>{name}</Text>
                    </View>
                </View>
            </View>
            <Pressable onPress={onAvatarPress}>
                <View style={styles.avatarCircle}>
                    <View style={styles.notificationRedDot}></View>
                    <Ionicons name="notifications-outline" size={18} color={colors.textPrimary} />
                </View>
            </Pressable>
        </View>
    );
}

const createStyles = (colors: any) =>
    StyleSheet.create({
        container: {
            paddingTop: 86,
            paddingHorizontal: 24,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        avatarCircle: {
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: colors.transparentCard,
            alignItems: 'center',
            justifyContent: 'center',
        },
        notificationRedDot:{
            position: 'absolute',
            top: 1,
            right: 6,
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: colors.error,
        }
    })