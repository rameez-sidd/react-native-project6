import { StyleSheet, Text, View } from 'react-native'
import type { JSX, PropsWithChildren } from 'react'

type CurrencyButtonProps = PropsWithChildren<{
    name: string;
    flag: string;
}>

const CurrencyButton = (props: CurrencyButtonProps): JSX.Element => {

    return (
        <View style={styles.container}>
            <Text style={styles.flag}>{props.flag}</Text>
            <Text style={styles.name}>{props.name}</Text>
        </View>
    )
}

export default CurrencyButton

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        padding: 10,
        minHeight: 120
    },
    flag: {
        fontSize: 28,
        color: '#ffffff',      
    },
    name: {
        fontSize: 12,
        fontWeight: '700',
        color: '#2d3436',
        textAlign: 'center'
        
    }
})