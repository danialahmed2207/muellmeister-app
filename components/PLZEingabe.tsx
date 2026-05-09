import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Search, MapPin } from 'lucide-react-native';
import { findeStadtDurchPLZ } from '../data/staedte';

interface Props {
  plz: string;
  stadt: string;
  onPLZAendern: (plz: string, stadt: string) => void;
}

export default function PLZEingabe({ plz, stadt, onPLZAendern }: Props) {
  const [eingabe, setEingabe] = useState(plz);
  const [error, setError] = useState('');

  const handleSuche = () => {
    setError('');
    const gefunden = findeStadtDurchPLZ(eingabe);
    if (gefunden) {
      onPLZAendern(eingabe, gefunden.name);
    } else {
      setError('PLZ nicht gefunden. Versuche: 58675, 44135, 40210, 50667');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <MapPin size={20} color="#10B981" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="PLZ eingeben (z.B. 58675)"
          value={eingabe}
          onChangeText={setEingabe}
          keyboardType="number-pad"
          maxLength={5}
          placeholderTextColor="#9CA3AF"
        />
        <TouchableOpacity style={styles.button} onPress={handleSuche}>
          <Search size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {stadt ? (
        <View style={styles.ergebnis}>
          <Text style={styles.ergebnisText}>
            📍 {stadt} · {eingabe}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    paddingVertical: 8,
  },
  button: {
    backgroundColor: '#10B981',
    borderRadius: 10,
    padding: 10,
    marginLeft: 8,
  },
  error: {
    color: '#EF4444',
    fontSize: 13,
    marginTop: 8,
    marginLeft: 4,
  },
  ergebnis: {
    marginTop: 12,
    backgroundColor: '#ECFDF5',
    borderRadius: 10,
    padding: 12,
  },
  ergebnisText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065F46',
  },
});
