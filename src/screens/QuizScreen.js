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
import { 
    cryptoQuiz, 
    bitcoinQuiz, 
    ethereumQuiz, 
    economyQuiz 
} from '../helpers/quizQuestions'

const { width } = Dimensions.get('window');

const QuizScreen = ({ navigation }) => {
    const fonts = useFont();
	  const { addTransaction, addGoal, transactions, goals } = useContext(FinanceContext);

      const quizzes = [
        { id: 'crypto', name: 'Crypto', logo: 'crypto', data: cryptoQuiz },
        { id: 'bitcoin', name: 'Bitcoin', logo: 'bitcoin', data: bitcoinQuiz },
        { id: 'ethereum', name: 'Ethereum', logo: 'etherium', data: ethereumQuiz },
        { id: 'btc', name: 'Btc', logo: 'btc', data: economyQuiz },
      ];

    const renderCategory = ({ item }) => (
        <TouchableOpacity
            style={styles.quizButton}
            onPress={() =>  navigation.navigate('Game', { quizData: item.data, quizId: item.id })}
        >
            {item.logo === 'crypto' && <Image source={require('../../assets/quizCategory/cryptocurrency.png')} style={styles.quizIcon}  />}
            {item.logo === 'bitcoin' && <Image source={require('../../assets/quizCategory/bitcoin.png')} style={styles.quizIcon} />}
            {item.logo === 'etherium' && <Image source={require('../../assets/quizCategory/etherium.png')} style={styles.quizIcon} />}
            {item.logo === 'btc' && <Image source={require('../../assets/quizCategory/btc.png')} style={styles.quizIcon} />}
            <Text style={styles.quizText}>{item.name}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View
                style={styles.headerWrapper}
                >
                <View style={styles.header}>
                    <View style={styles.headerRow}>
                        <Text style={[styles.headerText, { fontFamily: fonts.regular }]}>
                            Quiz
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
                data={quizzes}
                keyExtractor={(item) => item.id}
                renderItem={renderCategory}
                contentContainerStyle={styles.quizList}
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
        width: width,
        alignItems: 'center', 
        justifyContent: 'center', 
    },
		header: {
        // width: width,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
    quizList: {
        marginTop: 60,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
      },
      quizButton: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#232324', 
        padding: 15,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#4B576B',  
        marginBottom: 10, 
        height: 150,
        width: 150,
        alignItems: 'center',
        gap: 20,
      },
      quizText: {
        fontSize: 14,
        color: '#fff',
        fontWeight: '600',
        textAlign: 'center',
      },
      quizIcon: {
        height: 50,
        width: 50,
        resizeMode: 'contain',
      }
});

export default QuizScreen;
