import {StyleSheet, Text, View, FlatList, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import {getApiCall} from '@smartsalon/utils/services';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import { useNavigation } from '@react-navigation/native';

export default function ChangeAddress() {
  const [allAddress, setAllAddress] = useState([]);
  const [selectPress, setSelectPress] = useState(0);
  const [selectAddress,setSelectedAddress]=useState([])
  console.log('resperror', allAddress);
     const navigation =useNavigation<any>()

  useEffect(() => {
    getApiCall(
      'user/getUserAddress',
      (resp: any) => {
        // const lastAddress = resp.addresses[resp.addresses.length - 1];
        console.log('resperror', resp.addresses);

        setAllAddress(resp.addresses);
      },
      (error: any) => {
        console.log('error', error);
      },
    );
  }, []);
  const selectoption = (index: any,item:any) => {
    console.log('indexcoming', index);
    setSelectPress(index);
    setSelectedAddress(item)
    navigation.navigate('ReviewOrderDetails',{ itemData: item })
  };
  const onAddressRender = ({item, index}: any) => {
    console.log('indexvalues', index);
    return (
      <View
        style={{
          backgroundColor: 'whitesmoke',
          marginTop: vh(20),
          marginLeft: vw(20),
        }}>
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity onPress={() => selectoption(index,item)}>
            <View
              style={{
                height: 25,
                width: 25,
                borderRadius: 70,
                backgroundColor: '',
                borderColor: 'black',
                borderWidth: 1,
                justifyContent:'center',
                alignItems:'center'
              }}>
                  {selectPress == index && (
            <View
              style={{
                height: 15,
                width: 15,
                borderRadius: 70,
                backgroundColor: 'black',
                borderColor: 'black',
                borderWidth: 1,
              }}></View>
          )}
              </View>
          </TouchableOpacity>
        

          <Text>{item?.address1}</Text>
          <Text>{item?.address2}</Text>
          <Text>{item?.city}</Text>
        </View>

        <Text>{item?.pincode}</Text>
        <View style={{flexDirection: 'row'}}>
          <Text>{item?.name}</Text>
          <Text>{'     '}</Text>

          <Text>{item?.phoneNumber}</Text>
        </View>
      </View>
    );
  };
  return (
    <View>
      <FlatList data={allAddress} renderItem={onAddressRender} />
    </View>
  );
}

const styles = StyleSheet.create({});
