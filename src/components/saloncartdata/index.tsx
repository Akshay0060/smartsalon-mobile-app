import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import axios from 'axios';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';
import {useNavigation} from '@react-navigation/native';
import CustomSearch from '../customSearch';

export default function SalonCartData({route}: any) {
  const [salonData, setSalonData] = useState([]);
  const [filterData, setFilterData] = useState(salonData);
  const navigation = useNavigation<any>();
  const salondata = route.params.yourDataKey;
  console.log('salondata', salondata);
  useEffect(() => {
    axios
      .post('https://smartsalon.in/api/salons', {
        salonType: salondata,
      })
      .then(response => {
        console.log('Response:', response.data.data);
        setFilterData(response.data.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);
  const renderItemsalon = ({item, index}: any) => {
    {
      console.log('itemimages', item);
    }
    const onpress = () => {
      navigation.navigate('Appointment', {
        salonsData: item,
      });
    };
    return (
      <TouchableOpacity onPress={onpress}>
        <View style={styles.itemView}>
          <Image
            source={{uri: item.images[0].imageUrl}}
            style={{height: vh(100), width: vw(150)}}
          />
          <View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.address}>{item.address2}</Text>
            <Text style={styles.address}>{item.phoneNumber}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View style={{flex: 1, backgroundColor: 'grey'}}>
      <CustomSearch
        onChangeSearch={(text: string) => {
          const data = filterData.filter(item =>
            item?.address2?.toUpperCase().includes(text.toUpperCase()),
          );
          console.log('texty', data.length);
          setFilterData(data);
        }}
      />

      <FlatList data={filterData} renderItem={renderItemsalon} />
    </View>
  );
}

const styles = StyleSheet.create({
  itemView: {
    height: vh(150),
    width: vw(360),
    backgroundColor: 'white',
    marginTop: vh(7),
    padding: vh(13),
    margin: vh(10),
    flex: 1,
    flexDirection: 'row',
  },
  name: {
    fontWeight: '500',
    color: COLORS.BLACK,
    fontSize: vw(15),
  },
  address: {
    fontWeight: '300',
    color: COLORS.BLACK,
    fontSize: vw(12),
  },
});
