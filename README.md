# 🗑️ MüllMeister

<div align="center">

[![React Native](https://img.shields.io/badge/React%20Native-61DAFB?style=flat&logo=react&logoColor=black)]()
[![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)]()
[![iOS](https://img.shields.io/badge/iOS-000000?style=flat&logo=apple&logoColor=white)]()
[![Android](https://img.shields.io/badge/Android-3DDC84?style=flat&logo=android&logoColor=white)]()

</div>

## 📸 Screenshots

> 🏠 **Meine Termine** – PLZ-Suche & Countdown-Übersicht  
> 📅 **Kalender** – Monatsansicht mit farbcodierten Müllarten  
> ⚙️ **Einstellungen** – Benachrichtigungen & Mülltyp-Auswahl

<!-- TODO: Füge hier Screenshots der App ein -->

---

## ✨ Features

- 🔍 **PLZ-Suche** – Finde deine Stadt automatisch anhand der Postleitzahl
- 📋 **Termin-Countdown** – "HEUTE", "MORGEN" oder "in X Tagen"
- 🎨 **Farbkodierung** – Jede Müllart hat ihre eigene Farbe
- 📅 **Kalender-Ansicht** – Monatsübersicht mit farbigen Punkten
- 🔔 **Push-Benachrichtigungen** – Erinnerung am Vorabend (18:00 Uhr)
- ♻️ **Mülltyp-Filter** – Wähle aus, für welche Typen du erinnert werden möchtest
- 💾 **Offline-First** – Alle Daten lokal gespeichert (AsyncStorage)

---

## 🛠️ Tech Stack

| Technologie | Verwendung |
|------------|-----------|
| **React Native** | Mobile Framework |
| **Expo SDK 52** | Development Platform |
| **TypeScript** | Type Safety |
| **React Navigation** | Tab Navigation |
| **AsyncStorage** | Lokale Datenspeicherung |
| **Expo Notifications** | Push-Benachrichtigungen |
| **Lucide Icons** | Icon Library |

---

## 🚀 Quick Start

### Voraussetzungen

```bash
# Node.js >= 18
node --version

# Expo CLI
npm install -g expo-cli
```

### Installation

```bash
# Repository klonen
git clone https://github.com/danialahmed2207/muellmeister-app.git
cd muellmeister-app

# Dependencies installieren
npm install

# App starten
npx expo start
```

### Auf Gerät testen

```bash
# iOS Simulator
i

# Android Emulator
a

# Expo Go App auf physischem Gerät
# Scanne den QR-Code im Terminal
```

---

## 📱 App-Struktur

```
.
├── App.tsx                    # App Entry Point mit Navigation
├── app.json                   # Expo Konfiguration
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript Config
├── types/
│   └── index.ts               # TypeScript Interfaces
├── data/
│   ├── staedte.ts             # Städtedaten (PLZ)
│   └── termine.ts             # Abholtermine
├── components/
│   ├── EinstellungenContext.tsx # State Management
│   ├── TerminCard.tsx         # Termin-Komponente
│   └── PLZEingabe.tsx         # PLZ-Suchfeld
├── screens/
│   ├── TermineScreen.tsx      # Hauptscreen (Termin-Liste)
│   ├── KalenderScreen.tsx     # Kalender-Ansicht
│   └── EinstellungenScreen.tsx # Einstellungen
└── README.md
```

---

## 🗓️ Unterstützte Städte

| Stadt | PLZ |
|-------|-----|
| Hemer | 58675 |
| Dortmund | 44135 |
| Essen | 45127 |
| Düsseldorf | 40210 |
| Köln | 50667 |
| Münster | 48143 |
| Wuppertal | 42103 |
| Bielefeld | 33602 |
| Duisburg | 47051 |
| Gelsenkirchen | 45879 |
| Aachen | 52062 |

> 💡 **Erweiterung:** Weitere Städte können einfach in `data/staedte.ts` und `data/termine.ts` hinzugefügt werden.

---

## 🎨 Design-System

| Element | Farbe |
|---------|-------|
| Primary | `#10B981` (Grün) |
| Restmüll | `#1F2937` (Schwarz) |
| Papier | `#3B82F6` (Blau) |
| Biomüll | `#10B981` (Grün) |
| Gelber Sack | `#F59E0B` (Orange) |
| Glas | `#8B5CF6` (Lila) |

---

## 🎯 Was ich gelernt habe

- React Native mit Expo und TypeScript
- React Navigation (Bottom Tabs)
- State Management mit React Context
- Lokale Datenspeicherung (AsyncStorage)
- Push-Benachrichtigungen mit Expo
- Mobile-first UI/UX Design
- TypeScript strict mode

---

## 🚀 Roadmap

- [ ] Echte API-Integration für Müllabfuhr-Daten
- [ ] Dark Mode
- [ ] Widgets (iOS & Android)
- [ ] Feiertags-Verschiebungen
- [ ] Mehrere Adressen verwalten
- [ ] Cloud Sync
- [ ] App Store & Play Store Release

---

<div align="center">

Made with 💚 by **Danial Ahmed**

</div>
