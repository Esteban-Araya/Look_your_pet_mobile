import React from "react";
import { useField } from "formik";
import { TextInput, TextInputProps} from "react-native";

export type DADADA = {
    name: string;
} & TextInputProps;

export const FormikInputValue: React.FC<DADADA> = ({name, ...props}) => {
    const [field, meta, helpers] = useField(name)
    return (
        <TextInput
            value={field.value}
            onChangeText={value => helpers.setValue(value)}
            {...props}
        />
    )
}
