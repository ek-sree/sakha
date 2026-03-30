import { View } from "react-native";
import BackgroundCircles from "../../../components/layouts/BackgroundCircles";
import HomeHeader from "./components/HomeHeader";
import SwitchTabBar from "./components/SwitchTabBar";
import OverViewCard from "./components/OverViewCard";
import YourGroup from "./YourGroup";
import { useEffect, useState } from "react";
import { dummyGroupData } from "../../../constants/dymmyData";

export default function HomeScreen() {

    const TAB_CONFIG = [
        { key: 'your_groups', label: 'Your Groups' },
        { key: 'you_in_groups', label: 'You in Group' },
    ];

    const [groupList, setGroupList] = useState<IGroupCardData[]>(dummyGroupData);
    const [activeTab, setActiveTab] = useState<string>('your_groups');

    console.log('activeTab: ', activeTab);

    const handleDeleteGroup = (id: string) => {
        setGroupList((prev) => prev.filter((g) => g.id !== id));
    }

    useEffect(() => {
        if (activeTab === 'your_groups') {
            // either re-fetch from API
            // or reset to current source
            setGroupList(dummyGroupData);
        }
    }, [activeTab]);
    return (
        <BackgroundCircles>
            <HomeHeader name="Sreehari" onAvatarPress={() => { }} />
            <SwitchTabBar
                tabs={TAB_CONFIG}
                activeKey={activeTab}
                onChange={(key) => setActiveTab(key)}
            />
            {activeTab === 'your_groups' && (
                <>
                    <OverViewCard />
                    <YourGroup groups={groupList} onDeleteGroup={handleDeleteGroup}/>
                </>)}
        </BackgroundCircles>
    );
}