import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const CRYPTO_COINS = 'BTC-BRL,ETH-BRL,SOL-BRL,XRP-BRL,BNB-BRL,LTC-BRL';
const FIAT_COINS = 'USD-BRL,EUR-BRL,GBP-BRL,JPY-BRL,CAD-BRL,AUD-BRL';

const COIN_DETAILS = {
  BTC: { icon: 'bitcoin', family: 'FontAwesome5', color: '#f7931a', name: 'Bitcoin' },
  ETH: { icon: 'ethereum', family: 'FontAwesome5', color: '#627eea', name: 'Ethereum' },
  SOL: { icon: 'coins', family: 'FontAwesome5', color: '#14F195', name: 'Solana' },
  XRP: { icon: 'times', family: 'FontAwesome5', color: '#23292F', name: 'XRP' },
  BNB: { icon: 'coins', family: 'FontAwesome5', color: '#F3BA2F', name: 'Binance Coin' },
  LTC: { icon: 'litecoin-sign', family: 'FontAwesome5', color: '#345D9D', name: 'Litecoin' },
  USD: { icon: 'logo-usd', family: 'Ionicons', color: '#85bb65', name: 'Dólar Americano' },
  EUR: { icon: 'logo-euro', family: 'Ionicons', color: '#039BE5', name: 'Euro' },
  GBP: { icon: 'logo-yen', family: 'Ionicons', color: '#D32F2F', name: 'Libra Esterlina' }, // Fallback icon
  JPY: { icon: 'logo-yen', family: 'Ionicons', color: '#D32F2F', name: 'Iene Japonês' },
  CAD: { icon: 'logo-usd', family: 'Ionicons', color: '#E53935', name: 'Dólar Canadense' },
  AUD: { icon: 'logo-usd', family: 'Ionicons', color: '#0047AB', name: 'Dólar Australiano' },
};

export default function Home() {
  const navigation = useNavigation();
  const [cryptos, setCryptos] = useState([]);
  const [fiats, setFiats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://economia.awesomeapi.com.br/last/${CRYPTO_COINS},${FIAT_COINS}`);
      const data = await response.json();
      
      const cryptoList = [];
      const fiatList = [];

      Object.keys(data).forEach(key => {
        const item = data[key];
        // Clean up formatting
        const formattedItem = {
          ...item,
          displayName: item.code,
          fullName: COIN_DETAILS[item.code]?.name || item.name.split('/')[0],
          iconInfo: COIN_DETAILS[item.code] || { icon: 'cash', family: 'Ionicons', color: '#ccc' },
        };

        if (CRYPTO_COINS.includes(item.code)) {
          cryptoList.push(formattedItem);
        } else {
          fiatList.push(formattedItem);
        }
      });

      setCryptos(cryptoList);
      setFiats(fiatList);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderIcon = (iconInfo) => {
    if (iconInfo.family === 'FontAwesome5') {
      return <FontAwesome5 name={iconInfo.icon} size={24} color={iconInfo.color} />;
    }
    return <Ionicons name={iconInfo.icon} size={24} color={iconInfo.color} />;
  };

  const renderCard = ({ item }) => {
    const isPositive = parseFloat(item.pctChange) >= 0;
    const pctColor = isPositive ? '#22c55e' : '#ef4444';
    const trendIcon = isPositive ? 'trending-up' : 'trending-down';

    // Format price
    let formattedPrice = parseFloat(item.bid).toLocaleString('pt-BR', {
      minimumFractionDigits: item.code === 'BTC' ? 3 : 2,
      maximumFractionDigits: item.code === 'JPY' ? 5 : 2,
    });

    return (
      <TouchableOpacity 
        style={styles.card}
        onPress={() => navigation.navigate('Details', { coin: item })}
      >
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            {renderIcon(item.iconInfo)}
          </View>
          <Text style={styles.coinCode}>{item.code}</Text>
        </View>
        <Text style={styles.coinName} numberOfLines={1}>{item.fullName}</Text>
        <Text style={styles.coinPrice}>R$ {formattedPrice}</Text>
        
        <View style={styles.cardFooter}>
          <Text style={[styles.pctChange, { color: pctColor }]}>
            {isPositive ? '+' : ''}{item.pctChange}%
          </Text>
          <Ionicons name={trendIcon} size={24} color={pctColor} style={styles.trendGraph} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MyCurrency</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#6b7280" />
        <Text style={styles.searchText}>Buscar Moeda (ex: EURBRL)</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 50 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Principais Cotacoes</Text>
          </View>

          <View style={styles.rowHeader}>
            <Text style={styles.subTitle}>Crypto</Text>
            <Text style={styles.timeFrame}>24h</Text>
          </View>

          <FlatList
            data={cryptos}
            renderItem={renderCard}
            keyExtractor={item => item.code}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.row}
          />

          <View style={[styles.rowHeader, { marginTop: 24 }]}>
            <Text style={styles.subTitle}>Fiat</Text>
            <Text style={styles.timeFrame}>24h</Text>
          </View>

          <FlatList
            data={fiats}
            renderItem={renderCard}
            keyExtractor={item => item.code}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.row}
          />
          <View style={{ height: 20 }} />
        </ScrollView>
      )}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2538',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 24,
  },
  searchText: {
    color: '#6b7280',
    marginLeft: 8,
    fontSize: 14,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  timeFrame: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#1C2538',
    borderRadius: 12,
    padding: 16,
    width: '48%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  iconContainer: {
    width: 28,
    alignItems: 'center',
  },
  coinCode: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  coinName: {
    color: '#9ca3af',
    fontSize: 12,
    marginBottom: 8,
  },
  coinPrice: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pctChange: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  trendGraph: {
    opacity: 0.8,
  }
});
