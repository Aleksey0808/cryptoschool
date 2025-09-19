import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { FinanceContext } from '../context/FinanceProvider';
import cryptoConcepts from '../helpers/cryptoConcepts'

const { width } = Dimensions.get('window');

const GlossaryScreen = ({ navigation }) => {
    const fonts = useFont();

    const renderCategory = ({ item }) => {

      return (
        <View
            style={styles.glossaryItem}
        >
           <Image source={item.img} style={styles.icon}  />
           
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
        </View>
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
                            Crypto Glossary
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
            <FlatList
                data={cryptoConcepts}
                keyExtractor={(item) => item.id}
                renderItem={renderCategory}
                numColumns={2} 
                contentContainerStyle={styles.glossaryList}
            />
        </View>
    );
};

const styles = StyleSheet.create({  
    container: {
        flex: 1,
        backgroundColor: '#1D1D1E',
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
    
    title: {
        width: '100%',
        marginTop: 10,
        fontSize: 24, 
        color: '#fff',
        textAlign: 'left',
    },
    glossaryList: { 
        marginTop: 40,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        paddingBottom: 180,
    },
    glossaryItem: {
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        backgroundColor: '#232324', 
        padding: 20,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#4B576B', 
        marginHorizontal: 10, 
        // marginBottom: 20, 
        height: 280, 
        width: 180, 
        gap: 10,    
        shadowColor: "#000", 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
        elevation: 5, 
        // overflow: 'hidden', 
    },
    title: {
			fontSize: 16,
			color: '#fff',
			fontWeight: '600',
			textAlign: 'left',
			flexShrink: 1, 
    },
    description: {
			fontSize: 12,
			color: '#AEA8B2',
			fontWeight: '400',
			textAlign: 'left',
			flexShrink: 1, 
    },
    icon: {
			height: 80,   
			width: 140,   
			resizeMode: 'cover',
    }
});



export default GlossaryScreen;
