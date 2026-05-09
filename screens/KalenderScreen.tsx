import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useEinstellungen } from '../components/EinstellungenContext';
import { getTermineFuerStadt } from '../data/termine';
import { MUELLTYP_FARBEN, Muelltyp } from '../types';

interface KalenderTag {
  datum: number;
  muelltypen: Muelltyp[];
  istHeute: boolean;
  istAktuellerMonat: boolean;
}

export default function KalenderScreen() {
  const { einstellungen } = useEinstellungen();
  const [aktuellesDatum, setAktuellesDatum] = useState(new Date());

  const termine = einstellungen.stadt
    ? getTermineFuerStadt(einstellungen.stadt)
    : [];

  const jahr = aktuellesDatum.getFullYear();
  const monat = aktuellesDatum.getMonth();

  const monatsNamen = [
    'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
  ];

  const wochentage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  // Kalender-Logik
  const ersterTag = new Date(jahr, monat, 1);
  const letzterTag = new Date(jahr, monat + 1, 0);
  const tageImMonat = letzterTag.getDate();
  const startWochentag = (ersterTag.getDay() + 6) % 7; // Mo=0, So=6

  const tage: KalenderTag[] = [];

  // Leere Tage am Anfang
  for (let i = 0; i < startWochentag; i++) {
    tage.push({ datum: 0, muelltypen: [], istHeute: false, istAktuellerMonat: false });
  }

  // Tage des Monats
  const heute = new Date();
  for (let d = 1; d <= tageImMonat; d++) {
    const datumStr = `${jahr}-${String(monat + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const tagesTermine = termine.filter(t => t.datum === datumStr);
    const muelltypen = tagesTermine.map(t => t.muelltyp);

    tage.push({
      datum: d,
      muelltypen,
      istHeute: d === heute.getDate() && monat === heute.getMonth() && jahr === heute.getFullYear(),
      istAktuellerMonat: true,
    });
  }

  const vorherigerMonat = () => {
    setAktuellesDatum(new Date(jahr, monat - 1, 1));
  };

  const naechsterMonat = () => {
    setAktuellesDatum(new Date(jahr, monat + 1, 1));
  };

  const ausgewaehlteTermine = (datum: number) => {
    const datumStr = `${jahr}-${String(monat + 1).padStart(2, '0')}-${String(datum).padStart(2, '0')}`;
    return termine.filter(t => t.datum === datumStr);
  };

  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      {/* Monats-Navigation */}
      <View style={styles.monatsHeader}>
        <TouchableOpacity onPress={vorherigerMonat} style={styles.navButton}>
          <ChevronLeft size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.monatsTitel}>
          {monatsNamen[monat]} {jahr}
        </Text>
        <TouchableOpacity onPress={naechsterMonat} style={styles.navButton}>
          <ChevronRight size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      {!einstellungen.stadt ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📅</Text>
          <Text style={styles.emptyTitle}>Wähle zuerst deine PLZ</Text>
          <Text style={styles.emptyText}>
            Gehe zu "Meine Termine" und gib deine Postleitzahl ein, um den Kalender zu sehen.
          </Text>
        </View>
      ) : (
        <>
          {/* Wochentage */}
          <View style={styles.wochentageRow}>
            {wochentage.map(tag => (
              <Text key={tag} style={styles.wochentag}>{tag}</Text>
            ))}
          </View>

          {/* Kalender Grid */}
          <View style={styles.kalenderGrid}>
            {tage.map((tag, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.tagZelle,
                  tag.istHeute && styles.heuteZelle,
                  selectedDate === tag.datum && tag.istAktuellerMonat && styles.ausgewaehltZelle,
                ]}
                onPress={() => tag.istAktuellerMonat && setSelectedDate(tag.datum)}
                disabled={!tag.istAktuellerMonat}
              >
                {tag.istAktuellerMonat && (
                  <>
                    <Text style={[
                      styles.tagText,
                      tag.istHeute && styles.heuteText,
                    ]}>
                      {tag.datum}
                    </Text>
                    <View style={styles.dotsRow}>
                      {tag.muelltypen.slice(0, 3).map((typ, i) => (
                        <View
                          key={i}
                          style={[styles.dot, { backgroundColor: MUELLTYP_FARBEN[typ] }]}
                        />
                      ))}
                    </View>
                  </>
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Legende */}
          <View style={styles.legende}>
            <Text style={styles.legendeTitel}>Legende</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {Object.entries(MUELLTYP_FARBEN).map(([typ, farbe]) => (
                <View key={typ} style={styles.legendeItem}>
                  <View style={[styles.legendeDot, { backgroundColor: farbe }]} />
                  <Text style={styles.legendeText}>{typ}</Text>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Ausgewählte Termine */}
          {selectedDate && (
            <View style={styles.terminDetail}>
              <Text style={styles.terminDetailTitel}>
                {selectedDate}. {monatsNamen[monat]}
              </Text>
              {ausgewaehlteTermine(selectedDate).length > 0 ? (
                ausgewaehlteTermine(selectedDate).map(termin => (
                  <View key={termin.id} style={styles.terminDetailItem}>
                    <View style={[styles.terminDetailDot, { backgroundColor: MUELLTYP_FARBEN[termin.muelltyp] }]} />
                    <Text style={styles.terminDetailText}>{termin.muelltyp}</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.terminDetailLeer}>Keine Abholung an diesem Tag</Text>
              )}
            </View>
          )}
        </>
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
  monatsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  navButton: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  monatsTitel: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  wochentageRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  wochentag: {
    width: 40,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  kalenderGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  tagZelle: {
    width: 40,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 2,
    borderRadius: 10,
  },
  heuteZelle: {
    backgroundColor: '#ECFDF5',
    borderWidth: 2,
    borderColor: '#10B981',
  },
  ausgewaehltZelle: {
    backgroundColor: '#D1FAE5',
  },
  tagText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  heuteText: {
    fontWeight: '800',
    color: '#10B981',
  },
  dotsRow: {
    flexDirection: 'row',
    marginTop: 2,
    gap: 2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  legende: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  legendeTitel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  legendeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  legendeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  legendeText: {
    fontSize: 12,
    color: '#4B5563',
  },
  terminDetail: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  terminDetailTitel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  terminDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  terminDetailDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  terminDetailText: {
    fontSize: 14,
    color: '#374151',
  },
  terminDetailLeer: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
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
