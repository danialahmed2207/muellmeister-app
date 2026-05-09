import { AbholTermin, Muelltyp } from '../types';

// Hilfsfunktion um ein Datum zu generieren
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Generiere Termine für die nächsten 8 Wochen ab einem Startdatum
function generiereWochenTermine(
  startDatum: Date,
  muelltyp: Muelltyp,
  stadt: string,
  plz: string,
  intervallTage: number,
  anzahl: number
): AbholTermin[] {
  const termine: AbholTermin[] = [];
  for (let i = 0; i < anzahl; i++) {
    const datum = addDays(startDatum, i * intervallTage);
    termine.push({
      id: `${stadt}-${muelltyp}-${formatDate(datum)}`,
      datum: formatDate(datum),
      muelltyp,
      stadt,
      plz,
    });
  }
  return termine;
}

const heute = new Date();
const montagDieseWoche = new Date(heute);
montagDieseWoche.setDate(heute.getDate() - heute.getDay() + 1);

// Hemer Termine
const hemerRestmuell = generiereWochenTermine(montagDieseWoche, 'Restmüll', 'Hemer', '58675', 14, 6);
const hemerPapier = generiereWochenTermine(addDays(montagDieseWoche, 4), 'Papier', 'Hemer', '58675', 14, 6);
const hemerBio = generiereWochenTermine(addDays(montagDieseWoche, 2), 'Biomüll', 'Hemer', '58675', 7, 12);
const hemerGelb = generiereWochenTermine(addDays(montagDieseWoche, 3), 'Gelber Sack', 'Hemer', '58675', 14, 6);
const hemerGlas = generiereWochenTermine(addDays(montagDieseWoche, 6), 'Glas', 'Hemer', '58675', 28, 3);

// Dortmund Termine
const dortmundRestmuell = generiereWochenTermine(addDays(montagDieseWoche, 1), 'Restmüll', 'Dortmund', '44135', 14, 6);
const dortmundPapier = generiereWochenTermine(addDays(montagDieseWoche, 5), 'Papier', 'Dortmund', '44135', 14, 6);
const dortmundBio = generiereWochenTermine(addDays(montagDieseWoche, 2), 'Biomüll', 'Dortmund', '44135', 7, 12);

// Düsseldorf Termine
const dusRestmuell = generiereWochenTermine(addDays(montagDieseWoche, 1), 'Restmüll', 'Düsseldorf', '40210', 7, 12);
const dusBio = generiereWochenTermine(addDays(montagDieseWoche, 4), 'Biomüll', 'Düsseldorf', '40210', 7, 12);

// Alle Termine zusammenführen
export const alleTermine: AbholTermin[] = [
  ...hemerRestmuell,
  ...hemerPapier,
  ...hemerBio,
  ...hemerGelb,
  ...hemerGlas,
  ...dortmundRestmuell,
  ...dortmundPapier,
  ...dortmundBio,
  ...dusRestmuell,
  ...dusBio,
];

// Sortiere nach Datum
alleTermine.sort((a, b) => new Date(a.datum).getTime() - new Date(b.datum).getTime());

export function getTermineFuerStadt(stadtName: string): AbholTermin[] {
  return alleTermine.filter(t => t.stadt === stadtName);
}

export function getTermineFuerPLZ(plz: string): AbholTermin[] {
  return alleTermine.filter(t => t.plz === plz);
}

export function getNaechsteTermine(termine: AbholTermin[], anzahl: number = 10): AbholTermin[] {
  const heuteStr = formatDate(new Date());
  return termine
    .filter(t => t.datum >= heuteStr)
    .slice(0, anzahl);
}

export function getTagesCountdown(datumStr: string): string {
  const heute = new Date();
  heute.setHours(0, 0, 0, 0);
  const termin = new Date(datumStr);
  termin.setHours(0, 0, 0, 0);
  
  const diffMs = termin.getTime() - heute.getTime();
  const diffTage = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffTage === 0) return 'HEUTE';
  if (diffTage === 1) return 'MORGEN';
  if (diffTage < 0) return 'vergangen';
  return `in ${diffTage} Tagen`;
}
