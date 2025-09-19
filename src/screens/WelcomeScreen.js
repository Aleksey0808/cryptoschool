import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';

const WelcomeScreen = ({ navigation }) => {
    const fonts = useFont();
      
    const handleNext = () => {
        navigation.navigate('WelcomeNext');
    };
  
    return (
         <ImageBackground
        source={require('../../assets/welcomeBg.png')}
        style={styles.backgroundImage}
      >
        <Image source={require('../../assets/iconTop.png')} style={styles.welcomeImage} />
        <View style={styles.contentContainer}>
          <View style={styles.wrapperText}>
                <Text style={[styles.title, { fontFamily: fonts.medium }]}>
                Master Crypto 
                </Text>
                <Text style={[styles.welcomeText, { fontFamily: fonts.regular }]}>
                Start your journey with easy-to-follow lessons on blockchain, Bitcoin, NFTs, and more!
                </Text>
          </View>
         
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Image source={require('../../assets/components/nextButton.png')} style={styles.welcomeImage} />
          </TouchableOpacity>
        </ImageBackground>
    );
    
  };
  
  export default WelcomeScreen;

  const styles = StyleSheet.create({
    backgroundImage: {
      flex: 1,
      // justifyContent: 'flex-end',
      alignItems: 'center',
    },
    contentContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    welcomeImage: {

    },
    title: {
      marginTop: 10,
      fontSize: 32, 
      color: '#fff',
      textAlign: 'center',
    },
    welcomeText: {
      paddingHorizontal: 40,
      marginTop: 60,
      fontSize: 26, 
      color: '#fff',
      textAlign: 'center',
    },
    nextButton: {
      backgroundColor: '#FFF',
      width: 200,
      height: 44,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: width * 0.075,
      marginTop: 'auto',
      marginBottom: 60,

    },
  });