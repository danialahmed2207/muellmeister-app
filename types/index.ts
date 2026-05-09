export type Muelltyp = 'Restmüll' | 'Papier' | 'Biomüll' | 'Gelber Sack' | 'Glas';

export interface AbholTermin {
  id: string;
  datum: string; // ISO Date: YYYY-MM-DD
  muelltyp: Muelltyp;
  stadt: string;
  plz: string;
}

export interface Stadt {
  id: string;
  name: string;
  plz: string[];
  bundesland: string;
}

export interface BenutzerEinstellung {
  plz: string;
  stadt: string;
  benachrichtigungenAktiv: boolean;
  benachrichtigungUhrzeit: string;
  ausgewaehlteMuelltypen: Muelltyp[];
}

export const MUELLTYP_FARBEN: Record<Muelltyp, string> = {
  'Restmüll': '#1F2937', // Schwarz/Dunkelgrau
  'Papier': '#3B82F6',   // Blau
  'Biomüll': '#10B981',  // Grün
  'Gelber Sack': '#F59E0B', // Orange
  'Glas': '#8B5CF6',     // Lila
};

export const MUELLTYP_ICONS: Record<Muelltyp, string> = {
  'Restmüll': '🗑️',
  'Papier': '📰',
  'Biomüll': '🌱',
  'Gelber Sack': '🛍️',
  'Glas': '🍾',
};
