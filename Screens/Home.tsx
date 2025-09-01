import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text } from 'react-native';
import { styles } from './HomeStyle';
import { BatLogo } from '../Components/BatLogo/BatLogo';
import { BatTexInput } from '../Components/BatTexInput/BatTexInput';
import { BatButton } from '../Components/BatButton/BatButton';


export default function Home() {
  return (
    <View style={styles.appContainer}>
        <StatusBar style="light" />

        <View style = {styles.logoContainer}>
            <BatLogo/>
        </View>

          <View style = {styles.inputContainer}>
          <BatButton></BatButton>
        </View>

    </View>
  );
}

