
import { AppState, View, Image, StyleSheet } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import WelcomeNextScreen from "./src/screens/WelcomeNextScreen";
import HomeScreen from "./src/screens/HomeScreen";
import CategoryScreen from "./src/screens/CategoryScreen";
import NewsScreen from "./src/screens/NewsScreen";
import NewsDetailedScreen from "./src/screens/NewsDetailedScreen";
import DetailedScreen from "./src/screens/DetailedScreen";
import QuizScreen from "./src/screens/QuizScreen";
import GameScreen from "./src/screens/GameScreen";
import GlossaryScreen from "./src/screens/GlossaryScreen";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import FinanceProvider from "./src/context/FinanceProvider";
import QuizProvider from "./src/context/QuizProvider";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const homeIcon = require("./assets/tab/home.png");
const quiz = require("./assets/tab/quiz.png");
const glossary = require("./assets/tab/glossary.png");
const news = require("./assets/tab/news.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconColor = focused ? '#6F4F1F' : '#B0B0B0';

          if (route.name === "Home") {
            icon = homeIcon;
          } else if (route.name === "Quiz") {
            icon = quiz;
          } else if (route.name === "Glossary") {
            icon = glossary;
          } else if (route.name === "News") {
            icon = news;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconColor }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Quiz" component={QuizScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Glossary" component={GlossaryScreen} options={{ headerShown: false }} />
      <Tab.Screen name="News" component={NewsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {
  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <FinanceProvider>
    <FontProvider>
      <QuizProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="WelcomeNext" component={WelcomeNextScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Category" component={CategoryScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Detailed" component={DetailedScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Stack.Screen name="NewsDetailed" component={NewsDetailedScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      </QuizProvider>
    </FontProvider>
    </FinanceProvider>
    
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1C1C1D", 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    position: "absolute",
    height: 90,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconWrapper: {
    borderTopWidth: 1,
    borderTopColor: '#4B576B',
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
});
