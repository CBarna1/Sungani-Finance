import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BillsScreen() {
  const bills = [
    {
      id: 1,
      name: 'Electricity Bill',
      provider: 'ZESCO',
      amount: 450,
      dueDate: 'Dec 15, 2024',
      status: 'pending',
      icon: '⚡',
      color: '#10b981',
    },
    {
      id: 2,
      name: 'Internet Bill',
      provider: 'Zamtel',
      amount: 350,
      dueDate: 'Dec 10, 2024',
      status: 'pending',
      icon: '📡',
      color: '#6366f1',
    },
    {
      id: 3,
      name: 'Water Bill',
      provider: 'Water Authority',
      amount: 200,
      dueDate: 'Dec 20, 2024',
      status: 'pending',
      icon: '💧',
      color: '#3b82f6',
    },
    {
      id: 4,
      name: 'Mobile Plan',
      provider: 'Airtel',
      amount: 150,
      dueDate: 'Dec 5, 2024',
      status: 'paid',
      icon: '📱',
      color: '#ef4444',
    },
    {
      id: 5,
      name: 'Internet Bill',
      provider: 'Vodafone',
      amount: 300,
      dueDate: 'Nov 28, 2024',
      status: 'paid',
      icon: '📡',
      color: '#8b5cf6',
    },
  ];

  const upcomingBills = bills.filter((b) => b.status === 'pending');
  const totalUpcoming = upcomingBills.reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bills</Text>
      </View>

      {/* Upcoming Bills Summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Upcoming Payments</Text>
        <Text style={styles.summaryAmount}>ZMW {totalUpcoming.toLocaleString()}</Text>
        <Text style={styles.summaryDetail}>{upcomingBills.length} bills to pay</Text>
      </View>

      {/* Bills List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Pending Bills */}
          {upcomingBills.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Pending</Text>
              {upcomingBills.map((bill) => (
                <TouchableOpacity key={bill.id} style={styles.billCard}>
                  <View style={styles.billLeft}>
                    <Text style={styles.billIcon}>{bill.icon}</Text>
                    <View style={styles.billInfo}>
                      <Text style={styles.billName}>{bill.name}</Text>
                      <Text style={styles.billProvider}>{bill.provider}</Text>
                      <Text style={styles.billDue}>Due: {bill.dueDate}</Text>
                    </View>
                  </View>
                  <View style={styles.billRight}>
                    <Text style={styles.billAmount}>ZMW {bill.amount.toLocaleString()}</Text>
                    <TouchableOpacity style={styles.payBtn}>
                      <Text style={styles.payBtnText}>Pay</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </>
          )}

          {/* Paid Bills */}
          {bills.filter((b) => b.status === 'paid').length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Paid</Text>
              {bills
                .filter((b) => b.status === 'paid')
                .map((bill) => (
                  <View key={bill.id} style={[styles.billCard, styles.paidCard]}>
                    <View style={styles.billLeft}>
                      <Text style={styles.billIcon}>{bill.icon}</Text>
                      <View style={styles.billInfo}>
                        <Text style={[styles.billName, styles.paidText]}>{bill.name}</Text>
                        <Text style={styles.billProvider}>{bill.provider}</Text>
                        <Text style={styles.billDue}>{bill.dueDate}</Text>
                      </View>
                    </View>
                    <View style={styles.billRight}>
                      <Text style={styles.billAmount}>ZMW {bill.amount.toLocaleString()}</Text>
                      <Text style={styles.paidBadge}>✓ Paid</Text>
                    </View>
                  </View>
                ))}
            </>
          )}
        </View>
      </ScrollView>

      {/* Add Bill Button */}
      <TouchableOpacity style={[styles.addButton, { backgroundColor: '#000' }]}>
        <Text style={styles.addButtonText}>+ Add Bill</Text>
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
    backgroundColor: '#408086',
    borderRadius: 12,
    padding: 20,
  },
  summaryLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  summaryAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  summaryDetail: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: 20,
    marginBottom: 12,
  },
  billCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  paidCard: {
    backgroundColor: '#f0fdf4',
  },
  billLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  billIcon: {
    fontSize: 28,
  },
  billInfo: {
    flex: 1,
  },
  billName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  paidText: {
    color: '#64748b',
  },
  billProvider: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
  },
  billDue: {
    fontSize: 11,
    color: '#94a3b8',
  },
  billRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  billAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  payBtn: {
    backgroundColor: '#408086',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  payBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  paidBadge: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '600',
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
