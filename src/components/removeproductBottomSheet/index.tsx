import {StyleSheet, Text, View, TouchableOpacity, FlatList} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';
interface propsType {
  visible: boolean;
  setVisible: Function;
}

export default function CustomRemoveProduct({visible, setVisible}: propsType) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sortByData = [
    {
      sortDataName: 'Relevance',
    },
    {
      sortDataName: 'Price Low to High',
    },
    {
      sortDataName: 'Price High to Low',
    },
    {
      sortDataName: 'Discount Low To High',
    },
    {
      sortDataName: 'Discount High To Low',
    },
  ];

  const modalClose = () => {
    setVisible(false);
  };
  const onpressPrice = (index: number) => {
    setCurrentIndex(index);
  };
  const sortdataRender = ({item, index}: any) => {
    return (
      <>
        <View
          style={{
            marginLeft: vw(22),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <TouchableOpacity
            style={
              index === currentIndex
                ? styles.radioButtonPress
                : styles.radioButton
            }
            onPress={() => onpressPrice(index)}></TouchableOpacity>

          <Text style={styles.sortByName}>{item.sortDataName}</Text>
        </View>
      </>
    );
  };
  const itemSeprator = () => {
    return <View style={{marginTop: vh(20)}}></View>;
  };
  return (
    <Modal
      isVisible={visible}
      style={{width: '70%', marginLeft: 0, marginBottom: 0}}
      animationIn={'slideInUp'}
      onBackdropPress={() => setVisible(false)}
      onSwipeComplete={() => setVisible(false)}
      swipeDirection="down"
      animationInTiming={500}>
      <View style={styles.modalParentContainer}>
        <View style={styles.modalContainer}>
          <TouchableOpacity
            onPress={modalClose}
            style={{flexDirection: 'row', justifyContent: 'center'}}>
            <View style={styles.sheetLine} />
          </TouchableOpacity>

          <Text style={styles.sortBy}>{'Sort By :'}</Text>
          <FlatList
            data={sortByData}
            renderItem={sortdataRender}
            ItemSeparatorComponent={itemSeprator}
            contentContainerStyle={{marginTop: vh(22)}}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: COLORS.WHITE,
    flex: 1,
    borderRadius: vw(34),
  },
  sheetLine: {
    height: vh(4),
    backgroundColor: 'grey',
    marginTop: vh(5),
    width: vw(100),
    opacity: 0.6,
    borderRadius: vw(20),
  },
  sortBy: {
    fontSize: vw(20),
    fontWeight: '500',
    color: COLORS.BLACK,
    marginLeft: vw(22),
    marginTop: vh(20),
  },
  sortByName: {
    color: COLORS.BLACK,
    fontSize: vw(17),
    fontWeight: '400',
    marginLeft: vw(10),
  },
  modalParentContainer: {
    flex: 1,
    position: 'absolute',
    bottom: 0,
    height: vh(300),
    width: vw(375),
  },
  radioButton: {
    height: 22,
    width: 22,
    borderRadius: 30,
    backgroundColor: 'white',
    borderColor: 'grey',
    borderWidth: 2,
  },
  radioButtonPress: {
    height: 22,
    width: 22,
    borderRadius: 30,
    backgroundColor: 'white',
    borderColor: 'black',
    borderWidth: 6,
  },
});
