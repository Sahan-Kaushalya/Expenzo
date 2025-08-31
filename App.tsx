import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/Home';
import LoginScreen from './src/Login';
import SignUpScreen from './src/screens/SignUp';


export type RootParamList={
  Login:undefined;
  Home:undefined;
  SignUp:undefined;
  Profile:{userId:number,name:string};
};

const Stack = createNativeStackNavigator<RootParamList>();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Login' component={LoginScreen} options ={{headerShown:false}}/>
        <Stack.Screen name='Home' component={HomeScreen} options ={{headerShown:false}}/>
        <Stack.Screen name='SignUp' component={SignUpScreen} options ={{headerShown:false}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}