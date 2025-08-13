
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const Earnings = () => {
    const [selectedMonth, setSelectedMonth] = useState('March, 2025');

    const monthlyData = [
        { month: 'January, 2025', amount: 4000, sessions: 32, avgPerDay: 130 },
        { month: 'February, 2025', amount: 3800, sessions: 38, avgPerDay: 125 },
        { month: 'March, 2025', amount: 5300, sessions: 51, avgPerDay: 175 },
    ];

    const chartData = [
        { month: 'Jan', value: 80 },
        { month: 'Feb', value: 90 },
        { month: 'Mar', value: 100 },
        { month: 'Apr', value: 85 },
        { month: 'May', value: 95 },
        { month: 'Jun', value: 110 },
        { month: 'Jul', value: 75 },
    ];

    const transactions = [
        { name: 'Johnson Smith', plan: 'Basic Plan', amount: 9.95, method: 'Via Credit Card' },
        { name: 'Sarah Evans', plan: 'Full Support Plan', amount: 64.99, method: 'Via Paypal' },
        { name: 'Rebeka Donne', plan: 'Full Support Plan', amount: 64.99, method: 'Via Credit Card' },
    ];

    const currentMonthData = monthlyData.find(data => data.month === selectedMonth);
    const maxChartValue = Math.max(...chartData.map(item => item.value));

    const renderChart = () => (
        <View style={styles.chartContainer}>
            <View style={styles.yAxis}>
                <Text style={styles.yAxisLabel}>€240</Text>
                <Text style={styles.yAxisLabel}>€160</Text>
                <Text style={styles.yAxisLabel}>€80</Text>
                <Text style={styles.yAxisLabel}>0</Text>
            </View>
            <View style={styles.chartArea}>
                <View style={styles.chartBars}>
                    {chartData.map((item, index) => (
                        <View key={index} style={styles.barContainer}>
                            <View
                                style={[
                                    styles.bar,
                                    {
                                        height: (item.value / maxChartValue) * 120,
                                        backgroundColor: '#7dd3c4',
                                    },
                                ]}
                            />
                            <Text style={styles.barLabel}>{item.month}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity>
                    <Ionicons name="menu" size={24} color="#666" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Earning and Billings</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Monthly Overview */}
                <View style={styles.overviewContainer}>
                    <Text style={styles.sectionTitle}>Monthly Overview</Text>
                    <View style={styles.overviewCards}>
                        <View style={styles.overviewCard}>
                            <Text style={styles.overviewLabel}>Monthly Revenue</Text>
                            <Text style={styles.overviewAmount}>€5200</Text>
                            <Text style={styles.overviewChange}>+8.3% from last month</Text>
                        </View>
                        <View style={styles.overviewCard}>
                            <Text style={styles.overviewLabel}>Total Session</Text>
                            <Text style={styles.overviewAmount}>43</Text>
                            <Text style={styles.overviewChangeNegative}>-5 from last month</Text>
                        </View>
                    </View>
                </View>

                {/* Monthly Earning Comparison */}
                <View style={styles.comparisonContainer}>
                    <Text style={styles.sectionTitle}>Monthly Earning Comparison</Text>
                    {monthlyData.map((data, index) => (
                        <View key={index} style={styles.comparisonRow}>
                            <View style={styles.comparisonLeft}>
                                <Text style={styles.comparisonMonth}>{data.month}</Text>
                                <Text style={styles.comparisonSessions}>{data.sessions} Sessions</Text>
                            </View>
                            <View style={styles.comparisonRight}>
                                <Text style={styles.comparisonAmount}>€{data.amount}</Text>
                                <Text style={styles.comparisonAverage}>Average €{data.avgPerDay}/day</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Monthly Session Statistic */}
                <View style={styles.chartSection}>
                    <Text style={styles.sectionTitle}>Monthly Session Statistic</Text>
                    {renderChart()}
                </View>

                {/* Right Side Content */}
                <View style={styles.rightSideContainer}>
                    {/* Current Month Highlight */}
                    <View style={styles.currentMonthCard}>
                        <Text style={styles.currentMonthTitle}>{selectedMonth}</Text>
                        <Text style={styles.currentMonthAmount}>€{currentMonthData?.amount}</Text>
                        <Text style={styles.currentMonthSessions}>{currentMonthData?.sessions} Sessions</Text>
                        <Text style={styles.currentMonthAverage}>Average €{currentMonthData?.avgPerDay}/day</Text>
                    </View>

                    {/* Monthly Session Chart */}
                    <View style={styles.monthlyChartCard}>
                        <Text style={styles.cardTitle}>Monthly Session Statistic</Text>
                        {renderChart()}
                    </View>

                    {/* Recent Transactions */}
                    <View style={styles.transactionsCard}>
                        <Text style={styles.cardTitle}>Recent Transactions</Text>
                        {transactions.map((transaction, index) => (
                            <View key={index} style={styles.transactionRow}>
                                <View style={styles.transactionLeft}>
                                    <Text style={styles.transactionName}>{transaction.name}</Text>
                                    <Text style={styles.transactionPlan}>{transaction.plan}</Text>
                                </View>
                                <View style={styles.transactionRight}>
                                    <Text style={styles.transactionAmount}>€{transaction.amount}</Text>
                                    <Text style={styles.transactionMethod}>{transaction.method}</Text>
                                </View>
                            </View>
                        ))}
                        <TouchableOpacity style={styles.loadMoreButton}>
                            <Text style={styles.loadMoreText}>Load More</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginLeft: 15,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 15,
    },
    overviewContainer: {
        marginBottom: 30,
    },
    overviewCards: {
        flexDirection: 'row',
        gap: 15,
    },
    overviewCard: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    overviewLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    overviewAmount: {
        fontSize: 24,
        fontWeight: '700',
        color: '#333',
        marginBottom: 5,
    },
    overviewChange: {
        fontSize: 12,
        color: '#4ade80',
    },
    overviewChangeNegative: {
        fontSize: 12,
        color: '#ef4444',
    },
    comparisonContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    comparisonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    comparisonLeft: {
        flex: 1,
    },
    comparisonMonth: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    comparisonSessions: {
        fontSize: 14,
        color: '#666',
    },
    comparisonRight: {
        alignItems: 'flex-end',
    },
    comparisonAmount: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        marginBottom: 4,
    },
    comparisonAverage: {
        fontSize: 12,
        color: '#666',
    },
    chartSection: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    chartContainer: {
        flexDirection: 'row',
        height: 180,
        alignItems: 'flex-end',
    },
    yAxis: {
        justifyContent: 'space-between',
        height: 140,
        marginRight: 15,
        paddingVertical: 10,
    },
    yAxisLabel: {
        fontSize: 12,
        color: '#666',
    },
    chartArea: {
        flex: 1,
        height: 140,
    },
    chartBars: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: '100%',
        paddingTop: 20,
    },
    barContainer: {
        alignItems: 'center',
        flex: 1,
        maxWidth: 30,
    },
    bar: {
        width: 20,
        backgroundColor: '#7dd3c4',
        borderRadius: 2,
        marginBottom: 8,
    },
    barLabel: {
        fontSize: 10,
        color: '#666',
        textAlign: 'center',
    },
    rightSideContainer: {
        marginBottom: 30,
    },
    currentMonthCard: {
        backgroundColor: '#7dd3c4',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        alignItems: 'center',
    },
    currentMonthTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
        marginBottom: 8,
    },
    currentMonthAmount: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    currentMonthSessions: {
        fontSize: 14,
        color: '#fff',
        opacity: 0.9,
        marginBottom: 4,
    },
    currentMonthAverage: {
        fontSize: 12,
        color: '#fff',
        opacity: 0.8,
    },
    monthlyChartCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 15,
    },
    transactionsCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    transactionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    transactionLeft: {
        flex: 1,
    },
    transactionName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    transactionPlan: {
        fontSize: 12,
        color: '#666',
    },
    transactionRight: {
        alignItems: 'flex-end',
    },
    transactionAmount: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    transactionMethod: {
        fontSize: 11,
        color: '#666',
    },
    loadMoreButton: {
        alignItems: 'center',
        paddingVertical: 15,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 8,
    },
    loadMoreText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
});

export default Earnings;