import { useNavigation, NavigationProp } from "@react-navigation/native";
import { keysRoot, RootStackParamList } from "../navigation/navigationTypes";

export function useGoTo(){
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return navigation.navigate
}