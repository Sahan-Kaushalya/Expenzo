import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import * as Progress from 'react-native-progress';
import { RootParamList } from '../App';

type SplashNavigationProps = NativeStackNavigationProp<RootParamList, "Splash">;

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const navigator = useNavigation<SplashNavigationProps>();

   const appVersion = "v1.0.0";
  const developerName = "Sahan Kaushalya";

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 0.02, 1));
    }, 100);

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (progress >= 1) {
      navigator.replace('Login'); 
    }
  }, [progress]);

  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/icon.png')} 
        style={styles.logo} 
      />
      <Text style={styles.appName}>EXPENZO</Text>
      <Progress.Bar 
        progress={progress} 
        width={200} 
        color="#26bd7eff"
        style={{ marginTop: 20 }}
      />

       <Text style={styles.version}>Expenzo {appVersion}</Text>
      <Text style={styles.developer}>Developed by {developerName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  appName: {
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 20,
  },
  version: {
  position: 'absolute',
  bottom: 40, 
  fontSize: 16,
  color: '#555',
  textAlign: 'center',
  width: '100%',
},
developer: {
  position: 'absolute',
  bottom: 20, 
  color: '#888',
  textAlign: 'center',
  width: '100%',
},
});
