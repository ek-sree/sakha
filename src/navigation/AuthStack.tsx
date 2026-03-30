import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/auth/LoginScreen";
import SplashScreen from "../screens/auth/SplashScreen";
import SignUpScreen from "../screens/auth/SignUpScreen";
import PhoneNumberVerify from "../screens/auth/PhoneNumberVerify";
import AccountCreated from "../screens/auth/AccountCreated";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="PhoneVerify" component={PhoneNumberVerify} />
      <Stack.Screen name="AccountCreated" component={AccountCreated} />
    </Stack.Navigator>
  );
}