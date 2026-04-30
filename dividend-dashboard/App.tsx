import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, SafeAreaView, Keyboard, Touchable } from 'react-native';
import { fetchTickerData, DividendData } from './src/api/client';
import { DividendChart } from './src/components/DividendChart';


export default function App() {
  const [searchInput, setSearchInput] = useState('');
  const [tickerData, setTickerData] = useState<DividendData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;

    Keyboard.dismiss();
    setIsLoading(true);
    setError(null);
    setTickerData(null);

    try {
      // Call the API service
      const data = await fetchTickerData(searchInput);
      setTickerData(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.header}>Dividend Tracker</Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder='Enter Ticker (e.g. SCHD)'
            value={searchInput}
            onChangeText={setSearchInput}
            autoCapitalize='characters'
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.button} onPress={handleSearch}>
            <Text style={styles.buttonText}>Search</Text>
          </TouchableOpacity>
        </View>

        { /*Loading State */ }
        {isLoading && <ActivityIndicator size='large' color='#0000ff' style={styles.loader} />}

        { /*Error State */ }
        {error && <Text style={styles.errorText}>{error}</Text>}

        {/* Success Data State */ }
        {tickerData && (
          <>
            <View style={styles.card}>
              <Text style={styles.symbol}>{tickerData.symbol}</Text>
              <View style={styles.dataRow}>
                <Text style={styles.label}>Current Price:</Text>
                <Text style={styles.value}>${tickerData.price.toFixed(2)}</Text>
              </View>
              <View style={styles.dataRow}>
                <Text style={styles.label}>Annual Yield:</Text>
                <Text style={styles.value}>{tickerData.yield.toFixed(2)}%</Text>
              </View>
              <Text style={styles.timeStamp}>Last Updated: {new Date(tickerData.lastUpdated).toLocaleTimeString()}</Text>
            </View>

            {/* Render the graph */}
            <DividendChart
              initialInvestment={10000}
              annualYield={tickerData.yield}
              monthlyContribution={500}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    marginTop: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
    height: 50,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loader: {
    marginTop: 40,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  symbol: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#111',
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 18,
    color: '#666',
  },
  value: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  timeStamp: {
    fontSize: 12,
    color: '#999',
    marginTop: 15,
    textAlign: 'right',
  }
});
