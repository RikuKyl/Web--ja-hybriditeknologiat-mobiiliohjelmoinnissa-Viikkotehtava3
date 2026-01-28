import { useLayoutEffect } from "react";
import { RootStackParamList } from "../App";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";


type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function Home({ navigation }: HomeProps) {

    useLayoutEffect(() => {
        navigation.setOptions({
            headerStyle: { backgroundColor: 'lightblue' },
            headerTitleStyle: { fontWeight: 'bold', color: 'black' },
            headerRight: () => (
                <Ionicons
                    name="arrow-forward"
                    size={24}
                    color="black"
                    style={{marginLeft: 0, padding: 0}}
                    onPress={() => navigation.navigate('Second', { message: 'Hello from Home!' })}
                    />
            )
        });
    }, [])

    return (
        <View style={styles.container} >
            <Text>Welcome to the Home Screen!</Text>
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