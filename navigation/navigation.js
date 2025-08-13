import { createStackNavigator } from '@react-navigation/stack';

// Import screens
import LoginScreen from '../screens/LoginScreen';
import Onboarding1 from '../screens/OnboardingScreen1';
import Onboarding2 from '../screens/OnboardingScreen2';
import Onboarding3 from '../screens/OnboardingScreen3';
import SignupScreen from '../screens/SignupScreen';
import SplashScreen from '../screens/SplashScreen';
import OTPVerificationScreen from '../screens/OTPVerification';
import DashboardScreen from '../screens/DashBoard';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ResetPasswordScreen from '../screens/PasswordResetScreen';
import UpcomingSessionsScreen from '../screens/UpcomingSessionsScreen';
import MessagingScreen from '../screens/MessagingScreen';
import NotificationScreen from '../screens/NotificationScreen';
import PeopleScreen from '../screens/PeopleScreen';
import FilterSettings from '../screens/FilterSettings';
import ClientProfileScreen from '../screens/ClientProfileScreen';
import UploadDocumentScreen from '../screens/UploadDocumentScreen';
import RescheduleScreen from '../screens/RescheduleScreen';
import TherapistProfileSettings from '../screens/TherapistProfileSettings';
import Earnings from '../screens/Earnings';

// Create stack navigator
const Stack = createStackNavigator();

function Navigation() {
    return (
        <Stack.Navigator initialRouteName="Splash">
            {/* Splash Screen */}
            <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />

            {/* Onboarding Screens */}
            <Stack.Screen name="Onboarding1" component={Onboarding1} options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding2" component={Onboarding2} options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding3" component={Onboarding3} options={{ headerShown: false }} />

            {/* Login Screen */}
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />

            {/* Sign Up Screen */}
            <Stack.Screen name="SignUp" component={SignupScreen} options={{ headerShown: false }} />
            <Stack.Screen name="OTPVerificationScreen" component={OTPVerificationScreen} options={{ headerShown: false }} />
            <Stack.Screen name="DashboardScreen" component={DashboardScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} options={{ headerShown: false }} />
            <Stack.Screen name="PasswordResetScreen" component={ResetPasswordScreen} options={{ headerShown: false }} />
            <Stack.Screen name="UpcomingSessionsScreen" component={UpcomingSessionsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MessagingScreen" component={MessagingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="NotificationScreen" component={NotificationScreen} options={{ headerShown: false }} />
            <Stack.Screen name="PeopleScreen" component={PeopleScreen} options={{ headerShown: false }} />
            <Stack.Screen name="FilterSettings" component={FilterSettings} options={{ headerShown: false }} />
            <Stack.Screen name="ClientProfileScreen" component={ClientProfileScreen} options={{ headerShown: false }} />
            <Stack.Screen name="UploadDocumentScreen" component={UploadDocumentScreen} options={{ headerShown: false }} />
            <Stack.Screen name="RescheduleScreen" component={RescheduleScreen} options={{ headerShown: false }} />
            <Stack.Screen name="TherapistProfileSettings" component={TherapistProfileSettings} options={{ headerShown: false }} />
            <Stack.Screen name="Earnings" component={Earnings} options={{ headerShown: false }} />
            {/* Add more screens as needed */}
        </Stack.Navigator>
    );
}

export default Navigation;
