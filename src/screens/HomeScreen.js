import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground,
	Modal,
	TextInput,
	Linking
} from 'react-native';
import { useFont } from '../context/FontContext';
import topicInfo from '../helpers/topicInfo'; 
import { FinanceContext } from '../context/FinanceProvider';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const fonts = useFont();
	  const { addTransaction, addGoal, transactions, goals } = useContext(FinanceContext);
		const [modalVisible, setModalVisible] = useState(false);
		const [amount, setAmount] = useState('');
		const [type, setType] = useState('income');

		const handlePrivacyPolicyPress = () => {
			Linking.openURL('https://smartix.click/cryptoschool-policy');
		};

		const totalGoal = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);

    const openModal = (transactionType) => {
			setType(transactionType);
			setModalVisible(true);
	};

	const closeModal = () => {
			setModalVisible(false);
			setAmount('');
	};

	const handleSet = () => {
			if (!amount) return;
			if (type === 'income' || type === 'expense') {
					addTransaction({ amount: parseFloat(amount), type });
			} else if (type === 'goal') {
					addGoal({ targetAmount: parseFloat(amount) });
			}
			closeModal();
	};

		const totalIncome = transactions
    .filter((entry) => entry.type === 'income')
    .reduce((sum, entry) => sum + entry.amount, 0);

  const totalExpense = transactions
    .filter((entry) => entry.type === 'expense')
    .reduce((sum, entry) => sum + entry.amount, 0);

    const renderCategory = ({ item }) => (
        <TouchableOpacity 
            style={styles.categoryCard} 
            onPress={() => navigation.navigate('Category', { category: item })}
        >
            <Image source={ item.img } style={styles.categoryImage} />
            <Text style={[styles.categoryText, { fontFamily: fonts.regular }]}>
                {item.category}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <ImageBackground
                source={require('../../assets/homeTop.jpg')}
                style={styles.headerWrapper}
                >
								<View style={styles.header}>
									<View style={styles.headerRow}>
										<Text style={[styles.headerText, { fontFamily: fonts.regular }]}>
											Home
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

							<View style={styles.balanceContainer}>
								<View>
									<Text style={[styles.balanceTitle, { fontFamily: fonts.medium }]}>You  goal</Text> 
									<Text style={[styles.balanceAmount, { fontFamily: fonts.medium }]}>${totalGoal}</Text> 
								</View>
								<TouchableOpacity 
									style={styles.plusButton} 
									onPress={() => openModal('goal')}
								>
									<Text style={[styles.plus, { fontFamily: fonts.medium }]}>+</Text> 
								</TouchableOpacity>
							</View>
							<View style={styles.buttonsContainer}>
								<TouchableOpacity 
									style={styles.incomeButton} 
									onPress={() => openModal('income')}
								>
									<Text style={[styles.buttonText, { fontFamily: fonts.medium }]}>Income</Text> 
									<Text style={[styles.incomeText, { fontFamily: fonts.medium }]}>{totalIncome}</Text> 
									<View style={styles.iconSum}>
										<Image source={require('../../assets/components/iconSum.png')}  />
									</View>
								</TouchableOpacity>
								<TouchableOpacity 
									style={styles.expenseButton} 
									onPress={() => openModal('expense')}
								>
									<Text style={[styles.buttonText, { fontFamily: fonts.medium }]}>Expense</Text>
									<Text style={[styles.expenseText, { fontFamily: fonts.medium }]}>{totalExpense}</Text> 
									<View style={styles.iconSum}>
										<Image source={require('../../assets/components/iconSum.png')}  />
									</View>
									
								</TouchableOpacity>
						</View>

            </ImageBackground>
            <Text style={[styles.title, { fontFamily: fonts.regular }]}>
							Topic
            </Text>

            <FlatList
                data={topicInfo}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderCategory}
                numColumns={2} 
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false} 
                showsHorizontalScrollIndicator={false} 
            />
			
						<TouchableOpacity style={styles.privacyButton} onPress={handlePrivacyPolicyPress}>
							<Text style={styles.privacyText}>Privacy Policy</Text>
						</TouchableOpacity>

						<Modal visible={modalVisible} transparent animationType="slide">
							<View style={styles.modalOverlay}>
								<View style={styles.modalContainer}>
									<View style={{ marginBottom: 20, flexDirection: 'row', width: '100%', justifyContent: 'space-between', alignItems: 'center'}}>
									<Text style={styles.modalTitle}>{type}</Text>
										<TouchableOpacity onPress={closeModal} style={styles.closeButton}>
										<Image source={ require('../../assets/components/close.png') } />
										</TouchableOpacity>
										
									</View>
								
								<TextInput
										style={styles.input}
										placeholder="0"
										placeholderTextColor={'#DADEE3'} 
										keyboardType="numeric"
										value={amount}
										onChangeText={setAmount}
								/>
								<View style={styles.modalButtons}>
										<TouchableOpacity style={styles.cancelButton} onPress={closeModal}>
												<Text style={[styles.buttonText, {color: '#000'}]}>Cancel</Text> 
										</TouchableOpacity>
										<TouchableOpacity style={styles.setButton} onPress={handleSet}>
												<Text style={styles.buttonText}>Set</Text>
										</TouchableOpacity>
								</View>
								</View>
						</View>
					</Modal>
        </View>
    );
};

