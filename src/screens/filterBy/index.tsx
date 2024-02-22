import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';
import CustomHeader from '@smartsalon/components/customHeader';
import { LOCAL_IMAGES } from '@smartsalon/utils/localImages';
import { DrawerActions } from '@react-navigation/native';

export default function FilterBy() {
  const LeftsideData = [
    {
      name: 'Category',
    },
    {
      name: 'Brand',
    },
    {
      name: 'Price',
    },

    {
      name: 'Discount',
    },
    {
      name: 'Category',
    },
    {
      name: 'Brand',
    },
    {
      name: 'Price',
    },

    {
      name: 'Discount',
    },
    {
      name: 'Category',
    },
    {
      name: 'Brand',
    },
    {
      name: 'Price',
    },

    {
      name: 'Discount',
    },
    {
      name: 'Category',
    },
    {
      name: 'Brand',
    },
    {
      name: 'Price',
    },

    {
      name: 'Discount',
    },
  ];
  const leftRender = ({item, index}: any) => {
    return (
      <View style={{paddingVertical: vh(20), paddingHorizontal: vw(22)}}>
        <TouchableOpacity>
          <Text style={styles.itemNameText}>{item.name}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  const itemsLeftSeprator = () => {
    return (
      <View style={{height: 1, backgroundColor: 'grey', opacity: 0.3}}></View>
    );
  };

  return (
    <>
       <CustomHeader
        leftIcon={LOCAL_IMAGES.backArrowIcon}
        searchIcon={LOCAL_IMAGES.searchIcon}
        rightIcon={LOCAL_IMAGES.shoppingIcon}
        onpressButton={() =>console.log("first")}
      />
    <View style={styles.mainContainer}>
      <View style={styles.leftContainerStyle}>
        <FlatList
          data={LeftsideData}
          renderItem={leftRender}
          ItemSeparatorComponent={itemsLeftSeprator}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <View>
        <Text>LKDSFLJKDSFJKL</Text>
      </View>
    </View>
    </>

  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
  },
  leftContainerStyle: {
    borderWidth: 1,
  },
  itemNameText: {
    fontSize: vw(16),
    fontWeight: '500',
    color: COLORS.BLACK,
    textAlign: 'center',
  },
});
