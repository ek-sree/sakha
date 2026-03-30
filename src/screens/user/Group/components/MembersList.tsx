import { FlatList, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../../../theme/color";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function MembersList() {

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    const taskDummyData = [
        { id: 1, name: 'Project Alpha', taskCount: 12, status: 'active' },
        { id: 2, name: 'Website Redesign', taskCount: 8, status: 'completed' },
        { id: 3, name: 'Mobile App', taskCount: 15, status: 'active' },
        { id: 4, name: 'Marketing Campaign', taskCount: 6, status: 'pending' },
        { id: 5, name: 'Client Onboarding', taskCount: 10, status: 'completed' },
        { id: 6, name: 'Bug Fix Sprint', taskCount: 7, status: 'active' },
        { id: 7, name: 'UI Improvements', taskCount: 9, status: 'pending' },
        { id: 8, name: 'Backend Refactor', taskCount: 14, status: 'active' },
        { id: 9, name: 'Testing Phase', taskCount: 5, status: 'completed' },
        { id: 10, name: 'Deployment Prep', taskCount: 4, status: 'pending' },
    ];

    const statusBackgroundColors: Record<string, string> = {
        active: colors.circle,
        completed: colors.success,
        pending: colors.warning,
    };

    const renderItem = ({ item }: { item: typeof taskDummyData[0] }) => (
        <View style={styles.cardContainer}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Ionicons name="person-circle" size={40} color={colors.primary} />
                <View>
                    <Text style={{ color: colors.textPrimary, fontWeight: '500' }}>John Doe</Text>
                    <Text style={{ color: colors.textSecondary, fontSize: 12, paddingTop: 2 }}>{item.taskCount} tasks</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10 }}>
                    <Text style={{ color: colors.textSecondary, fontSize: 12, paddingTop: 2 }}>{item.name}</Text>
                </View>
            </View>
            <Text style={[styles.statusText, { backgroundColor: statusBackgroundColors[item.status] }]}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</Text>
        </View>
    )


    return (
            <View style={styles.container}>
                <FlatList
                    data={taskDummyData}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    style={{ maxHeight: 400 }}
                />
            </View>
    );
}

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 24,
        marginTop: 12,
    },
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 18,
        marginBottom: 12,
        backgroundColor: colors.transparentCard,
    },
    statusText: {
        color: colors.textPrimary,
        fontWeight: '500',
        borderRadius: 10,
        paddingHorizontal: 8,
        paddingVertical: 4,
        fontSize: 10,
    }
})