const styles = StyleSheet.create({  
    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: '#1D1D1E',
        alignItems: 'center',
    },
    headerWrapper: {
        height: 300,
        width: width,
        alignItems: 'center', 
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
		balanceContainer: { 
			flexDirection: 'row',
			padding: 10,
			width: 350,
			backgroundColor: '#1D1D1E',
			borderRadius: 14,
			borderWidth: 2,
			borderColor: '#4B576B',
			justifyContent: 'space-between',
			alignItems: 'center',
			marginBottom: 20,
		},
		balanceTitle: {
			fontSize: 14,
			color: '#fff',
			fontWeight: 'bold',
		},
		balanceAmount: {
			fontSize: 30,
			color: '#fff',
			fontWeight: 'bold',
		},
		plusButton: {
			height: 40,
			width: 40,
			borderRadius: 40,
			borderWidth: 1,
			borderColor: '#000',
			backgroundColor: '#fff',
			justifyContent: 'center',
			alignItems: 'center',
		},
		plus: {
			fontSize: 28, 
			color: '#2445EF'
		},
		buttonsContainer: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			gap: 20,
			marginHorizontal: 40,
		},
		incomeButton: { 
			flex: 1,
			backgroundColor: '#0000003D', 
			padding: 6,
			borderRadius: 14,
			justifyContent: 'center',
			alignItems: 'center',
		},
		expenseButton: {
			flex: 1,
			backgroundColor: '#0000003D',
			padding: 6,
			borderRadius: 14,
			justifyContent: 'center',
			alignItems: 'center',
		},
		buttonText: {
			fontSize: 14,
			color: '#fff',
			fontWeight: '600',
			marginTop: 5,
		},
		expenseText: { 
			fontSize: 25,
			color: '#F30000',
			marginTop: 5,
			textAlign: 'center,'
		},
		incomeText: { 
			fontSize: 25,
			color: '#05F300',
			marginTop: 5,
			textAlign: 'center,'
		},
		iconSum: {
			width: '100%',
			justifyContent: 'flex-start',
		},
    title: {
			width: '100%',
			marginTop: 10,
			fontSize: 24, 
			color: '#fff',
			textAlign: 'left',
    },
    listContainer: {
        paddingVertical: 20,
        paddingBottom: 100,
			height: 400,
    },
		privacyButton: {
			position: 'absolute',
			bottom: 120,
			zIndex: 6000,
		},
		privacyText: {
			fontSize: 16,
			color: '#fff',
		},
    categoryCard: {
        height: 160,
        width: 170,
        backgroundColor: '#1D1D1E',
        margin: 6,
        borderRadius: 20,
				borderWidth: 1,
				borderColor: '#4B576B',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        textAlign: 'center',
        padding: 15,
        elevation: 5, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    categoryImage: {
			position: 'absolute',
			bottom: 2,
			right: 2,
			resizeMode: 'contain',
			borderRadius: 20,
    },
    categoryText: {
        fontSize: 18,
        color: '#fff',
        marginTop: 10,
    },

		modalOverlay: {
			flex: 1,
			backgroundColor: 'rgba(0, 0, 0, 0.5)',
			justifyContent: 'center',
			alignItems: 'center',
	},
	modalContainer: { 
			width: 300,
			backgroundColor: '#1C1C1D',
			padding: 20,
			borderRadius: 10,
			borderWidth: 1,
			borderColor: '#4B576B',
			alignItems: 'center',
	},
	closeButton: {
			// alignSelf: 'flex-end',
	},
	modalTitle: {
		alignSelf: 'flex-start',
			fontSize: 14,
			color: '#BF9469',
	},
	input: {
			width: '100%',
			borderWidth: 1,
			borderColor: '#ccc', 
			backgroundColor: '#fff',
			padding: 10,
			borderRadius: 8,
			marginBottom: 15,
			textAlign: 'left',
	},
	modalButtons: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			width: '100%',
	},
	cancelButton: { 
			flex: 1,
			backgroundColor: '#DADFE8',
			padding: 10,
			borderRadius: 8,
			alignItems: 'center',
			marginRight: 5,
	},
	setButton: {
			flex: 1,
			backgroundColor: '#BF9469', 
			padding: 10,
			borderRadius: 8,
			alignItems: 'center',
			marginLeft: 5,
	},
	buttonText: {
			color: '#FFF',
			fontWeight: 'bold',
	},
});

export default HomeScreen;
