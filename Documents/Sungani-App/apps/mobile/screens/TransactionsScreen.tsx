import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TransactionsScreen() {
  const [filterType, setFilterType] = useState('all');

  const transactions = [
    {
      id: 1,
      name: 'Grocery Shopping',
      category: 'Food & Dining',
      amount: -350,
      date: '3 Dec 2024',
      icon: '🛒',
      type: 'expense',
    },
    {
      id: 2,
      name: 'Salary Deposit',
      category: 'Income',
      amount: 10000,
      date: '1 Dec 2024',
      icon: '💰',
      type: 'income',
    },
    {
      id: 3,
      name: 'Electric Bill',
      category: 'Utilities',
      amount: -450,
      date: '30 Nov 2024',
      icon: '⚡',
      type: 'expense',
    },
    {
      id: 4,
      name: 'Fuel',
      category: 'Transport',
      amount: -280,
      date: '29 Nov 2024',
      icon: '⛽',
      type: 'expense',
    },
    {
      id: 5,
      name: 'Freelance Work',
      category: 'Income',
      amount: 2500,
      date: '28 Nov 2024',
      icon: '💼',
      type: 'income',
    },
    {
      id: 6,
      name: 'Movie Tickets',
      category: 'Entertainment',
      amount: -150,
      date: '27 Nov 2024',
      icon: '🎬',
      type: 'expense',
    },
  ];

  const filteredTransactions =
    filterType === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filterType);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterBtn, filterType === 'all' && { backgroundColor: '#408086' }]}
          onPress={() => setFilterType('all')}
        >
          <Text
            style={[styles.filterBtnText, filterType === 'all' && styles.filterBtnTextActive]}
          >
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filterType === 'income' && { backgroundColor: '#408086' }]}
          onPress={() => setFilterType('income')}
        >
          <Text
            style={[styles.filterBtnText, filterType === 'income' && styles.filterBtnTextActive]}
          >
            Income
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filterType === 'expense' && { backgroundColor: '#408086' }]}
          onPress={() => setFilterType('expense')}
        >
          <Text
            style={[styles.filterBtnText, filterType === 'expense' && styles.filterBtnTextActive]}
          >
            Expenses
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transactions List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {filteredTransactions.map((transaction) => (
            <TouchableOpacity key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionLeft}>
                <Text style={styles.transactionIcon}>{transaction.icon}</Text>
                <View>
                  <Text style={styles.transactionName}>{transaction.name}</Text>
                  <Text style={styles.transactionCategory}>{transaction.category}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  { color: transaction.amount > 0 ? '#10b981' : '#ef4444' },
                ]}
              >
                {transaction.amount > 0 ? '+' : ''}ZMW {Math.abs(transaction.amount).toLocaleString()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterBtnActive: {
    backgroundColor: '#6366f1',
  },
  filterBtnText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  filterBtnTextActive: {
    color: '#fff',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  transactionIcon: {
    fontSize: 28,
  },
  transactionName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  transactionCategory: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 11,
    color: '#94a3b8',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '700',
  },
});
