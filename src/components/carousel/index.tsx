import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import FastImage from 'react-native-fast-image';
import { data } from '@smartsalon/utils/dummydata';
import { vh } from '@smartsalon/utils/dimenssion';

const CommonCarousel = () => {
  const sliderWidth = Dimensions.get('window').width + 20;
  const ITEM_WIDTH = Math.round(sliderWidth * 1);
  const [index, setIndex] = React.useState(0);
  const isCarousel = React.useRef(null);

  const renderItem = ({ item, index }: any) => {
    return (
      <View style={styles.container} key={index}>
        <FastImage
          source={{ uri: item.imgUrl }}
          style={styles.image}
        />
      </View>
    );
  };

  return (
    <View style={styles.carouselContainer}>
      <Carousel
        layout="default"
        ref={isCarousel}
        data={data}
        renderItem={renderItem}
        sliderWidth={sliderWidth}
        itemWidth={ITEM_WIDTH}
        onSnapToItem={(index) => setIndex(index)}
        useScrollView={false}
        loop={true}
      />
      <Pagination
        dotsLength={data.length}
        activeDotIndex={index}
        carouselRef={isCarousel}
        dotContainerStyle={{ marginVertical: 0, marginHorizontal: 8, backgroundColor: '' ,marginBottom:0,bottom:25}}
        dotStyle={{
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: 'rgba(0, 0, 0, 0.92)',
        }}
        inactiveDotOpacity={0.4}
        inactiveDotScale={0.6}
        tappableDots={true}
      />
    </View>
  );
};

export default CommonCarousel;

const styles = StyleSheet.create({
  carouselContainer: {
    position: 'relative',
    // Add any additional styling for the carousel container
  },
  container: {
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.29,
    shadowRadius: 4.65,
    width: '100%',
    height: vh(200),
    marginBottom: 5, // Adjust the margin as needed
  },
  image: {
    height: vh(200),
    borderRadius: 8, // Ensure consistency with the container
  },
});
