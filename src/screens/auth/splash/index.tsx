import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Splash() {
    const navigation = useNavigation();
    useEffect(() => {
        const navigateToLogin = () => {
            navigation.navigate('Login');
        };

        const timeoutId = setTimeout(navigateToLogin, 8000);

        // Clear the timeout on component unmount for clear the interval
        return () => clearTimeout(timeoutId);
    }, [navigation]);

    return (
        <View>
            <Image source={{ uri: 'https://i.pinimg.com/564x/fe/ec/fb/feecfbb14260aeb5f83c5b0c0732c258.jpg' }}
                style={styles.splashImg} />
        </View>
    )
}
const styles = StyleSheet.create({
    splashImg: {
        height: "100%",
        width: '100%'
    }
})