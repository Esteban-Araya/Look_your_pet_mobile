import React from "react";
import { View } from "react-native";
import { Formik } from "formik";
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { RegistrerInputValue } from "../../components/registrerInput/registrerInput";
import { FormikButton } from "../../components/formikButton/formikButton";
import { styles } from "./singupStyle"; 
import { RedirectText } from "../../components/redirectText/redirectText";

const initialValues = {
    email: "",
    password: "",
    username: "",
    password_valid: "",
}

export function Singup(){
    const Insets = useSafeAreaInsets()

    return(
        <Formik initialValues={initialValues} onSubmit={(values) => {
            console.log(values );
                        
            }}>
            {({handleSubmit}) => {
                return(
                    <View style={[styles.singup,  {paddingTop: Insets.top + 10}]}>
                        <RegistrerInputValue
                        name="email"
                        placeholder="E-mail"
                        />
                        <RegistrerInputValue
                        name="username"
                        placeholder="username"
                        />
                        <RegistrerInputValue
                        name="password"
                        placeholder="Password"
                        secureTextEntry
                        />
                        <RegistrerInputValue
                        name="password_valid"
                        placeholder="password again"
                        secureTextEntry
                        />
                        <View>
                            <FormikButton 
                            style={styles.button_singup}
                            text="Sing up"
                            handle={handleSubmit}
                            />
                        </View>
                        <RedirectText
                            normal_text = "If you have an acount you have"
                            redirect_text = "log in"
                            screen = "login"
                        />
                    </View>


                )
            }}
        </Formik>
    )
}

