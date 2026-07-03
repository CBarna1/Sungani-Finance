import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppContext } from '../context/AppContext';
import { allocationService } from '../services/allocation/allocationService';

export default function AutomateScreen() {
  const { setAllocation } = useAppContext();
  const [amount, setAmount] = useState('');
  const [breakdown, setBreakdown] = useState(null);
  const [showAccountEntry, setShowAccountEntry] = useState(false);
  const [accounts, setAccounts] = useState({});

  const categories = [
    { name: 'Tithe', percentage: 10, icon: '⛪', color: '#8b5cf6' },
    { name: 'Savings', percentage: 10, icon: '🏦', color: '#3b82f6' },
    { name: 'Rent', percentage: 30, icon: '🏠', color: '#f97316' },
    { name: 'Grocery', percentage: 30, icon: '🛒', color: '#ec4899' },
    { name: 'Emergency Fund', percentage: 20, icon: '🆘', color: '#ef4444' },
  ];

  const calculateBreakdown = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    const result = categories.map((cat) => ({
      ...cat,
      amount: Math.round((numAmount * cat.percentage) / 100),
    }));

    setBreakdown(result);
  };

  const handleApply = () => {
    if (breakdown) {
      // Show account entry form first
      setShowAccountEntry(true);
    }
  };

  const handleSaveAllocation = async () => {
    if (breakdown) {
      try {
        // Add account information to breakdown
        const allocationWithAccounts = breakdown.map((cat) => ({
          ...cat,
          accountNumber: accounts[cat.name]?.number || '',
          accountType: accounts[cat.name]?.type || 'mobile_money',
          accountName: accounts[cat.name]?.name || '',
          provider: accounts[cat.name]?.provider || '',
        }));

        // Save to context
        setAllocation(allocationWithAccounts);

        // Process transfers with backend (mock for now)
        // Using demo userId - replace with actual authenticated userId in production
        const result = await allocationService.processTransfers('demo-user-123', allocationWithAccounts);
        
        console.log('Transfer result:', result);
        
        Alert.alert(
          'Success! 💰',
          `Income of ZMW ${parseFloat(amount).toLocaleString()} has been allocated.\n\nTransfers are being processed to your accounts!`,
          [{ text: 'OK', onPress: () => {
            setBreakdown(null);
            setShowAccountEntry(false);
            setAccounts({});
          }}]
        );
      } catch (error) {
        console.error('Error saving allocation:', error);
        Alert.alert(
          'Info',
          'Allocation saved locally. Backend integration pending.',
          [{ text: 'OK', onPress: () => {
            // Still save locally even if backend fails
            const allocationWithAccounts = breakdown.map((cat) => ({
              ...cat,
              accountNumber: accounts[cat.name]?.number || '',
              accountType: accounts[cat.name]?.type || 'mobile_money',
              accountName: accounts[cat.name]?.name || '',
              provider: accounts[cat.name]?.provider || '',
            }));
            setAllocation(allocationWithAccounts);
            setBreakdown(null);
            setShowAccountEntry(false);
            setAccounts({});
          }}]
        );
      }
    }
  };

  const resetForm = () => {
    setAmount('');
    setBreakdown(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Money Automation</Text>
          <Text style={styles.subtitle}>Smart income allocation</Text>
        </View>

        {/* Input Section */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Enter Income Amount</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.currencySymbol}>ZMW</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#666"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
          <TouchableOpacity
            style={styles.calculateBtn}
            onPress={calculateBreakdown}
            disabled={!amount}
          >
            <Text style={styles.calculateBtnText}>Calculate Breakdown</Text>
          </TouchableOpacity>
        </View>

        {/* Breakdown Section */}
        {breakdown && (
          <View style={styles.breakdownSection}>
            <Text style={styles.sectionTitle}>Your Allocation</Text>

            {/* Visual Breakdown */}
            <View style={styles.allocationVisual}>
              {breakdown.map((item) => (
                <View
                  key={item.name}
                  style={[
                    styles.allocationBar,
                    { flex: item.percentage, backgroundColor: item.color },
                  ]}
                >
                  <Text style={styles.allocationText}>{item.percentage}%</Text>
                </View>
              ))}
            </View>

            {/* Detailed Breakdown */}
            <View style={styles.detailsContainer}>
              {breakdown.map((item) => (
                <View key={item.name} style={styles.breakdownCard}>
                  <View style={styles.breakdownLeft}>
                    <Text style={styles.icon}>{item.icon}</Text>
                    <View>
                      <Text style={styles.categoryName}>{item.name}</Text>
                      <Text style={styles.categoryPercent}>{item.percentage}%</Text>
                    </View>
                  </View>
                  <View style={styles.breakdownRight}>
                    <Text style={styles.categoryAmount}>
                      ZMW {item.amount.toLocaleString()}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Account Entry Section */}
            {showAccountEntry && (
              <View style={styles.accountSection}>
                <Text style={styles.sectionTitle}>Where Should Money Go?</Text>
                <Text style={styles.accountSectionDesc}>
                  Enter account details for automatic transfers
                </Text>

                {breakdown.map((item) => (
                  <View key={item.name} style={styles.accountCard}>
                    <View style={styles.accountHeader}>
                      <Text style={styles.accountIcon}>{item.icon}</Text>
                      <Text style={styles.accountTitle}>{item.name}</Text>
                      <Text style={styles.accountAmount}>ZMW {item.amount.toLocaleString()}</Text>
                    </View>

                    <View style={styles.accountTypeButtons}>
                      <TouchableOpacity
                        style={[
                          styles.typeBtn,
                          (accounts[item.name]?.type || 'mobile_money') === 'mobile_money' &&
                            styles.typeBtnActive,
                        ]}
                        onPress={() =>
                          setAccounts({
                            ...accounts,
                            [item.name]: { ...accounts[item.name], type: 'mobile_money' },
                          })
                        }
                      >
                        <Text style={styles.typeBtnText}>📱 Mobile Money</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[
                          styles.typeBtn,
                          (accounts[item.name]?.type || 'mobile_money') === 'bank_account' &&
                            styles.typeBtnActive,
                        ]}
                        onPress={() =>
                          setAccounts({
                            ...accounts,
                            [item.name]: { ...accounts[item.name], type: 'bank_account' },
                          })
                        }
                      >
                        <Text style={styles.typeBtnText}>🏦 Bank Account</Text>
                      </TouchableOpacity>
                    </View>

                    {(accounts[item.name]?.type || 'mobile_money') === 'mobile_money' && (
                      <>
                        <View style={styles.providerButtons}>
                          {['MTN', 'Airtel', 'Zamtel'].map((provider) => (
                            <TouchableOpacity
                              key={provider}
                              style={[
                                styles.providerBtn,
                                accounts[item.name]?.provider === provider &&
                                  styles.providerBtnActive,
                              ]}
                              onPress={() =>
                                setAccounts({
                                  ...accounts,
                                  [item.name]: { ...accounts[item.name], provider },
                                })
                              }
                            >
                              <Text style={styles.providerBtnText}>{provider}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                        <TextInput
                          style={styles.accountInput}
                          placeholder="Phone Number (e.g., +260123456789)"
                          placeholderTextColor="#666"
                          keyboardType="phone-pad"
                          value={accounts[item.name]?.number || ''}
                          onChangeText={(text) =>
                            setAccounts({
                              ...accounts,
                              [item.name]: { ...accounts[item.name], number: text },
                            })
                          }
                        />
                      </>
                    )}

                    {(accounts[item.name]?.type || 'mobile_money') === 'bank_account' && (
                      <>
                        <TextInput
                          style={styles.accountInput}
                          placeholder="Account Number"
                          placeholderTextColor="#666"
                          value={accounts[item.name]?.number || ''}
                          onChangeText={(text) =>
                            setAccounts({
                              ...accounts,
                              [item.name]: { ...accounts[item.name], number: text },
                            })
                          }
                        />
                        <TextInput
                          style={styles.accountInput}
                          placeholder="Account Holder Name"
                          placeholderTextColor="#666"
                          value={accounts[item.name]?.name || ''}
                          onChangeText={(text) =>
                            setAccounts({
                              ...accounts,
                              [item.name]: { ...accounts[item.name], name: text },
                            })
                          }
                        />
                      </>
                    )}
                  </View>
                ))}

                <TouchableOpacity style={styles.applyBtn} onPress={handleSaveAllocation}>
                  <Text style={styles.applyBtnText}>✓ Confirm & Save</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.backBtn}
                  onPress={() => setShowAccountEntry(false)}
                >
                  <Text style={styles.backBtnText}>← Back</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Apply Button - Only show if not in account entry */}
            {!showAccountEntry && (
              <>
                <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
                  <Text style={styles.applyBtnText}>→ Continue to Account Setup</Text>
                </TouchableOpacity>

                {/* New Calculation Button */}
                <TouchableOpacity
                  style={styles.newCalcBtn}
                  onPress={resetForm}
                >
                  <Text style={styles.newCalcBtnText}>Calculate New Amount</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}

        {/* Info Section */}
        {!breakdown && (
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>How It Works</Text>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>📌</Text>
              <Text style={styles.infoText}>
                Enter the amount of money you received
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>🔄</Text>
              <Text style={styles.infoText}>
                The app automatically breaks it down into smart categories
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoBullet}>✅</Text>
              <Text style={styles.infoText}>
                Apply the allocation and track your spending automatically
              </Text>
            </View>
          </View>
        )}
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  inputSection: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#333',
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    color: '#408086',
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  calculateBtn: {
    backgroundColor: '#408086',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  calculateBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  breakdownSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  allocationVisual: {
    flexDirection: 'row',
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  allocationBar: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  allocationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailsContainer: {
    marginBottom: 20,
  },
  breakdownCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  breakdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  icon: {
    fontSize: 28,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  categoryPercent: {
    fontSize: 12,
    color: '#999',
  },
  breakdownRight: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#408086',
  },
  applyBtn: {
    backgroundColor: '#408086',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  applyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  newCalcBtn: {
    borderWidth: 2,
    borderColor: '#408086',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  newCalcBtnText: {
    color: '#408086',
    fontSize: 14,
    fontWeight: '600',
  },
  infoSection: {
    marginHorizontal: 20,
    marginTop: 30,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  infoBullet: {
    fontSize: 18,
  },
  infoText: {
    fontSize: 13,
    color: '#ccc',
    flex: 1,
  },
  // Account Entry Styles
  accountSection: {
    marginTop: 24,
  },
  accountSectionDesc: {
    fontSize: 13,
    color: '#999',
    marginBottom: 16,
    marginHorizontal: 0,
  },
  accountCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#408086',
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  accountIcon: {
    fontSize: 24,
  },
  accountTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  accountAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#408086',
  },
  accountTypeButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  typeBtnActive: {
    backgroundColor: '#408086',
    borderColor: '#408086',
  },
  typeBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  providerButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  providerBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#2a2a2a',
    borderWidth: 1,
    borderColor: '#333',
    alignItems: 'center',
  },
  providerBtnActive: {
    backgroundColor: '#408086',
    borderColor: '#408086',
  },
  providerBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  accountInput: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: '#fff',
    marginBottom: 8,
    fontSize: 13,
  },
  backBtn: {
    borderWidth: 2,
    borderColor: '#666',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  backBtnText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '600',
  },
});
