import React from "react";
import { Text, TextInputProps, View} from "react-native";
import { Formik } from "formik";
import { FormikButton } from "../../components/formikButton/formikButton";
import { FormikInputValue } from "../../components/formikInput/formikInput";
import { styles } from "./CreatePostStyle";
import { SwitchButton } from "./components/SwitchButton/SwitchButton"; 
const initialValues = {
    email: "",
    password: ""
}

export function CreatePost(){

    return(
        <Formik initialValues={initialValues} onSubmit={(values) => {
            console.log(values );
                        
            }}> 
            {({handleSubmit}) => {
                return(
                    <View>
                        <View style={styles.view_button}>
                            <FormikButton 
                            style={styles.button_post}
                            text="Post"
                            handle={handleSubmit}
                            />
                        </View>
                        <FormikInputValue
                        name="content"
                        placeholder="what did tou see?"
                        />
                        <SwitchButton />
                    </View>
                )
            }}
        </Formik>
    )
}