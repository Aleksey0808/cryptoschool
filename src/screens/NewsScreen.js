import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  SafeAreaView
} from 'react-native';
import { useFont } from '../context/FontContext';
import Header from '../components/Header'
import cryptoInfo from '../helpers/cryptoInfo'; 

const { width } = Dimensions.get('window');

const NewsDetailedScreen = ({ navigation }) => {
    const fonts = useFont();

    const renderCategory = ({ item }) => {
      return(
        <TouchableOpacity 
            style={styles.categoryCard} 
            onPress={() => navigation.navigate('NewsDetailed', { category: item, title: item.title })}
        >
            <Image source={ item.imgSmal } style={styles.categoryImage} />
            <View style={styles.info}>
            <Text style={[styles.categoryTitle, { fontFamily: fonts.regular }]}>
                {item.title}
            </Text>
            <Text 
            numberOfLines={2} ellipsizeMode="tail"
            style={[styles.categoryText, { fontFamily: fonts.regular }]}>
                {item.description}
            </Text>
            </View>
        </TouchableOpacity>
      )
    };

    return (
      <View style={styles.container}>
          <View
            style={styles.headerWrapper}
            >
            <View style={styles.header}>
                <View style={styles.headerRow}>
                    <Text style={[styles.headerText, { fontFamily: fonts.regular }]}>
                        News
                    </Text> 
                    </View>
                <View style={styles.headerRow}>
                    <Image source={require('../../assets/iconTop.png')} style={styles.headerImage} />
                </View>
                <View style={styles.headerRow}>
                    <Text style={[styles.headerText, { fontFamily: fonts.regular }]}>
                        Crypto School
                    </Text> 
                </View>
            </View>

        </View>
        <View style={styles.container}>
            <FlatList
                data={cryptoInfo}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderCategory}
                numColumns={1} 
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false} 
                showsHorizontalScrollIndicator={false} 
            />
        </View>
      </View>
    );
};

const styles = StyleSheet.create({  
    container: {
      flex: 1,
      backgroundColor: '#1C1C1D', 
      alignItems: 'center',
    },
    headerWrapper: {
      width: '100%', 
      alignItems: 'center',
      justifyContent: 'center', 
  },
  header: {
      width: '100%',
      flexDirection: 'row', 
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20, 
  },
  headerRow: {
      flex: 1, 
      alignItems: 'center',
      justifyContent: 'center', 
  },
  headerImage: {
      height: 80,
      width: 80,
      resizeMode: 'cover',
  },
  headerText: {
      fontSize: 16,
      color: '#fff',
      textAlign: 'center',
  },
    listContainer: {
      paddingBottom: 100,
      gap: 10,
    },
    categoryCard: {
      flex: 1, 
      flexDirection: 'row',
      width: 380,
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#4B576B',
    },
    categoryImage: {
      width: 100,
      height: 100,
      borderRadius: 20,
      resizeMode: 'contain',
      marginRight: 10,
    },
    info: {
      width: width,
      flex: 1, 
      justifyContent: 'center',
    },  
    categoryTitle: { 
      fontSize: 18,
      color: '#fff',
      marginTop: 10,
      flexShrink: 1,
  },  
    categoryText: { 
        fontSize: 14,
        color: '#AEA8B2', 
        marginTop: 10,
        flexShrink: 1,
    },

});

export default NewsDetailedScreen;
