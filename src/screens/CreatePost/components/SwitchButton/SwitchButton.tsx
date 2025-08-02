import React, { useRef, useState } from 'react';
import { Text, View, StyleSheet, Pressable } from 'react-native';
import colors from '../../../../styles/color';

export const SwitchButton = () => {
  const [found, setFound] = useState(false)

  return (
    <View style={styles.container}>

      <Pressable onPress={() => setFound(false)} style={[styles.button, styles.button_left, !found ? styles.button_select : styles.button_not_select]}>
        <Text style={[styles.text, styles.text_left,!found ? styles.text_select : styles.text_not_select]}>Looking for</Text>
      </Pressable>
      <Pressable onPress={() => setFound(true)} style={[styles.button, styles.button_right, found ? styles.button_select : styles.button_not_select]}>
        <Text style={[styles.text, styles.text_right, found ? styles.text_select : styles.text_not_select]}>Found</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection:"row",
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    alignItems: "center",
    justifyContent:"center",
    width: 100,
    height: 35,
    borderWidth: 2,

  },
  button_left: {
    borderStartEndRadius:20,
    borderStartStartRadius:20,
    borderRightWidth: 1
  },
  button_right: {
    borderEndStartRadius:20,
    borderEndEndRadius: 20,
    borderLeftWidth: 1
  },
  button_select:{
    backgroundColor: colors.orange,
  },
  button_not_select:{
    backgroundColor: "black",
    
  },
  text: {
    fontSize: 13
  },
  text_left: {
    marginLeft: 10

  },
  text_right: {   
    marginRight: 10
  },
  text_select: {   
    opacity: 1
  },
  text_not_select: {   
    color:"gray",
    opacity: 0.8
  },
});

