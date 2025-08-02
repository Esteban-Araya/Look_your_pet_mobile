import React from "react";
import { useField } from "formik";
import { TextInputProps} from "react-native";
import { StyleSheet } from "react-native";
import { FormikInputValue } from "../formikInput/formikInput";
import colors from "../../styles/color";

export type Props = {
    name: string;
} & TextInputProps;

export const RegistrerInputValue: React.FC<Props> = ({name, ...props}) => {
    const [field, meta, helpers] = useField(name)
    return (
        <FormikInputValue
            name={name}
            style={styles.input}
            placeholderTextColor="black"
            {...props}
        />
    )
}

const styles = StyleSheet.create({
    input:{
        marginTop: 17,
        marginHorizontal: 20,
        borderRadius: 20,
        backgroundColor: colors.orange,
        paddingHorizontal: 25,
        textAlign: "left",
        borderColor: "black",
        borderWidth: 2
    }
})