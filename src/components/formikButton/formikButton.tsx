import React from "react";
import { Text, TextInputProps, Pressable} from "react-native";
import { StyleSheet } from "react-native";
import colors from "../../styles/color";

type Props = {
    text: string;
    handle: ()=> void;
} & TextInputProps;

export const FormikButton : React.FC<Props> = ({text, handle, ...props}) =>{

    return (

        <Pressable onPress={handle}  style={ ({pressed}) => [styles.button, props.style ]}>
        {({pressed}) => (
            <Text style={{fontSize: pressed ? 25 : 20}}>{text}</Text>
        )}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.orange,
        borderRadius: 20,
        alignItems: "center",
        borderColor: "black",
        borderWidth: 2,
        
    }
})