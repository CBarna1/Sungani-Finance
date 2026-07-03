import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BudgetsScreen() {
  const budgets = [
    {
      id: 1,
      name: 'Food & Dining',
      limit: 3000,
      spent: 2500,
      icon: '🍔',
      color: '#ef4444',
    },
    {
      id: 2,
      name: 'Transport',
      limit: 2000,
      spent: 1500,
      icon: '🚗',
      color: '#f97316',
    },
    {
      id: 3,
      name: 'Entertainment',
      limit: 1500,
      spent: 900,
      icon: '🎬',
      color: '#8b5cf6',
    },
    {
      id: 4,
      name: 'Utilities',
      limit: 2000,
      spent: 1800,
      icon: '⚡',
      color: '#10b981',
    },
    {
      id: 5,
      name: 'Shopping',
      limit: 1500,
      spent: 1400,
      icon: '🛍️',
      color: '#ec4899',
    },
  ];

  const getPercentage = (spent: number, limit: number) => Math.round((spent / limit) * 100);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Budgets</Text>
      </View>

      {/* Total Budget Summary */}
      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>Total Budget</Text>
          <Text style={styles.summaryAmount}>ZMW 10,000</Text>
        </View>
        <View style={styles.summaryRight}>
          <Text style={styles.summaryLabel}>Spent</Text>
          <Text style={styles.summaryAmount}>ZMW 8,100</Text>
        </View>
      </View>

      {/* Budgets List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {budgets.map((budget) => {
            const percentage = getPercentage(budget.spent, budget.limit);
            return (
              <TouchableOpacity key={budget.id} style={styles.budgetCard}>
                <View style={styles.budgetHeader}>
                  <View style={styles.budgetLeft}>
                    <Text style={styles.budgetIcon}>{budget.icon}</Text>
                    <View>
                      <Text style={styles.budgetName}>{budget.name}</Text>
                      <Text style={styles.budgetInfo}>
                        ZMW {budget.spent.toLocaleString()} of ZMW {budget.limit.toLocaleString()}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[
                      styles.budgetPercent,
                      { color: percentage > 80 ? '#ef4444' : '#408086' },
                    ]}
                  >
                    {percentage}%
                  </Text>
                </View>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${Math.min(percentage, 100)}%`,
                        backgroundColor:
                          percentage > 100 ? '#ef4444' : percentage > 80 ? '#f59e0b' : '#10b981',
                      },
                    ]}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Add Budget Button */}
      <TouchableOpacity style={[styles.addButton, { backgroundColor: '#000' }]}>
        <Text style={styles.addButtonText}>+ Add Budget</Text>
      </TouchableOpacity>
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
  summaryCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#408086',
    borderRadius: 12,
    padding: 20,
  },
  summaryLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  summaryRight: {
    alignItems: 'flex-end',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  budgetCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  budgetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  budgetIcon: {
    fontSize: 28,
  },
  budgetName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  budgetInfo: {
    fontSize: 12,
    color: '#64748b',
  },
  budgetPercent: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#408086',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
