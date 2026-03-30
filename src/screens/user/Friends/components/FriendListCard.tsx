import { FlatList, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { COLORS } from "../../../../theme/color";
import Ionicons from "@react-native-vector-icons/ionicons";
import { typography } from "../../../../theme/typography";

export default function FriendListCard() {

    const dummyData = [{
        id: '1',
        name: 'John Doe',
        email: 'johndoe@example.com',
        phone: '+1 234 567 890',
        isActive: true,
    },
    {
        id: '2',
        name: 'Jane Smith',
        email: 'janesmith@example.com',
        phone: '+1 987 654 321',
        isActive: false,
    },
    {
        id: '3',
        name: 'Alice Johnson',
        email: 'alicejohnson@example.com',
        phone: '+1 555 123 456',
        isActive: false,
    },
    {
        id: '4',
        name: 'Bob Brown',
        email: 'bobbrown@example.com',
        phone: '+1 444 555 666',
        isActive: false,
    },
    {
        id: '5',
        name: 'Charlie Davis',
        email: 'charliedavis@example.com',
        phone: '+1 333 222 111',
        isActive: true,
    },
    {
        id: '6',
        name: 'Eve Wilson',
        email: 'evewilson@example.com',
        phone: '+1 222 333 444',
        isActive: false,
    }];

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    const renderItems = ({ item }: { item: typeof dummyData[0] }) => {
        return (
            <View style={styles.container}>
                <View style={styles.content}>
                    <View style={styles.textContainer}>
                        <View style={styles.iconStyle}>
                            <Ionicons name="person" size={24} color={colors.primary} />
                            <View style={[styles.activeDot, { backgroundColor: item.isActive ? colors.success : colors.error }]}></View>
                        </View>
                        <View>
                            <Text style={typography.name}>{item.name}</Text>
                            <Text style={[typography.caption, { color: colors.textSecondary }]}>
                                {item.email}
                            </Text>
                            <Text style={[typography.caption, { color: colors.textSecondary }]}>
                                {item.phone}
                            </Text>
                        </View>
                    </View>

                    <View>
                        <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.primary} />
                    </View>
                </View>
            </View>
        )
    }

    return (
        <ScrollView style={styles.scrollArea}>
            <FlatList
                data={dummyData}
                keyExtractor={(item) => item.id}
                renderItem={renderItems}
            />

        </ScrollView>
    );
}

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        scrollArea: {
            width: '100%',
            maxHeight: 410,
            marginBottom: 22,
        },
        container: {
            paddingHorizontal: 24,
            paddingVertical: 12,
            backgroundColor: colors.transparentCard,
            width: '90%',
            alignSelf: 'center',
            borderRadius: 12,
            marginBottom: 12,
        },
        content: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
        },
        textContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        iconStyle: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: colors.transparentCard,
            alignItems: 'center',
            justifyContent: 'center',
        },
        activeDot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            position: 'absolute',
            bottom: 0,
            right: 0,
            borderWidth: 2,
            borderColor: colors.transparentCard,
        }
    }) 