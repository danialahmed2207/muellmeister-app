import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import TerminCard from '../components/TerminCard';
import PLZEingabe from '../components/PLZEingabe';
import { useEinstellungen } from '../components/EinstellungenContext';
import { getTermineFuerStadt, getNaechsteTermine } from '../data/termine';
import { Bell } from 'lucide-react-native';

export default function TermineScreen() {
  const { einstellungen, setEinstellungen } = useEinstellungen();

  const handlePLZAendern = (plz: string, stadt: string) => {
    setEinstellungen({ ...einstellungen, plz, stadt });
  };

  const termine = einstellungen.stadt
    ? getNaechsteTermine(getTermineFuerStadt(einstellungen.stadt), 10)
    : [];

  const heute = new Date().toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.gruss}>Willkommen zurück 👋</Text>
          <Text style={styles.datum}>{heute}</Text>
        </View>
        <View style={styles.bellBadge}>
          <Bell size={20} color="#10B981" />
        </View>
      </View>

      {/* PLZ Eingabe */}
      <PLZEingabe
        plz={einstellungen.plz}
        stadt={einstellungen.stadt}
        onPLZAendern={handlePLZAendern}
      />

      {/* Termin Liste */}
      {einstellungen.stadt ? (
        <>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nächste Abholungen</Text>
            <Text style={styles.sectionSubtitle}>{einstellungen.stadt}</Text>
          </View>
          <FlatList
            data={termine}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <TerminCard termin={item} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🏠</Text>
          <Text style={styles.emptyTitle}>Gib deine PLZ ein</Text>
          <Text style={styles.emptyText}>
            Wir zeigen dir dann alle anstehenden Müllabholtermine für deine Region.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  gruss: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  datum: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  bellBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
  },
});
