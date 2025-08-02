import { View, Text, Pressable,TextInputProps } from "react-native";
import { styles } from "./redirectTextStyle";
import { keysRoot } from "../../navigation/navigationTypes";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useGoTo } from "../../navigation/NavigationHook";

type Props = {
    normal_text: string;
    redirect_text: string;
    screen: keysRoot;
} 

export const RedirectText: React.FC<Props> = ({normal_text, redirect_text, screen}) => {
    const goTo = useGoTo();
    
    return( 
        <View style={styles.view}>
            <Text style={styles.normal_text}>{normal_text} </Text>
            <Pressable onPress={() => goTo(screen)} >
                <Text style={styles.redirect_text}>{redirect_text}</Text>
            </Pressable>   
        </View> 
    )
}