import React from 'react';
import { View, Text, Image } from 'react-native';

import { styles } from './BatLogoStyles';
import LogoBat from '../../assets/Batman-Logo.png';

export function BatLogo() {
  return (
    <View>
        <Text style = {styles.title}>
            BAT PASS GENERATOR
        </Text>
        <Image 
        source={LogoBat}
        style = {styles.Logo}
        />
    </View>
  );
}