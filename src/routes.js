import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './pages/Home';
import Mapa from './pages/Mapa';


const AppStack = createNativeStackNavigator();

export default function Routes(){
    return(
        <NavigationContainer>
             <AppStack.Navigator headerMode="none" initialRouteName='Home' screenOptions={{
                cardStyle:{backgroundColor: '#F0F0F5'}
            }}>

              
                <AppStack.Screen name="Home"   component={Home}/>
                <AppStack.Screen name="Mapas" component={Mapa}/>
               
               
            </AppStack.Navigator>
        </NavigationContainer>
    );
}