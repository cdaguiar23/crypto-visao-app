import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getMarketData } from '../services/api';
import CoinItem from '../components/CoinItem';

const HomeScreen = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchCoins = async () => {
        setLoading(true);
        const data = await getMarketData();
        setCoins(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchCoins();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.titleWrapper}>
                <Text style={styles.largeTitle}>Crypto Visão</Text>
            </View>
            <View style={styles.divider} />
            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 50 }} />
            ) : (
                <FlatList
                    keyExtractor={(item) => item.id}
                    data={coins}
                    renderItem={({ item, index }) => (
                        <CoinItem marketCoin={item} index={index + 1} />
                    )}
                    refreshing={loading}
                    onRefresh={fetchCoins}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    titleWrapper: {
        marginTop: 20,
        paddingHorizontal: 16,
    },
    largeTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: 'black',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#A9ABB1',
        marginHorizontal: 16,
        marginTop: 16,
    },
});

export default HomeScreen;
