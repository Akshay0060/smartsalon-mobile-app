import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { COLORS } from '@smartsalon/themes/colors'
import { vh, vw } from '@smartsalon/utils/dimenssion'

export default function Custombutton({title,buttonpress}:any) {
  // const checkoutPress=()=>{
  //   console.log("first")
  // }
  return (
    <View>
   <TouchableOpacity style={styles.checkoutButtonContainer}
      onPress={buttonpress}>
        <Text style={styles.checkout}>{title}</Text>

      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  checkoutButtonContainer: {
    backgroundColor: COLORS.BLACK,
    marginHorizontal: vw(22),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: vh(11),
    borderRadius: vw(11),
    borderWidth: 1,
    marginVertical: vh(14)
  },
  checkout: {
    color: COLORS.WHITE,
    fontSize: vw(17),
    fontWeight: '500',
    textAlign: 'center',

  },
})