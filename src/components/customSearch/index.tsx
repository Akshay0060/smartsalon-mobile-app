import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { vh, vw } from '@smartsalon/utils/dimenssion';

export default function CustomSearch({onChangeSearch}:any) {
  const [search, setSearch] = useState(''); // Initialize search state with an empty string

  // const onChangeSearch = (text: string) => {
  //   setSearch(text);

  //   console.log('Search term:', text);
  // };

  return (
    <View style={{ backgroundColor: 'white', padding: 10 ,borderRadius:vw(20)}}>
      <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1,borderRadius:vw(12),padding:vh(11) }}
        // value={search}
        placeholder="Type here to search ..."
        onChangeText={onChangeSearch}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
