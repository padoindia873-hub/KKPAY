// app/(tabs)/index.tsx
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import KKButton from '@/components/common/KKButton';

const mockBalance = '₹ 48,750.00';

const recentTransactions = [
  { id: '1', name: 'Rahul Kumar', amount: '-₹ 1,200', time: '10 min ago', type: 'sent', icon: 'arrow-up' },
  { id: '2', name: 'Salary Credit', amount: '+₹ 35,000', time: 'Yesterday', type: 'received', icon: 'arrow-down' },
  { id: '3', name: 'Zomato Order', amount: '-₹ 450', time: '2 days ago', type: 'sent', icon: 'arrow-up' },
  { id: '4', name: 'Friend Request', amount: '+₹ 500', time: '3 days ago', type: 'received', icon: 'arrow-down' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Balance Card - Premium Gradient */}
      <LinearGradient
        colors={['#0066FF', '#0040D0', '#0030A0']}
        style={styles.balanceCard}
      >
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balanceAmount}>{mockBalance}</Text>

        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="add-circle-outline" size={32} color="#fff" />
            <Text style={styles.actionText}>Add Money</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="qr-code-outline" size={32} color="#fff" />
            <Text style={styles.actionText}>Scan & Pay</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Quick Actions Row */}
      <View style={styles.quickActions}>
        <KKButton
          title="Send Money"
          onPress={() => router.push('/payment/send-money')}
          style={styles.quickBtn}
        />
        <KKButton
          title="Request Money"
          variant="outline"
          onPress={() => router.push('/payment/request-money')}
          style={styles.quickBtn}
        />
      </View>

      {/* Recent Transactions Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {recentTransactions.map((tx) => (
          <View key={tx.id} style={styles.txItem}>
            <View style={styles.txLeft}>
              <View style={[
                styles.txIconContainer,
                tx.type === 'sent' ? styles.sentBg : styles.receivedBg
              ]}>
                <Ionicons name={tx.icon} size={20} color={tx.type === 'sent' ? '#FF3B30' : '#34C759'} />
              </View>
              <View style={styles.txInfo}>
                <Text style={styles.txName}>{tx.name}</Text>
                <Text style={styles.txTime}>{tx.time}</Text>
              </View>
            </View>
            <Text style={[
              styles.txAmount,
              tx.type === 'sent' ? styles.sentAmount : styles.receivedAmount
            ]}>
              {tx.amount}
            </Text>
          </View>
        ))}
      </View>

      {/* Quick Links / Banners (optional) */}
      <TouchableOpacity style={styles.banner}>
        <Text style={styles.bannerText}>Link Bank Account for Faster Transfers</Text>
        <Ionicons name="chevron-forward" size={24} color="#0066FF" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  balanceCard: {
    margin: 20,
    padding: 28,
    borderRadius: 24,
    elevation: 10,
    shadowColor: '#0066FF',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.9,
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 44,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
  },
  actionBtn: {
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 8,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  quickBtn: {
    flex: 1,
    marginHorizontal: 8,
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  seeAll: {
    fontSize: 15,
    color: '#0066FF',
    fontWeight: '600',
  },
  txItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  txIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sentBg: { backgroundColor: '#FFEBEE' },
  receivedBg: { backgroundColor: '#E8F5E9' },
  txInfo: {
    marginLeft: 16,
  },
  txName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  txTime: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  txAmount: {
    fontSize: 17,
    fontWeight: '700',
  },
  sentAmount: { color: '#FF3B30' },
  receivedAmount: { color: '#34C759' },
  banner: {
    margin: 20,
    padding: 18,
    backgroundColor: '#E8F0FF',
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerText: {
    fontSize: 15,
    color: '#0066FF',
    fontWeight: '600',
    flex: 1,
  },
});