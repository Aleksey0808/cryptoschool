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

const { width } = Dimensions.get('window');

const CategoryScreen = ({ route, navigation }) => {
    const fonts = useFont();

    const renderCategory = ({ item }) => {
      return(
        <TouchableOpacity 
            style={styles.categoryCard} 
            onPress={() => navigation.navigate('Detailed', { category: item, title: route.params.category.category })}
        >
            <Image source={ item.img } style={styles.categoryImage} />
            <View style={styles.info}>
            <Text style={[styles.categoryTitle, { fontFamily: fonts.regular }]}>
                {item.title}
            </Text>
            <Text 
            numberOfLines={2} ellipsizeMode="tail"
            style={[styles.categoryText, { fontFamily: fonts.regular }]}>
                {item.content}
            </Text>
            </View>
        </TouchableOpacity>
      )
    };

    return (
      <SafeAreaView style={{flex: 1, backgroundColor: '#FFFAFC',}}>
        <Header title={route.params.category.category} />
        <View style={styles.container}>
            <FlatList
                data={route.params.category.data}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderCategory}
                numColumns={1} 
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false} 
                showsHorizontalScrollIndicator={false} 
            />
        </View>
      </SafeAreaView>
    );
};

const styles = StyleSheet.create({  
    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: '#1C1C1D', 
        alignItems: 'center',
    },
    listContainer: {
      paddingVertical: 20,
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

export default CategoryScreen;
