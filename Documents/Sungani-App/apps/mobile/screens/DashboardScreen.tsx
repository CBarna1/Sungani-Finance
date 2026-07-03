import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context/AppContext';

export default function DashboardScreen() {
  const { allocation, totalAmount } = useAppContext();
  const [selectedMonth, setSelectedMonth] = useState('This Month');

  // Use real allocation if available, otherwise use mock data
  const categories = allocation || [
    { name: 'Food & Dining', amount: 2500, percentage: 30, icon: '🍔', color: '#ef4444' },
    { name: 'Transport', amount: 1800, percentage: 21, icon: '🚗', color: '#f97316' },
    { name: 'Entertainment', amount: 1200, percentage: 14, icon: '🎬', color: '#8b5cf6' },
    { name: 'Utilities', amount: 1500, percentage: 18, icon: '⚡', color: '#10b981' },
    { name: 'Other', amount: 1500, percentage: 17, icon: '📦', color: '#6b7280' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Dashboard</Text>
          <TouchableOpacity style={styles.notificationBtn}>
            <Text style={styles.notificationIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* Main Balance Card */}
        <View style={[styles.balanceCard, { backgroundColor: '#408086' }]}>
          <Text style={styles.balanceLabel}>Total Allocated</Text>
          <Text style={styles.balanceAmount}>ZMW {totalAmount.toLocaleString()}</Text>
          <View style={styles.balanceDetails}>
            <View style={styles.balanceItem}>
              <Text style={styles.balanceItemIcon}>📈</Text>
              <View>
                <Text style={styles.balanceItemLabel}>Categories</Text>
                <Text style={styles.balanceItemAmount}>{categories.length} active</Text>
              </View>
            </View>
            <View style={styles.balanceItem}>
              <Text style={styles.balanceItemIcon}>✅</Text>
              <View>
                <Text style={styles.balanceItemLabel}>Status</Text>
                <Text style={styles.balanceItemAmount}>{totalAmount > 0 ? 'Active' : 'Pending'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Budget Progress */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Allocation Overview</Text>
          <View style={styles.budgetCard}>
            <View style={styles.budgetHeader}>
              <View>
                <Text style={styles.budgetLabel}>Total Amount</Text>
                <Text style={styles.budgetAmount}>ZMW {totalAmount.toLocaleString()}</Text>
              </View>
              <Text style={styles.budgetPercent}>100%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '100%', backgroundColor: '#408086' }]} />
            </View>
            <Text style={styles.budgetRemaining}>
              Distributed across {categories.length} categories
            </Text>
          </View>
        </View>

        {/* Spending by Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Spending by Category</Text>
          {categories.map((category) => (
            <View key={category.name} style={styles.categoryItem}>
              <View style={styles.categoryLeft}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <View>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.categoryAmount}>ZMW {category.amount.toLocaleString()}</Text>
                </View>
              </View>
              <View style={styles.categoryRight}>
                <Text style={styles.categoryPercent}>{category.percentage}%</Text>
                <View style={styles.categoryBar}>
                  <View
                    style={[
                      styles.categoryBarFill,
                      { width: `${category.percentage}%`, backgroundColor: category.color },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.transactionHeader}>
            <Text style={styles.sectionTitle}>{allocation ? 'Allocated' : 'Recent Transactions'}</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllLink}>See all</Text>
            </TouchableOpacity>
          </View>
          {categories.map((category, index) => (
            <View key={category.name} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <Text style={styles.transactionIcon}>{category.icon}</Text>
                <View>
                  <Text style={styles.transactionName}>{category.name}</Text>
                  <Text style={styles.transactionCategory}>{category.percentage}% allocation</Text>
                </View>
              </View>
              <Text style={[styles.transactionAmount, { color: '#408086' }]}>
                +ZMW {category.amount.toLocaleString()}
              </Text>
            </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  balanceCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: '#408086',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  balanceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  balanceItemIcon: {
    fontSize: 24,
  },
  balanceItemLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  balanceItemAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  budgetCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  budgetLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  budgetPercent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#408086',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  budgetRemaining: {
    fontSize: 12,
    color: '#999',
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 2,
  },
  categoryAmount: {
    fontSize: 12,
    color: '#64748b',
  },
  categoryRight: {
    alignItems: 'flex-end',
    width: 80,
  },
  categoryPercent: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  categoryBar: {
    height: 4,
    backgroundColor: '#e2e8f0',
    borderRadius: 2,
    width: 60,
    overflow: 'hidden',
  },
  categoryBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllLink: {
    fontSize: 12,
    color: '#6366f1',
    fontWeight: '500',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  transactionIcon: {
    fontSize: 24,
  },
  transactionName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 2,
  },
  transactionCategory: {
    fontSize: 12,
    color: '#64748b',
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '600',
  },
});
