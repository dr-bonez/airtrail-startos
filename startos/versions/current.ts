import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.15.0:0',
  releaseNotes: {
    en_US:
      'Updated AirTrail to 3.15.0, with security fixes. It also brings a reworked flight list with upcoming and past tabs, many more filters, flight distances from tracks, profile pictures and more statistics. Set Owner Password and Reset User Password now sign the account out everywhere. [Release notes](https://github.com/johanohly/AirTrail/releases/tag/v3.15.0)',
    es_ES:
      'AirTrail actualizado a 3.15.0, con correcciones de seguridad. También trae una lista de vuelos renovada con pestañas de próximos y pasados, muchos más filtros, distancias de vuelo a partir de las trayectorias, fotos de perfil y más estadísticas. Establecer contraseña del propietario y Restablecer contraseña de usuario ahora cierran la sesión de la cuenta en todas partes. [Notas de la versión](https://github.com/johanohly/AirTrail/releases/tag/v3.15.0)',
    de_DE:
      'AirTrail auf 3.15.0 aktualisiert, mit Sicherheitskorrekturen. Außerdem kommen eine überarbeitete Flugliste mit Reitern für kommende und vergangene Flüge, viele weitere Filter, Flugstrecken aus aufgezeichneten Tracks, Profilbilder und mehr Statistiken hinzu. Eigentümer-Passwort festlegen und Benutzerpasswort zurücksetzen melden das Konto jetzt überall ab. [Versionshinweise](https://github.com/johanohly/AirTrail/releases/tag/v3.15.0)',
    pl_PL:
      'Zaktualizowano AirTrail do wersji 3.15.0, z poprawkami bezpieczeństwa. Wersja przynosi też przebudowaną listę lotów z kartami nadchodzących i minionych lotów, znacznie więcej filtrów, odległości lotów wyliczane z zapisanych tras, zdjęcia profilowe i więcej statystyk. Ustaw hasło właściciela i Zresetuj hasło użytkownika wylogowują teraz konto wszędzie. [Informacje o wydaniu](https://github.com/johanohly/AirTrail/releases/tag/v3.15.0)',
    fr_FR:
      'AirTrail mis à jour vers 3.15.0, avec des correctifs de sécurité. Il apporte aussi une liste des vols repensée avec des onglets pour les vols à venir et passés, beaucoup plus de filtres, des distances de vol calculées à partir des traces, des photos de profil et davantage de statistiques. Définir le mot de passe du propriétaire et Réinitialiser le mot de passe d’un utilisateur déconnectent désormais le compte partout. [Notes de version](https://github.com/johanohly/AirTrail/releases/tag/v3.15.0)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
