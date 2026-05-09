import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AbholTermin, MUELLTYP_FARBEN, MUELLTYP_ICONS } from '../types';
import { getTagesCountdown } from '../data/termine';

interface Props {
  termin: AbholTermin;
}

export default function TerminCard({ termin }: Props) {
  const countdown = getTagesCountdown(termin.datum);
  const isToday = countdown === 'HEUTE';
  const isTomorrow = countdown === 'MORGEN';
  const farbe = MUELLTYP_FARBEN[termin.muelltyp];
  const icon = MUELLTYP_ICONS[termin.muelltyp];

  // Datum formatieren
  const datumObj = new Date(termin.datum);
  const wochentage = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const wochentag = wochentage[datumObj.getDay()];
  const tag = datumObj.getDate();
  const monate = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const monat = monate[datumObj.getMonth()];

  return (
    <View style={styles.card}>
      {/* Datum-Badge links */}
      <View style={[styles.datumBadge, { borderColor: farbe }]}>
        <Text style={[styles.wochentag, { color: farbe }]}>{wochentag}</Text>
        <Text style={[styles.tag, { color: farbe }]}>{tag}</Text>
        <Text style={[styles.monat, { color: farbe }]}>{monat}</Text>
      </View>

      {/* Inhalt Mitte */}
      <View style={styles.inhalt}>
        <View style={styles.titelRow}>
          <Text style={styles.icon}>{icon}</Text>
          <Text style={styles.muelltyp}>{termin.muelltyp}</Text>
        </View>
        <Text style={styles.stadt}>📍 {termin.stadt} · {termin.plz}</Text>
      </View>

      {/* Countdown rechts */}
      <View style={[
        styles.countdownBadge,
        isToday && styles.countdownHeute,
        isTomorrow && styles.countdownMorgen,
      ]]}>
        <Text style={[
          styles.countdownText,
          isToday && styles.countdownTextHeute,
          isTomorrow && styles.countdownTextMorgen,
        ]}>
          {countdown}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  datumBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: '#F9FAFB',
  },
  wochentag: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  tag: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 24,
  },
  monat: {
    fontSize: 10,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  inhalt: {
    flex: 1,
    marginLeft: 16,
  },
  titelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  icon: {
    fontSize: 18,
    marginRight: 6,
  },
  muelltyp: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  stadt: {
    fontSize: 13,
    color: '#6B7280',
  },
  countdownBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  countdownHeute: {
    backgroundColor: '#FECACA',
  },
  countdownMorgen: {
    backgroundColor: '#FDE68A',
  },
  countdownText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#4B5563',
  },
  countdownTextHeute: {
    color: '#DC2626',
  },
  countdownTextMorgen: {
    color: '#D97706',
  },
});
