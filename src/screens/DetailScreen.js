import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { getCoinMarketChart } from '../services/api';

const DetailScreen = ({ route }) => {
    const { coinId } = route.params;
    const [coinChart, setCoinChart] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchChart = async () => {
            setLoading(true);
            const data = await getCoinMarketChart(coinId);
            setCoinChart(data);
            setLoading(false);
        };
        fetchChart();
    }, [coinId]);

    if (loading || !coinChart) {
        return <ActivityIndicator size="large" style={styles.loader} />;
    }

    const prices = coinChart.prices.map((price) => price[1]);
    // Downsample to avoid performance issues
    const filteredPrices = prices.filter((_, index) => index % 12 === 0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{coinId.toUpperCase()}</Text>
            <LineChart
                data={{
                    labels: [],
                    datasets: [
                        {
                            data: filteredPrices,
                        },
                    ],
                }}
                width={Dimensions.get('window').width - 16}
                height={220}
                yAxisLabel="R$"
                yAxisInterval={1}
                chartConfig={{
                    backgroundColor: '#ffffff',
                    backgroundGradientFrom: '#ffffff',
                    backgroundGradientTo: '#ffffff',
                    decimalPlaces: 2,
                    color: (opacity = 1) => `rgba(22, 199, 132, ${opacity})`,
                    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                    style: {
                        borderRadius: 16,
                    },
                    propsForDots: {
                        r: '0',
                    },
                }}
                bezier
                style={{
                    marginVertical: 8,
                    borderRadius: 16,
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingTop: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
    },
});

export default DetailScreen;
