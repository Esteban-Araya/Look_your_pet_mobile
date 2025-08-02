import React from "react";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs"
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { Singup } from "../screens/Singup/singup";
import { Login } from "../screens/Login/login";
import { CreatePost } from "../screens/CreatePost/CreatePost";
const Stack = createNativeStackNavigator() 

function StackGroup(){
    return (
        <Stack.Navigator initialRouteName="feed"  
            screenOptions={()=> ({
                headerShown: false,
            })}
        >
            <Stack.Screen name="login" component={Login}/> 
            <Stack.Screen name="singup" component={Singup}/> 

            <Stack.Screen name="feed" component={TabGroup}/>
        </Stack.Navigator>
    )
}
 
const Tab = createBottomTabNavigator();

export function TabGroup() {
    return (
        <Tab.Navigator initialRouteName="create_post">
            <Tab.Screen name="create_post" component={CreatePost} /> 
        </Tab.Navigator> 
    )
}

export function Navigation() {
    return (
        <NavigationContainer>
           <StackGroup/>
        </NavigationContainer>
    )
}