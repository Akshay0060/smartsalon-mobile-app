import {vh, vw} from '@smartsalon/utils/dimenssion';
import React, {useState} from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';

const RadioButton = ({options, onSelect}) => {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleSelect = option => {
    setSelectedOption(option);
    onSelect(option);
  };

  return (
    <View style={styles.container}>
      {options.map(option => (
        <TouchableOpacity
          key={option.value}
          style={styles.radioButton}
          onPress={() => handleSelect(option)}
          >
          <View
            style={{
              height: 20,
              width: 20,
              borderColor: 'grey',
              borderRadius: 20,
              borderWidth: 1,
              backgroundColor: selectedOption == options ? 'green' : 'white',
            }}
          />
          <Text style={styles.label}>{option.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: vh(30),
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    // backgroundColor:'green'
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    // borderColor: '#007bff',
    marginRight: vw(10),
  },
  label: {
    // color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default RadioButton;
