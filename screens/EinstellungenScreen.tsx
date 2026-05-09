import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Bell, Trash2, Info, ExternalLink } from 'lucide-react-native';
import { useEinstellungen } from '../components/EinstellungenContext';
import { MUELLTYP_FARBEN, Muelltyp, MUELLTYP_ICONS } from '../types';

const alleMuelltypen: Muelltyp[] = ['Restmüll', 'Papier', 'Biomüll', 'Gelber Sack', 'Glas'];

export default function EinstellungenScreen() {
  const { einstellungen, setEinstellungen, speichern } = useEinstellungen();

  const toggleBenachrichtigungen = (value: boolean) => {
    const neu = { ...einstellungen, benachrichtigungenAktiv: value };
    setEinstellungen(neu);
    speichern();
  };

  const toggleMuelltyp = (typ: Muelltyp) => {
    const aktuell = einstellungen.ausgewaehlteMuelltypen;
    const neu = aktuell.includes(typ)
      ? aktuell.filter(t => t !== typ)
      : [...aktuell, typ];
    setEinstellungen({ ...einstellungen, ausgewaehlteMuelltypen: neu });
    speichern();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.headerTitle}>Einstellungen</Text>

        {/* Standort Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 Standort</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Aktuelle Stadt</Text>
            <Text style={styles.infoValue}>
              {einstellungen.stadt || 'Nicht ausgewählt'}
            </Text>
            <Text style={styles.infoLabel}>PLZ</Text>
            <Text style={styles.infoValue}>
              {einstellungen.plz || 'Nicht ausgewählt'}
            </Text>
          </View>
        </View>

        {/* Benachrichtigungen Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔔 Benachrichtigungen</Text>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Bell size={20} color="#10B981" />
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>Erinnerungen aktivieren</Text>
                <Text style={styles.settingSubtitle}>
                  Benachrichtigung am Vorabend um 18:00 Uhr
                </Text>
              </View>
            </View>
            <Switch
              value={einstellungen.benachrichtigungenAktiv}
              onValueChange={toggleBenachrichtigungen}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Mülltypen Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>♻️ Mülltypen</Text>
          <Text style={styles.sectionSubtitle}>
            Wähle aus, für welche Mülltypen du Erinnerungen erhalten möchtest:
          </Text>
          {alleMuelltypen.map(typ => {
            const istAktiv = einstellungen.ausgewaehlteMuelltypen.includes(typ);
            const farbe = MUELLTYP_FARBEN[typ];
            const icon = MUELLTYP_ICONS[typ];
            return (
              <TouchableOpacity
                key={typ}
                style={[
                  styles.muelltypRow,
                  istAktiv && { borderColor: farbe, backgroundColor: farbe + '10' },
                ]}
                onPress={() => toggleMuelltyp(typ)}
              >
                <View style={styles.muelltypLeft}>
                  <Text style={styles.muelltypIcon}>{icon}</Text>
                  <View style={[styles.muelltypDot, { backgroundColor: farbe }]} />
                  <Text style={styles.muelltypName}>{typ}</Text>
                </View>
                <View style={[styles.checkCircle, istAktiv && { backgroundColor: farbe, borderColor: farbe }]}>
                  {istAktiv && <Text style={styles.checkMark}>✓</Text>}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Über Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ℹ️ Über</Text>
          <View style={styles.aboutCard}>
            <View style={styles.aboutRow}>
              <Info size={18} color="#6B7280" />
              <Text style={styles.aboutText}>Version 1.0.0</Text>
            </View>
            <View style={styles.aboutRow}>
              <Trash2 size={18} color="#6B7280" />
              <Text style={styles.aboutText}>MüllMeister</Text>
            </View>
            <View style={styles.aboutRow}>
              <ExternalLink size={18} color="#6B7280" />
              <Text style={styles.aboutText}>github.com/danialahmed2207</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with 💚 by Danial Ahmed
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
  },
  infoLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: 4,
    marginTop: 8,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  muelltypRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  muelltypLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  muelltypIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  muelltypDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  muelltypName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  aboutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  aboutText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#4B5563',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 13,
    color: '#9CA3AF',
  },
});
