import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { COLORS } from '../../theme/color';
import { typography } from '../../theme/typography';

export type StatItem = { label: string; value: number | string; color?: string };

export type StatesCardProps = {
    statsData?: StatItem[];
    showSendable?: boolean;
    sendableAmount?: number | string;
};

export const StatCard: React.FC<{ item: StatItem; styles: ReturnType<typeof createStyles> }> = ({ item, styles }) => {
    return (
        <View style={styles.card}>
            <Text style={[typography.captionMediumBold, { color: item.color }]}>{item.value}</Text>
            <Text style={styles.cardText}>{item.label}</Text>
        </View>
    );
};

const StatesCard: React.FC<StatesCardProps> = ({ statsData }) => {
    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    return (
        <View style={styles.container}>
            {statsData?.map((item, idx) => (
                <StatCard key={idx} item={item} styles={styles} />
            ))}
        </View>
    );
};

export default StatesCard;

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    container: {
        paddingHorizontal: 24,
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: colors.transparentCard,
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
    },
    cardText: {
        color: colors.textSecondary,
        fontFamily: typography.captionMediumBold.fontFamily,
    }
});
