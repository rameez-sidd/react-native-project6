import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { currencyByRupee } from './constants'
import CurrencyButton from './components/CurrencyButton'
import { Snackbar } from 'react-native-snackbar'

const App = () => {
    const [inputVal, setInputVal] = useState('');
    const [resultVal, setResultVal] = useState('');
    const [targetCurrency, setTargetCurrency] = useState('');

    const buttonPressed = (targetValue: Currency) => {
        if (!inputVal) {
            return Snackbar.show({
                text: "Enter a value to convert",
                duration: Snackbar.LENGTH_LONG,
                backgroundColor: '#ea7773',
                textColor: '#000000'
            })
        }

        const inputAmount = parseFloat(inputVal);
        if (!isNaN(inputAmount)) {
            const convertedValue = inputAmount * targetValue.value;
            const result = `${targetValue.symbol} ${convertedValue.toFixed(2)} 🤑`;
            setResultVal(result);
            setTargetCurrency(targetValue.name);
        } else {
            return Snackbar.show({
                text: "Not a valid number to convert",
                backgroundColor: '#f4be2c',
                textColor: '#000000'
            })
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.topContainer}>
                {
                    resultVal && (
                        <Text style={styles.resultTxt}>{resultVal}</Text>
                    )
                }
                <View style={styles.rupeesContainer}>

                    <Text style={styles.rupee}>₹</Text>
                    <TextInput
                        style={styles.inputAmountField}
                        maxLength={14}
                        value={inputVal}
                        clearButtonMode='always'
                        onChangeText={setInputVal}
                        keyboardType='number-pad'
                        placeholder='Enter amount in Rupees'
                    />
                </View>

            </View>

            <View style={styles.bottomContainer}>
                <FlatList
                    data={currencyByRupee}
                    contentContainerStyle={styles.listContainer}
                    keyExtractor={item => item.name}
                    renderItem={({ item }) => (
                        <Pressable
                            style={[styles.button, targetCurrency === item.name && styles.selected]}
                            onPress={() => buttonPressed(item)}
                        >
                            <CurrencyButton {...item} />
                        </Pressable>
                    )}
                />
            </View>
        </SafeAreaView>
    )
}

export default App

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#edfbfe',
        padding: 12
    },
    topContainer: {
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 24
    },
    resultTxt: {
        fontSize: 32,
        color: '#000000',
        fontWeight: '700',
    },
    rupee: {
        fontSize: 22,
        color: '#000000',
        fontWeight: '800',
    },
    rupeesContainer: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputAmountField: {
        flexGrow: 1,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        marginLeft: 12
    },
    bottomContainer: {
        flex: 3,
    },
    listContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'flex-start',

    },
    button: {
        margin: 6,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        backgroundColor: '#fff',
        elevation: 2,
        shadowOffset: {
            width: 1,
            height: 1,
        },
        shadowColor: '#333',
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    selected: {
        backgroundColor: '#ffeaa7',
    },
})