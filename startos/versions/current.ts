import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.15.1:0',
  releaseNotes: {
    en_US:
      'Updated AirTrail to 3.15.1, with fixes: the map opens faster on large logs, sign-in works on older x64 CPUs, and a first start without internet comes up and downloads its data on the next start. [Release notes](https://github.com/johanohly/AirTrail/releases/tag/v3.15.1)',
    es_ES:
      'AirTrail actualizado a 3.15.1, con correcciones: el mapa se abre más rápido con historiales grandes, el inicio de sesión funciona en CPU x64 antiguas y un primer inicio sin internet arranca y descarga sus datos en el siguiente inicio. [Notas de la versión](https://github.com/johanohly/AirTrail/releases/tag/v3.15.1)',
    de_DE:
      'AirTrail auf 3.15.1 aktualisiert, mit Korrekturen: Die Karte öffnet sich bei großen Flugbüchern schneller, die Anmeldung funktioniert auf älteren x64-CPUs, und ein erster Start ohne Internet läuft an und lädt seine Daten beim nächsten Start herunter. [Versionshinweise](https://github.com/johanohly/AirTrail/releases/tag/v3.15.1)',
    pl_PL:
      'Zaktualizowano AirTrail do wersji 3.15.1, z poprawkami: mapa otwiera się szybciej przy dużej liczbie lotów, logowanie działa na starszych procesorach x64, a pierwsze uruchomienie bez internetu startuje i pobiera dane przy następnym uruchomieniu. [Informacje o wydaniu](https://github.com/johanohly/AirTrail/releases/tag/v3.15.1)',
    fr_FR:
      'AirTrail mis à jour vers 3.15.1, avec des correctifs : la carte s’ouvre plus vite sur les gros historiques, la connexion fonctionne sur les anciens processeurs x64, et un premier démarrage sans internet se lance et télécharge ses données au démarrage suivant. [Notes de version](https://github.com/johanohly/AirTrail/releases/tag/v3.15.1)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
