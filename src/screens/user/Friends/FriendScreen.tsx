import { StyleSheet, Text, useColorScheme, View } from "react-native";
import FriendListHeader from "./components/FriendListHeader";
import BackgroundCircles from "../../../components/layouts/BackgroundCircles";
import Input from "../../../components/elements/Input";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { COLORS } from "../../../theme/color";
import { typography } from "../../../theme/typography";
import FriendListCard from "./components/FriendListCard";
import StatesCard from "./components/FriendsCount";
import { dummyApiData } from "../../../constants/dummyData/friendsDummyApi";

export default function FriendScreen() {

    const schema = useColorScheme();
    const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
    const styles = createStyles(colors);

    const result = dummyApiData.reduce(
  (acc, item) => {
    acc.friendsCount += item.isFriend ? 1 : 0;

    if (item.isActive) {
      acc.activeCount += 1;
    } else {
      acc.inactiveCount += 1;
    }

    return acc;
  },
  {
    friendsCount: 0,
    activeCount: 0,
    inactiveCount: 0,
  }
);

console.log(result);

// destructure if needed
const { friendsCount, activeCount, inactiveCount } = result;

const stateData = [
    { label: 'FRIENDS', value: friendsCount, color: colors.primary },
    { label: 'ACTIVE', value: activeCount, color: colors.success },
    { label: 'OFFLINE', value: inactiveCount, color: colors.textSecondary },
];
    const [searchText, setSearchText] = useState("");
    const handleAddFriend = () => {
        // Handle add friend logic here
    };

    return (
        <BackgroundCircles>
            <FriendListHeader onAddButtonPress={handleAddFriend} />
            <StatesCard statsData={stateData}/>
            <View style={styles.searchContainer}>
                <Input
                    icon={<Ionicons name="search-outline" size={18} color={colors.textSecondary} />}
                    placeholder="Search by name, email or phone"
                    value={searchText}
                    onChangeText={setSearchText}
                    styleProps={{ backgroundColor: colors.transparentCard }}
                />
            </View>
            <Text style={styles.friendsText}>Friends - 6</Text>
            <FriendListCard/>
        </BackgroundCircles>
    );
}

const createStyles = (colors: typeof COLORS.light | typeof COLORS.dark) => StyleSheet.create({
    searchContainer: {
        width: '90%',
        marginTop: 16,
        alignSelf: 'center'
    },
    friendsText: {
        color: colors.textSecondary,
        marginTop: 16,
        paddingLeft: 26,
        fontFamily: typography.captionMediumBold.fontFamily,
        marginBottom: 12,
    }
})