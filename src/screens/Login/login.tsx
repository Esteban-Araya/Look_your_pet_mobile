import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Formik } from "formik";
import { RegistrerInputValue } from "../../components/registrerInput/registrerInput";
import { FormikButton } from "../../components/formikButton/formikButton";
import { RedirectText } from "../../components/redirectText/redirectText";
import { styles } from "./loginStyle";

const initialValues = {
    email: "",
    password: ""
}

export function Login(){
    const Insets = useSafeAreaInsets()

    return(
        <Formik initialValues={initialValues} onSubmit={(values) => {
            console.log(values );
                        
            }}>
            {({handleSubmit}) => {
                return(
                    <View style={[styles.login,  {paddingTop: Insets.top + 10}]}>
                        <RegistrerInputValue
                        name="email"
                        placeholder="E-mail"
                        />
                        <RegistrerInputValue
                        name="password"
                        placeholder="Password"
                        secureTextEntry
                        />
                        <View >
                            <FormikButton 
                            style={styles.button_login}
                            text="Log in"
                            handle={handleSubmit}
                            />
                        </View>
                        <RedirectText
                            normal_text = "If you don't have an acount"
                            redirect_text = "Sing up"
                            screen = "singup"
                        />
                    </View>
                )
            }}
        </Formik>
    )
}
