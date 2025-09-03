import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/Home';
import LoginScreen from './src/Login';
import SignUpScreen from './src/screens/SignUp';
import ProfileScreen from './src/screens/Profile';
import TransactionsScreen from './src/screens/Transaction';
import SplashScreen from './src/Splash';





export type RootParamList={
  Splash:undefined;
  Login:undefined;
  Home:undefined;
  SignUp:undefined;
  Profile:undefined;
  Transaction:undefined;


};

const Stack = createNativeStackNavigator<RootParamList>();
export default function App() {

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Splash' component={SplashScreen} options ={{headerShown:false}}/>
        <Stack.Screen name='Login' component={LoginScreen} options ={{headerShown:false}}/>
        <Stack.Screen name='Home' component={HomeScreen} options ={{headerShown:false}} />
        <Stack.Screen name='SignUp' component={SignUpScreen} options ={{headerShown:false}}/>
        <Stack.Screen name='Profile' component={ProfileScreen} options ={{title:'User Profile'}}/>
        <Stack.Screen name='Transaction' component={TransactionsScreen} options ={{title:'Transaction History'}}/>
        

      </Stack.Navigator>
    </NavigationContainer>
  );
}