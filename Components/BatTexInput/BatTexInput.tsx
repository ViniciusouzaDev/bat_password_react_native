import React from 'react';
import {TextInput } from 'react-native';

import { styles } from './BatTextInputStyles';

interface BatTexInputProps{
  pass: string
}

export function BatTexInput(props:BatTexInputProps) {
  return (

        <TextInput
        style = {styles.inputer}
        placeholder='pass'
        multiline={true}
        value={props.pass}
        />
        
  );
}