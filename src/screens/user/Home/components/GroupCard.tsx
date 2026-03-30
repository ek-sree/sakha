import {
  StyleSheet,
  Text,
  useColorScheme,
  View,
  FlatList,
} from "react-native";
import { COLORS } from "../../../../theme/color";
import SwipeableGroupCard from "../../../../components/layouts/SwipeableGroupCard";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../../../../types/StackParams/HomeStackParams";

interface GroupCardProps {
  groups: IGroupCardData[];
  onDeleteGroup: (id: string) => void;
}

type HomeNavProp = NativeStackNavigationProp<HomeStackParamList>;

export default function GroupCard({ groups, onDeleteGroup }: GroupCardProps) {
  const schema = useColorScheme();
  const colors = schema === "dark" ? COLORS.dark : COLORS.light;
  const styles = createStyles(colors);
  const navigation = useNavigation<HomeNavProp>();

  return (
    <View style={{ width: "100%", alignItems: "center" }}>
      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        style={styles.scrollArea}
        contentContainerStyle={{ alignItems: "center", paddingVertical: 2 }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        renderItem={({ item }) => (
          <SwipeableGroupCard
            item={item}
            colors={colors}
            styles={styles}
            startIcon="person"
            actionIcon="trash"
            onDelete={(id) => onDeleteGroup(id)}
            onPress={() =>
              navigation.navigate("GroupDetails", { groupId: item.id })
            }
          />
        )}
      />
    </View>
  );
}

type ThemeColors = typeof COLORS.light | typeof COLORS.dark;

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    container: {
      marginTop: 18,
      alignItems: "center",
      width: "90%",
      backgroundColor: colors.transparentCard,
      borderRadius: 20,
    },
    content: {
      width: "90%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 12,
    },
    iconStyle: {
      backgroundColor: colors.transparentCard,
      borderRadius: 10,
      padding: 8,
    },
    groupName: {
      color: colors.textPrimary,
      marginTop: 8,
    },
    scrollArea: {
      width: "100%",
      maxHeight: 320,
      marginBottom: 22,
    },
    actionIconStyle: {
      backgroundColor: colors.transparentCard,
      position: "absolute",
      right: -2,
      top: "30%",
      transform: [{ translateY: -12 }],
      borderRadius: 10,
      padding: 8,
    },
  });