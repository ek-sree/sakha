import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../../theme/color";
import Ionicons from "@react-native-vector-icons/ionicons";
import { typography } from "../../../theme/typography";
import Button from "../../../components/elements/Button";
import GroupCard from "./components/GroupCard";

interface YourGroupProps {
    groups: IGroupCardData[];
    onDeleteGroup: (id: string) => void;
}

export default function YourGroup({ groups, onDeleteGroup }: YourGroupProps) {

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    return (
        <View style={styles.constainer}>
            <View style={styles.content}>
                <Text style={typography.name}>Your Group</Text>
                <Pressable style={[styles.addNewGroupText]}>
                    <Ionicons name="add-circle" size={20} color={colors.primary} />
                    <Text style={{ color: colors.primary, fontWeight: '500' }}>
                        New Group
                    </Text>
                </Pressable>
            </View>
            {groups.length === 0 && (
                <Button
                    icon={<Ionicons name="add" size={16} color={colors.primary} />}
                    label="Add Group"
                    onPress={() => console.log('Add Group Pressed')}
                    style={{ marginTop: 16, width: '90%', borderStyle: 'dashed', borderWidth: 1 }}
                    variant="outline"
                />
            )}

            <GroupCard groups={groups} onDeleteGroup={onDeleteGroup} />
        </View>
    );
}

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    constainer: {
        marginTop: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        width: '90%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    addNewGroupText: {
        flexDirection: 'row',
        alignItems: 'center',
        color: colors.primary,
        fontWeight: '500',
        gap: 1,
    }
})