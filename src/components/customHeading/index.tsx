import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { vw } from '@smartsalon/utils/dimenssion';
import { COLORS } from '@smartsalon/themes/colors';
interface customTitle {
    title: string;
   
  }
export default function CustomHeading({title}:customTitle) {
    console.log("title",title)
  return (
    <View>
      <Text style={styles.titleText}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    titleText:{
        fontSize:vw(22),
        fontWeight:'500',
        color:COLORS.BLACK
    }
})