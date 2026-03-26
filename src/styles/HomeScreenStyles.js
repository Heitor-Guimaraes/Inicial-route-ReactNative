import { StyleSheet, Platform } from "react-native";
import { STATUS_BAR_HEIGHT, PRIMARY_COLOR,PRIMARY_COLOR_YELLOW,PRIMARY_COLOR_RED,TEXT_COLOR_DARK, TEXT_COLOR_LIGHT,TEXT_COLOR_MEDIUM,TEXT_COLOR_DESABLED,BACKGROUND_COLOR_LIGHT,BACKGROUND_COLOR_INPUT,OVERLAY_COLOR} from "../constants/styles";
import { add } from "react-native/types_generated/Libraries/Animated/AnimatedExports";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: BACKGROUND_COLOR_LIGHT,
        paddingTop: STATUS_BAR_HEIGHT,
    },
    title : 
    {   fontSize: 28,
        fontWeight:700,
        color: TEXT_COLOR_DARK,
        textAlign: 'center',
        marginVertical: 20,
    },

    loader,listEmptyContainer :    {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        flex: 1,
        marginHorizontal: 15,

    },
    emptyText: {
        fontSize: 16,
        color: TEXT_COLOR_DESABLED,
    },
    
    addButton: {
        backgroundColor: PRIMARY_COLOR,
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 30,
        right: 30,
        elevation: 6,
         
    },


});