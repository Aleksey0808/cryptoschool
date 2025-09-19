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

const WelcomeNextScreen = ({ navigation }) => {
    const fonts = useFont();
      
    const handleNext = () => {
        navigation.navigate('Home');
    };
  
    return (
         <ImageBackground
         source={require('../../assets/welcomeNextBg.png')}
        style={styles.backgroundImage}
      >
        <View style={styles.contentContainer}>
          <View style={styles.wrapperText}>
                <Text style={[styles.title, { fontFamily: fonts.medium }]}>
                  Stay Ahead in Crypto
                </Text>
                <Text style={[styles.welcomeText, { fontFamily: fonts.regular }]}>
                  Get market insights and expert tips to build confidence in crypto investing.
                </Text>
          </View>
         
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Image source={require('../../assets/components/nextButton.png')} style={styles.welcomeImage} />
          </TouchableOpacity>
        </ImageBackground>
    );
    
  };
  
  export default WelcomeNextScreen;

  const styles = StyleSheet.create({
    backgroundImage: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    contentContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    wrapperText: {
      marginBottom: 80,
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