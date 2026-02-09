import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import {
  ClassesDetailScreen,
  ClassesScreen,
  AuthScreen,
  HomeDetailScreen,
  HomeScreen,
  LoadingScreen,
  ProfileDetailScreen,
  ProfileScreen,
  StoreDetailScreen,
  StoreScreen,
  TestsDetailScreen,
  TestsScreen,
} from "../screens";
import { useAuth } from "../store/auth";
import { colors } from "../utils/theme";

type HomeStackParamList = {
  Home: undefined;
  HomeDetail: undefined;
};
type ClassesStackParamList = {
  Classes: undefined;
  ClassesDetail: undefined;
};
type TestsStackParamList = {
  Tests: undefined;
  TestsDetail: undefined;
};
type StoreStackParamList = {
  Store: undefined;
  StoreDetail: undefined;
};
type ProfileStackParamList = {
  Profile: undefined;
  ProfileDetail: undefined;
};

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator<HomeStackParamList>();
const ClassesStack = createStackNavigator<ClassesStackParamList>();
const TestsStack = createStackNavigator<TestsStackParamList>();
const StoreStack = createStackNavigator<StoreStackParamList>();
const ProfileStack = createStackNavigator<ProfileStackParamList>();

const HomeStackNavigator = () => (
  <HomeStack.Navigator>
    <HomeStack.Screen
      name="Home"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <HomeStack.Screen name="HomeDetail" component={HomeDetailScreen} />
  </HomeStack.Navigator>
);

const ClassesStackNavigator = () => (
  <ClassesStack.Navigator>
    <ClassesStack.Screen
      name="Classes"
      component={ClassesScreen}
      options={{ headerShown: false }}
    />
    <ClassesStack.Screen name="ClassesDetail" component={ClassesDetailScreen} />
  </ClassesStack.Navigator>
);

const TestsStackNavigator = () => (
  <TestsStack.Navigator>
    <TestsStack.Screen
      name="Tests"
      component={TestsScreen}
      options={{ headerShown: false }}
    />
    <TestsStack.Screen name="TestsDetail" component={TestsDetailScreen} />
  </TestsStack.Navigator>
);

const StoreStackNavigator = () => (
  <StoreStack.Navigator>
    <StoreStack.Screen
      name="Store"
      component={StoreScreen}
      options={{ headerShown: false }}
    />
    <StoreStack.Screen name="StoreDetail" component={StoreDetailScreen} />
  </StoreStack.Navigator>
);

const ProfileStackNavigator = () => (
  <ProfileStack.Navigator>
    <ProfileStack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ headerShown: false }}
    />
    <ProfileStack.Screen name="ProfileDetail" component={ProfileDetailScreen} />
  </ProfileStack.Navigator>
);

const RootNavigator = () => {
  const { status } = useAuth();

  if (status === "checking") {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {status === "logged_in" ? (
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.white },
            headerTitleStyle: { color: colors.black },
            tabBarStyle: { backgroundColor: colors.white },
            tabBarActiveTintColor: colors.black,
            tabBarInactiveTintColor: colors.gray400,
          }}
        >
          <Tab.Screen name="Home" component={HomeStackNavigator} />
          <Tab.Screen name="Classes" component={ClassesStackNavigator} />
          <Tab.Screen name="Tests" component={TestsStackNavigator} />
          <Tab.Screen name="Store" component={StoreStackNavigator} />
          <Tab.Screen name="Profile" component={ProfileStackNavigator} />
        </Tab.Navigator>
      ) : (
        <AuthScreen />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
