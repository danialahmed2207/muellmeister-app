import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BenutzerEinstellung, Muelltyp } from '../types';

const defaultEinstellungen: BenutzerEinstellung = {
  plz: '',
  stadt: '',
  benachrichtigungenAktiv: false,
  benachrichtigungUhrzeit: '18:00',
  ausgewaehlteMuelltypen: ['Restmüll', 'Papier', 'Biomüll', 'Gelber Sack', 'Glas'],
};

interface EinstellungenContextType {
  einstellungen: BenutzerEinstellung;
  setEinstellungen: (e: BenutzerEinstellung) => void;
  speichern: () => Promise<void>;
  laden: () => Promise<void>;
}

const EinstellungenContext = createContext<EinstellungenContextType>({
  einstellungen: defaultEinstellungen,
  setEinstellungen: () => {},
  speichern: async () => {},
  laden: async () => {},
});

export const EinstellungenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [einstellungen, setEinstellungen] = useState<BenutzerEinstellung>(defaultEinstellungen);

  const speichern = async () => {
    try {
      await AsyncStorage.setItem('muellmeister_einstellungen', JSON.stringify(einstellungen));
    } catch (e) {
      console.error('Fehler beim Speichern:', e);
    }
  };

  const laden = async () => {
    try {
      const gespeichert = await AsyncStorage.getItem('muellmeister_einstellungen');
      if (gespeichert) {
        setEinstellungen(JSON.parse(gespeichert));
      }
    } catch (e) {
      console.error('Fehler beim Laden:', e);
    }
  };

  useEffect(() => {
    laden();
  }, []);

  return (
    <EinstellungenContext.Provider value={{ einstellungen, setEinstellungen, speichern, laden }}>
      {children}
    </EinstellungenContext.Provider>
  );
};

export const useEinstellungen = () => useContext(EinstellungenContext);
