import React, {useState} from 'react';
import { View, Button, Text, Pressable } from 'react-native';
import { BatTexInput } from '../BatTexInput/BatTexInput';
import * as Clipboard from 'expo-clipboard'

import { styles } from './BatButtonStyles';
import generatePass from '../../Services/passwordService';

export function BatButton() {
  const [pass, setPass] = useState('')

  function handleGenerateButton (){
  var generateToken = generatePass ()
  setPass(generateToken)
  }

  function handleCopyButton(){
    Clipboard.setStringAsync (pass)
  }

  return (
    <>
        <BatTexInput pass={pass}/>

        <Pressable
        onPress={handleGenerateButton}
        style={styles.button}
            >
        <Text style={styles.text}> GENERATE</Text>
        </Pressable>

        <Pressable 
        onPress={handleCopyButton}
        style ={styles.button}
                >
        <Text style={styles.text}> ⚡COPY</Text>

        </Pressable>
   </>
  );
}