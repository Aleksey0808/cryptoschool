import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const DetailedScreen = ({ route, navigation }) => {
  const fonts = useFont();
  const item = route.params.category;
  console.log(item)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFAFC' }}>
      <Header 
        title={route.params.title} 
      />
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={ item.fullImg } style={styles.categoryImage} />
        <View style={{flexDirection: 'flex-start', width: '100%', marginVertical: 30,}}>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>
            {item.title}
          </Text>
           <Text 
            style={[styles.categoryText, { fontFamily: fonts.regular }]}>
                {item.content}
            </Text>
        </View>
         
  
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({  
  container: {
    flexGrow: 1,
    backgroundColor: '#1C1C1D',
    alignItems: 'center',
    padding: 20,
  },
  categoryCard: {
    backgroundColor: '#F7F7F7', 
    marginVertical: 10,
    overflow: 'hidden', 
    width: width, 
  },
  categoryImage: {
    resizeMode: 'cover',
    borderRadius: 20,
  },
  title: { 
    fontSize: 22,
    color: '#fff',
    marginTop: 10,
    flexShrink: 1,
    textAlign: 'left',
},  
categoryText: { 
  fontSize: 16,
  color: '#AEA8B2', 
  marginTop: 10,
  flexShrink: 1,
  lineHeight:25,
},
});

export default DetailedScreen;
