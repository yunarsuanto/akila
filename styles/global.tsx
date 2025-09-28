import { StyleSheet } from 'react-native';

export const GlobalStyles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    textTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    textBody: {
        fontSize: 16,
        color: '#555',
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        height: 52,
        width: '100%',
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        borderColor: '#F5F5F5',
        borderTopWidth: 1.5,
        borderLeftWidth: 1.5,
        borderRightWidth: 1.5,
        position: 'absolute',
        bottom: 0,
    },
    navItem: { alignItems: 'center', justifyContent: 'center', width: 32, height: 32},
    labelActive: { fontSize: 12, marginTop: 4, color: 'rgb(222, 157, 73)' },
    labelInactive: { fontSize: 12, marginTop: 4, color: 'rgb(113, 126, 70)' },
    boxMenu: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
    bgColorActiveMenu: { backgroundColor: 'rgb(222, 157, 73)' },
    bgColorInactiveMenu: { backgroundColor: 'white' },
    header: {
        position: 'absolute',
        top: 30,
        left: 0,
        right: 0,
        height: 48,
        zIndex: 10,
    },
    headerItems: {
        height: '100%',
        backgroundColor: 'tomato',
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: 'black',
        borderWidth: 1,
    },
    logo: {
        width: 40,
        height: 40,
        marginRight: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
        textTransform: 'capitalize',
        width: '100%',
    },
    width_10: {
        width: "10%"
    },
    width_20: {
        width: '20%'
    },
    width_30: {
        width: '30%'
    },
    width_40: {
        width: '40%'
    },
    width_50: {
        width: '50%'
    },
    width_60: {
        width: '60%'
    },
    width_70: {
        width: '70%'
    },
    width_80: {
        width: '80%'
    },
    width_90: {
        width: '90%'
    },
    width_100: {
        width: '100%'
    },
    containterScreen: {
        flex: 1, 
    }
});

export const GlobalStylesValue = {
    colorActiveMenu: '#799EFF',
    colorInactiveMenu: '#383838',
    sizeIconSmall: 18,
    sizeIconMedium: 24,
    sizeIconLarge: 30,
    colorBlueTheme: '#799EFF',
    colorBlueWhiteTheme: '#C1D1EA',
    colorYellowTheme: '#FFBC4C',
    colorYellowWhiteTheme: '#FFDE63',
    colorGreenTheme: '#A3DC9A',
    colorGreenWhiteTheme: '#DEE791',
    colorPinkTheme: '#DC9A9A',
    colorPinkWhiteTheme: '#D991E7',
    colorPurpleTheme: '#8a38f5',
    colorPurpleWhiteTheme: '#9565d4',
    colorRedTheme: '#f5383b',
    colorRedWhiteTheme: '#ef7678',
    colorCreamTheme: 'rgb(254, 255, 196)',
    colorBlueGrayTheme: '#E1F2F9',
    colorGrayTheme: '#F5F5F5',
}
