import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../theme/color";

export default function Header({ name, onAvatarPress }: { name: string; onAvatarPress: () => void }) {

        const schema = useColorScheme();
        const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
        const styles = createStyles(colors);

        return (
            <View style={styles.container}>
                <Text>{name}</Text>
                <Pressable onPress={onAvatarPress}>
                    <Text>Avatar</Text>
                </Pressable>
            </View>
        );
}

const createStyles = (colors: any) => 
     StyleSheet.create({
        container: {
            position: 'absolute',
             top: 0,
             left: 0,
             right: 0,
             borderBottomWidth: 1,
             borderBottomColor: colors.background, 
             paddingVertical: 12,
             paddingHorizontal: 24,
            paddingTop: 86,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
        }
     })