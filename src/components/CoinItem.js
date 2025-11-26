import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const CoinItem = ({ marketCoin, index }) => {
    const navigation = useNavigation();

    const {
        id,
        name,
        current_price,
        market_cap_rank,
        price_change_percentage_7d_in_currency,
        symbol,
        image,
    } = marketCoin;

    const percentageColor =
        price_change_percentage_7d_in_currency < 0 ? '#ea3943' : '#16c784';

    return (
        <TouchableOpacity
            style={styles.coinContainer}
            onPress={() => navigation.navigate('Detail', { coinId: id })}
        >
            <Text style={styles.indexNumber}>{index}</Text>
            <Image
                source={{ uri: image }}
                style={{ height: 30, width: 30, marginRight: 10, alignSelf: 'center' }}
            />
            <View>
                <Text style={styles.title}>{name}</Text>
                <View style={{ flexDirection: 'row' }}>
                    <View style={styles.rankContainer}>
                        <Text style={styles.rank}>{market_cap_rank}</Text>
                    </View>
                    <Text style={styles.text}>{symbol.toUpperCase()}</Text>
                    <Text
                        style={{
                            color: percentageColor,
                            marginLeft: 5,
                        }}
                    >
                        {price_change_percentage_7d_in_currency?.toFixed(2)}%
                    </Text>
                </View>
            </View>
            <View style={{ marginLeft: 'auto', alignItems: 'flex-end' }}>
                <Text style={styles.title}>
                    {current_price?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    coinContainer: {
        flexDirection: 'row',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#A9ABB1',
        padding: 15,
    },
    title: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 3,
    },
    text: {
        color: 'black',
        marginRight: 5,
    },
    rankContainer: {
        backgroundColor: '#585858',
        paddingHorizontal: 5,
        borderRadius: 5,
        marginRight: 5,
    },
    rank: {
        fontWeight: 'bold',
        color: 'white',
    },
    indexNumber: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#585858',
        marginRight: 10,
        alignSelf: 'center',
        minWidth: 20,
    },
});

export default CoinItem;
