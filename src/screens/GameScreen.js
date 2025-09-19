import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { QuizTrackerContext } from '../context/QuizProvider';
import Header from '../components/Header'

const GameScreen = ({ route, navigation }) => {
  const { quizData } = route.params;
  const {
    saveQuizResult,
    resetCurrentQuizState,
    updateCurrentQuizState,
  } = useContext(QuizTrackerContext);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [localQuizState, setLocalQuizState] = useState({ correctAnswers: 0, totalQuestions: quizData.length });

  const totalQuestions = quizData.length;
  const currentQuestion = quizData[currentQuestionIndex];
  const progress = Math.round((currentQuestionIndex / totalQuestions) * 100);

  useEffect(() => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
  }, [quizData]);

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setLocalQuizState((prevState) => ({
        ...prevState,
        correctAnswers: prevState.correctAnswers + 1,
      }));
    }
  };

  const handleNextPress = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      saveQuizResult(route.params.quizId, localQuizState.correctAnswers, totalQuestions);
      setIsQuizFinished(true);
    }
  };

  const handleRestartPress = () => {
    resetCurrentQuizState();
    setLocalQuizState({ correctAnswers: 0, totalQuestions: quizData.length });
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsQuizFinished(false);
  };

  const handleReturnToHomePress = () => {
    resetCurrentQuizState();
    navigation.navigate('Home');
  };

  if (isQuizFinished) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Quiz Completed</Text>
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            You scored {localQuizState.correctAnswers} out of {totalQuestions} (
            {totalQuestions > 0
              ? Math.round((localQuizState.correctAnswers / totalQuestions) * 100)
              : 0}
            %)
          </Text>
        </View>
        <View style={styles.wrapperButton}>
        <TouchableOpacity style={styles.restartButton} onPress={handleRestartPress}>
          <Text style={styles.restartButtonText}>Restart Quiz</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.homeButton} onPress={handleReturnToHomePress}>
          <Text style={styles.homeButtonText}>Return to Home</Text>
        </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <>
    <Header title={'Quiz'} />
     <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Quiz Progress: {progress}%</Text>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>

      <View style={styles.quizContainer}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>
        <FlatList
          data={currentQuestion.options}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={
                [
                  styles.optionButton,
                  selectedOption === item &&
                    (item === currentQuestion.correctAnswer
                      ? styles.correctOption
                      : styles.incorrectOption),
                ]
              }
              onPress={() => handleOptionPress(item)}
              disabled={!!selectedOption}
            >
              <Text style={styles.optionText}>{item}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.quizList}
        />
        {selectedOption && (
          <TouchableOpacity style={styles.nextButton} onPress={handleNextPress}>
            <Text style={styles.nextButtonText}>Next</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1D1D1E',
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  progressBarContainer: {
    height: 14,
    width: '100%',
    backgroundColor: '#d3d3d9',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 30,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#34393f',
  },
  quizContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 22,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
  },
  quizList: {
    marginTop: 80,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  optionButton: {
    backgroundColor: '#34393f', 
    padding: 25,
    borderRadius: 10,
    marginBottom: 20,
    height: 160,
    width: 180,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  correctOption: {
    backgroundColor: '#4CAF50',
  },
  incorrectOption: {
    backgroundColor: '#F44336',
  },
  nextButton: {
    backgroundColor: '#BF9469',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
    width: '90%',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resultContainer: {
    backgroundColor: '#34393f',
    padding: 30,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  wrapperButton: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    width: '90%',
  },
  restartButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  homeButton: {
    backgroundColor: '#BF9469', 
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
    width: '90%',
  },
  homeButtonText: {
    color: '#002b5c',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default GameScreen;
