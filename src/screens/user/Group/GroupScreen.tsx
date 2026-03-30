import { StyleSheet, Text, useColorScheme, View, TouchableOpacity } from "react-native";
import StatesCard from "../Friends/components/FriendsCount";
import BackgroundCircles from "../../../components/layouts/BackgroundCircles";
import { COLORS } from "../../../theme/color";
import Ionicons from "@react-native-vector-icons/ionicons";
import { typography } from "../../../theme/typography";
import Input from "../../../components/elements/Input";
import MembersList from "./components/MembersList";

export default function GroupScreen() {
    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    const statusData = [
        { label: 'MEMBER', value: 12 },
        { label: 'TASKS', value: 8 },
        { label: 'DONE', value: 4 },
    ];

    return (
        <BackgroundCircles>
            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Text style={[typography.name]}>House Group</Text>
                    <TouchableOpacity style={styles.editGroupContainer}>
                        <Ionicons name="pencil" size={14} color={colors.primary} />
                    </TouchableOpacity>
                </View>
                <StatesCard statsData={statusData} />
                <View style={{ width: '100%', paddingHorizontal: 24, marginTop: 12 }}>
                    <Input
                        icon={<Ionicons name="search" size={16} color={colors.textPrimary} />}
                        placeholder="Search member or task"
                    />
                </View>
                <View style={styles.memberListContainer}>
                    <Text style={[typography.name, { color: colors.textSecondary }]}>Member</Text>
                    <View style={styles.addMemberContainer}>
                        <Ionicons name='add' size={14} color={colors.primary} />
                        <Text style={[ { color: colors.primary }]}>Add Member</Text>
                    </View>
                </View>
                <MembersList />
            </View>
        </BackgroundCircles>
    );
}

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    container: {
        paddingTop: 34,
        marginTop: 44,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    editGroupContainer: {
        backgroundColor: colors.transparentCard,
        marginLeft: 8,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 6,
        borderRadius: 10,
    },
    memberListContainer: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
    },
    addMemberContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        padding: 6,
        borderRadius: 10,
    }
})