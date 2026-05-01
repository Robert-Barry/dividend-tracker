// src/components/DividendChart.tsx

import React, { useMemo} from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { calculateDividendGrowth } from '../utils/financeMath';

interface DividendChartProps {
    initialInvestment: number;
    annualYield: number;
    monthlyContribution: number;
}

export const DividendChart: React.FC<DividendChartProps> = ({ initialInvestment, annualYield, monthlyContribution }) => {
    // useMemo ensures we only recalculate the 20-year array if the user changes an input
    const projectionData = useMemo(() => {
        return calculateDividendGrowth(initialInvestment, annualYield, monthlyContribution, 10);
    }, [initialInvestment, annualYield, monthlyContribution]);

    // Format data for the Chart Kit library
    const chartData = {
        // We only want to show lables for every 2 years to prevent overcrowding the X-axis
        labels: projectionData.map(p => p.year % 2 === 0 ? `Yr ${p.year}` : ''),
        datasets: [
            {
                // Graph the growth of the passive income itself
                data: projectionData.map(p => p.annualDividendIncome),
                color: (opacity = 1) => `rgba(46, 204, 113, ${opacity})`,
                strokeWidth: 3,
            }
        ],
    };

    const screenWidth = Dimensions.get('window').width - 40;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>10-Year Passive Income Projection</Text>
            <Text style={styles.subtitle}>
                Assumes DRIP (Dividend Reinvestment)
            </Text>

            <LineChart
                data={chartData}
                width={screenWidth - 10}
                height={220}
                yAxisLabel='$'
                yAxisInterval={1}
                chartConfig={{
                    backgroundColor: '#ffffff',
                    backgroundGradientFrom: '#ffffff',
                    backgroundGradientTo: '#ffffff',
                    decimalPlaces: 0,
                    color: (opacity = 1) => `rgba(46, 204, 113, ${opacity})`,
                    labelColor: (opacity = 1) => `rgba(100, 100, 100, ${opacity})`,
                    style: { borderRadius: 16 },
                    propsForDots: {
                        r: '4',
                        strokeWidth: '2',
                        stroke: '#27ae60'
                    }
                }}
                bezier
                style={styles.chart}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 30,
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 12,
        color: '#888',
        marginBottom: 15,
    },
    chart: {
        marginVertical: 8,
        borderRadius: 16,
        marginLeft: -15, // Nudges the chart left to align with the text
    }
});