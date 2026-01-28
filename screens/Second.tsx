import { useLayoutEffect } from "react";
import { RootStackParamList } from "../App";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";



type SecondProps = NativeStackScreenProps<RootStackParamList, 'Second'>;

export default function Second({ navigation, route }: SecondProps) {

    useLayoutEffect(() => {
        navigation.setOptions({
            headerStyle: { backgroundColor: 'lightyellow' },
            headerTitleStyle: { fontWeight: 'bold', color: 'black' },
            headerTintColor: 'red'
        });
    }, [])

    return (
        <View style={styles.container} >
            <Text>Welcome to the Second Screen!</Text>
            <Text>{route.params.message}</Text>
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});