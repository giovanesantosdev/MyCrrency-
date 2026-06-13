import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function Details() {
  const navigation = useNavigation();
  const route = useRoute();
  
  // Received from Home
  const coin = route.params?.coin || {};
  
  const isPositive = parseFloat(coin.pctChange) >= 0;
  const pctColor = isPositive ? '#22c55e' : '#ef4444';

  const formatCurrency = (value) => {
    if (!value) return 'R$ 0,00';
    let val = parseFloat(value);
    
    // Simplistic formatting for React Native
    return 'R$ ' + val.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 5
    });
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp * 1000);
    return date.toLocaleString('pt-BR');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#3b82f6" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{coin.code}/BRL</Text>
          <Text style={styles.headerSubTitle}>({coin.fullName}/Real Brasileiro)</Text>
        </View>
        <View style={{ width: 28 }} /> {/* Placeholder for balance */}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main Price Card */}
        <View style={styles.mainCard}>
          <Text style={styles.mainPriceTitle}>{coin.code}1={formatCurrency(coin.bid)}</Text>
          
          <View style={styles.timeDropdown}>
            <Text style={styles.timeDropdownText}>24h</Text>
            <Ionicons name="chevron-down" size={14} color="#fff" />
          </View>

          {/* Fake Chart Area */}
          <View style={styles.chartContainer}>
            <Ionicons 
              name={isPositive ? 'trending-up' : 'trending-down'} 
              size={120} 
              color={pctColor} 
              style={{ opacity: 0.8 }} 
            />
          </View>

          <View style={styles.variationBox}>
            <Text style={styles.variationTitle}>Variação</Text>
            <View style={styles.variationValues}>
              <Text style={[styles.variationText, { color: pctColor, marginRight: 8 }]}>
                {isPositive ? '+' : ''}{coin.pctChange}%
              </Text>
              <Text style={[styles.variationText, { color: pctColor }]}>
                {isPositive ? '+' : ''}{formatCurrency(coin.varBid)}
              </Text>
            </View>
          </View>
        </View>

        {/* Detailed Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Alta (high):</Text>
            <Text style={styles.statValue}>{formatCurrency(coin.high)}</Text>
          </View>
          <View style={styles.divider} />
          
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Baixa (low):</Text>
            <Text style={styles.statValue}>{formatCurrency(coin.low)}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Variação (varBid):</Text>
            <Text style={[styles.statValue, { color: pctColor }]}>
              {isPositive ? '+' : ''}{formatCurrency(coin.varBid)}
            </Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Variação % (pctChange):</Text>
            <Text style={[styles.statValue, { color: pctColor }]}>
              {isPositive ? '+' : ''}{coin.pctChange}%
            </Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Compra (bid):</Text>
            <Text style={styles.statValue}>{formatCurrency(coin.bid)}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Venda (ask):</Text>
            <Text style={styles.statValue}>{formatCurrency(coin.ask)}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.statRow}>
            <View>
              <Text style={styles.statLabel}>Última Atualização:</Text>
              <Text style={styles.statValue}>{formatDate(coin.timestamp)}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.statLabel}>Timestamp:</Text>
              <Text style={styles.statValue}>{coin.timestamp}</Text>
            </View>
          </View>
        </View>
        
        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1426',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    padding: 4,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubTitle: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 2,
  },
  mainCard: {
    backgroundColor: '#1C2538',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  mainPriceTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  timeDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A344A',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 24,
  },
  timeDropdownText: {
    color: '#fff',
    marginRight: 4,
    fontWeight: 'bold',
  },
  chartContainer: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  variationBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2A344A',
    padding: 16,
    borderRadius: 12,
  },
  variationTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  variationValues: {
    flexDirection: 'row',
  },
  variationText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsCard: {
    backgroundColor: '#1C2538',
    borderRadius: 16,
    padding: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  statLabel: {
    color: '#9ca3af',
    fontSize: 14,
  },
  statValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#2A344A',
  }
});
