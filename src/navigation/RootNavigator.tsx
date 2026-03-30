import { NavigationContainer } from "@react-navigation/native";
import AuthStack from "./AuthStack";
import UserTabs from "./UserStack";


export default function RootNavigator() {
  const user = true;

  return (
    <NavigationContainer>
      {user ? <UserTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}