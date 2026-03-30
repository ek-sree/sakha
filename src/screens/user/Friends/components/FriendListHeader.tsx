import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../../../theme/color";
import { typography } from "../../../../theme/typography";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function FriendListHeader({  onAddButtonPress }: { onAddButtonPress: () => void }) {

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    return (
        <View style={styles.container}>
            <View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View>
                    <Text style={typography.name}>Friends</Text>
                    <Text style={typography.captionMediumBold}>My Circles</Text>
                    </View>
                </View>
            </View>
            <Pressable onPress={onAddButtonPress}>
                <View style={styles.addFriendBtn}>
                    <Ionicons name="person-add-outline" size={18} color={colors.buttonText} />
                </View>
            </Pressable>
        </View>
    );
}

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        container: {
            paddingTop: 86,
            paddingHorizontal: 24,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        },
        addFriendBtn: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
            backgroundColor: colors.primary,
            paddingHorizontal: 12,
            paddingVertical: 12,
            borderRadius: 20,
        }
    })