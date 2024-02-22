import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Easing,
  Animated,
} from 'react-native';
import React, {useState, useRef, useEffect} from 'react';
import {vh, vw} from '@smartsalon/utils/dimenssion';
import {COLORS} from '@smartsalon/themes/colors';
import FastImage from 'react-native-fast-image';
import {postApiData} from '@smartsalon/utils/services';
import {addServices} from '@smartsalon/redux/actions';
import Custombutton from '@smartsalon/components/button';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';

export default function ServiceAppointment() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isEnabled, setIsEnabled] = useState(false);
  const [text, setText] = useState('');
  const [service, setService] = useState([]);
  const [gender, setGender] = useState('F');
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState([]);
  const [dropDown, setDropDown] = useState(0);
  const [serviceAddStaus, setSerivceAddStaus] = useState(0);
  const navigation = useNavigation<any>();
  const dispatch = useDispatch<any>();
  const onPress = () => {
    if (gender === 'M') {
      setGender('F'); // Toggle to 'F' if current selection is 'M'
      startAnimToOff();
      setIsOn(false);
    } else {
      setGender('M'); // Toggle to 'M' if current selection is 'F'
      startAnimToOn();
      setIsOn(true);
    }
  };
  const serviceData = [
    {
      name: 'Hair',
      data: ['Hair service 1', 'Hair service 2', 'Hair service 3'],
    },
    {
      name: 'Skin',
      data: ['Skin service 1', 'Skin service 2', 'Skin service 3'],
    },
    {
      name: 'Mani-Pedi',
      data: [
        'Mani-Pedi service 1',
        'Mani-Pedi service 2',
        'Mani-Pedi service 3',
      ],
    },
    {
      name: 'Nails',
      data: ['Nails service 1', 'Nails service 2', 'Nails service 3'],
    },
    {
      name: 'Make Up',
      data: ['Make Up service 1', 'Make Up service 2', 'Make Up service 3'],
    },
  ];

  const WomenService = [
    //     Hair"
    // "Nail"
    // "Beauty"
    // "Makeup"
    // "Spa"
    // "Hand & Feet"
    {
      name: 'Hair',
      data: ['Hair service 1', 'Hair service 2', 'Hair service 3'],
    },
    {
      name: 'Nail',
      data: ['Skin service 1', 'Skin service 2', 'Skin service 3'],
    },
    {
      name: 'Beauty',
      data: [
        'Mani-Pedi service 1',
        'Mani-Pedi service 2',
        'Mani-Pedi service 3',
      ],
    },
    {
      name: 'Makeup',
      data: ['Nails service 1', 'Nails service 2', 'Nails service 3'],
    },
    {
      name: 'Spa',
      data: ['Make Up service 1', 'Make Up service 2', 'Make Up service 3'],
    },
    {
      name: 'Hand & Feet',
      data: ['Make Up service 1', 'Make Up service 2', 'Make Up service 3'],
    },
  ];
  const continuePress = () => {
    navigation.navigate('BookAppointmentPayment');
  };

  const positionButton = useRef(new Animated.Value(0)).current;

  const [isOn, setIsOn] = useState(false);

  const startAnimToOff = () => {
    Animated.timing(positionButton, {
      toValue: 0,
      duration: 500,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const startAnimToOn = () => {
    Animated.timing(positionButton, {
      toValue: 1,
      duration: 500,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const positionInterPol = positionButton.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30],
  });

  const backgroundColorAnim = positionButton.interpolate({
    inputRange: [0, 1],
    outputRange: ['#767577', '#81b0ff'],
  });

  const initialOpacityOn = positionButton.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const initialOpacityOff = positionButton.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const serviceOnclick = (index: number, serviceName: string) => {
    setCurrentIndex(index);
    setCategory(serviceName);
    // console.log("categoryName",serviceName)
    const data = {
      // salonId, gender, category
      salonId: '659e3e226c6991af6eb41b2a',
      gender: gender,
      category: serviceName,
    };
    postApiData(
      'salonService/getSalonServicesForApp',
      data,
      (resp: any) => {
        console.log('resp', resp);
        setSubCategory(resp);
      },
      (error: any) => {
        console.log('error', error);
      },
    );
  };
  const serviceDataRender = ({item, index}: any) => {
    return (
      <View
        style={
          index === currentIndex ? styles.serviceButton : styles.nameStyle
        }>
        <TouchableOpacity onPress={() => serviceOnclick(index, item?.name)}>
          <Text style={styles.itemnameText}>{item.name}</Text>
        </TouchableOpacity>
      </View>
    );
  };
  const renderKey = () => {
    console.log('render');
  };
  const dropDownPress = index => {
    setDropDown(index);
  };
  const additem = (item: any, index: any) => {
    dispatch(addServices(item));
    setSerivceAddStaus(index);
  };
  const serviceRelatedData = ({item, index}: any) => {
    console.log('item', item.services);
    return (
      <View style={{paddingVertical: vh(20), paddingHorizontal: vw(13)}}>
        <View
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <Text style={{color: '#000000', fontWeight: '500', fontSize: vw(15)}}>
            {item._id.subCategory}
          </Text>
          <TouchableOpacity onPress={() => dropDownPress(index)}>
            <FastImage
              source={{
                uri:
                  dropDown === index
                    ? 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708077837/arrow-down-sign-to-navigate_aeqxdh.png'
                    : 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708078621/drop-up_dp0nwb.png',
              }}
              style={{height: 17, width: 20}}
            />
          </TouchableOpacity>
        </View>
        {dropDown === index && (
          <FlatList
            data={item.services}
            renderItem={({item}) => (
              <View style={{marginLeft: 10}}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: vw(12),
                    fontWeight: '400',
                  }}>
                  {item.name}
                </Text>
                <View
                  style={{
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                  }}>
                  <View style={{flexDirection: 'row'}}>
                    <FastImage
                      resizeMode="contain"
                      source={{
                        uri: 'https://res.cloudinary.com/dkvmvyvnx/image/upload/v1708080559/Vector_3x_dmlk6e.png',
                      }}
                      style={{height: vh(25), width: vw(25)}}
                    />
                    <Text>{'55 min'}</Text>
                  </View>
                  <View style={{flexDirection: 'row'}}>
                    <Text>{item.price}</Text>
                    <Text style={{textDecorationLine: 'line-through'}}>
                      {item.mrp}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={{
                    borderWidth: 1,
                    height: vh(25),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                  onPress={() => additem(item, index)}>
                  <Text style={{color: '#F60606'}}>Add</Text>
                </TouchableOpacity>
                {/* {serviceAddStaus == index && <Text>{'delete Icon'}</Text>} */}
              </View>
            )}
            // keyExtractor={(childItem, index) => index.toString()}
          />
        )}
      </View>
    );
  };
  const itemseprator = () => {
    return <View style={styles.separator} />;
  };

  const CustomComponent = () => {
    return (
      <View>
        <Text>{'M'}</Text>
      </View>
    );
  };
  return (
    <View style={{}}>
      <View style={styles.headersection}>
        <View style={styles.container}>
          <TouchableOpacity
            style={{height: 30, width: 60}}
            activeOpacity={0.9}
            onPress={onPress}>
            <Animated.View
              style={[
                styles.mainStyes,
                {
                  backgroundColor: backgroundColorAnim,
                },
              ]}>
              <Animated.Text
                style={[
                  styles.eahcStyles,
                  {
                    opacity: initialOpacityOn,
                  },
                ]}>
                {gender} {/* Display the current gender selection */}
              </Animated.Text>
              <Animated.Text
                style={[
                  styles.eahcStylesOf,
                  {
                    opacity: initialOpacityOff,
                  },
                ]}>
                {gender === 'M' ? 'F' : 'M'} {/* Display the opposite gender */}
              </Animated.Text>
              <Animated.View
                style={[
                  styles.basicStyle,
                  {
                    transform: [
                      {
                        translateX: positionInterPol,
                      },
                    ],
                  },
                ]}
              />
            </Animated.View>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={gender == 'F' ? serviceData : WomenService}
        renderItem={serviceDataRender}
        horizontal={true}
        contentContainerStyle={{padding: 20}}
        showsHorizontalScrollIndicator={false}

        //   keyExtractor={renderKey}
      />

      <FlatList
        data={subCategory}
        renderItem={serviceRelatedData}
        ItemSeparatorComponent={itemseprator}
      />

      {/* <View>{renderContent()}</View> */}

      <Custombutton title={'Continue'} buttonpress={continuePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  serviceButton: {
    padding: vh(11),
    borderRadius: 10,
    borderWidth: 1,
    marginHorizontal: vh(11),
    borderColor: 'grey',
    backgroundColor: 'red',
  },
  itemnameText: {
    color: COLORS.BLACK,
    fontWeight: '500',
    fontSize: vw(12),
  },
  nameStyle: {
    padding: vh(11),
    borderRadius: 10,
    borderWidth: 1,
    marginHorizontal: vh(11),
    borderColor: 'grey',
  },
  headersection: {
    height: vh(40),
    backgroundColor: 'whitesmoke',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
    alignItems: 'flex-end',
    paddingHorizontal: vw(22),
  },
  basicStyle: {
    height: 20,
    width: 20,
    borderRadius: 20,
    backgroundColor: '#FFF',
    marginTop: 5,
    marginLeft: 5,
  },
  eahcStyles: {
    fontSize: 14,
    color: '#f5dd4b',
    position: 'absolute',
    top: 6,
    left: 5,
  },

  eahcStylesOf: {
    fontSize: 14,
    color: '#f4f3f4',
    position: 'absolute',
    top: 6,
    right: 5,
  },
  mainStyes: {
    borderRadius: 30,
    backgroundColor: '#81b0ff',
    height: 30,
    width: 60,
  },

  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  separator: {
    // height:vh(2),
    borderWidth: 0.3,
    backgroundColor: '#000000',
    opacity: 0.1,
  },
});
