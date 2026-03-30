import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/user/Home/HomeScreen";
import TaskScreen from "../screens/user/Task/TaskScreen";
import FriendScreen from "../screens/user/Friends/FriendScreen";
import GlassTabBar, { TabConfig } from "../components/layouts/GlassTabBar";
import HomeStack from "./HomeStack/HomeStack";

const Tab = createBottomTabNavigator();

// ─── Define icons & labels here, per navigator ───────────────────────────────
const USER_TAB_CONFIG: Record<string, TabConfig> = {
  Home:    { icon: 'home-outline',     iconActive: 'home',     label: 'Home'    },
  Tasks:   { icon: 'checkbox-outline', iconActive: 'checkbox', label: 'Tasks'   },
  Friends: { icon: 'people-outline',   iconActive: 'people',   label: 'Friends' },
  Profile: { icon: 'person-outline',   iconActive: 'person',   label: 'Profile' },
};

export default function UserTabs() {
  return (
    <Tab.Navigator
      tabBar={props => <GlassTabBar {...props} tabConfig={USER_TAB_CONFIG} />}
       screenOptions={{
        headerShown: false,
        lazy: true,           // ← don't render screens until first visited
        freezeOnBlur: true,   // ← freeze inactive screens, stops re-render flash
      }}
    >
      <Tab.Screen name="Home"    component={HomeStack}   />
      <Tab.Screen name="Tasks"   component={TaskScreen}   />
      <Tab.Screen name="Friends" component={FriendScreen} />
      <Tab.Screen name="Profile" component={TaskScreen}   />
    </Tab.Navigator>
  );
}
