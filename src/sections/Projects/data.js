import { Activity, Box, Brain, CalendarRange, Camera, Car, Database, Eye, Fingerprint, GamepadIcon, Gauge, Globe, Hand, Layers, Lock, Move3d, RotateCcw, ScanEye, Server, Shield, Signal, Smartphone, Target, TrendingUp, Trophy, Zap } from 'lucide-react'
import adasAdminGest from '../../assets/projects/adas-lite/admin-gestionnaires.webp'
import adasCondDash from '../../assets/projects/adas-lite/conducteur-dashboard.webp'
import adasCondHistorique from '../../assets/projects/adas-lite/conducteur-historique.webp'
import adasGestDash from '../../assets/projects/adas-lite/gestionnaire-dashboard.webp'
import adasGestDetail from '../../assets/projects/adas-lite/gestionnaire-detail.webp'
import adasGestMessages from '../../assets/projects/adas-lite/gestionnaire-messages.webp'
import adasGestVehicules from '../../assets/projects/adas-lite/gestionnaire-vehicules.webp'
import adasLogin from '../../assets/projects/adas-lite/login.webp'
import adasMobile from '../../assets/projects/adas-lite/mobile-gestionnaire.webp'
import cryptoDashboard from '../../assets/projects/crypto/dashboard.webp'
import cryptoHome from '../../assets/projects/crypto/home.webp'
import marketLensOverview from '../../assets/projects/marketlens/overview.png'
import marketLensExplorer from '../../assets/projects/marketlens/market-explorer.png'
import marketLensTechnical from '../../assets/projects/marketlens/technical-analysis.png'
import marketLensForecast from '../../assets/projects/marketlens/ai-forecasting.png'
import marketLensAgents from '../../assets/projects/marketlens/multi-agent-center.png'
import marketLensNews from '../../assets/projects/marketlens/news-sentiment.png'
import dashboardAdministrateur from '../../assets/projects/pfe/dashboard-admin.webp'
import dashboardConducteur from '../../assets/projects/pfe/dashboard-driver.webp'
import dashboardGestionnaire from '../../assets/projects/pfe/dashboard-manager.webp'
import alerteConducteur from '../../assets/projects/pfe/driver-alert.webp'
import interfaceGestionConducteurs from '../../assets/projects/pfe/drivers-management.webp'
import carteGPS from '../../assets/projects/pfe/gps-map.webp'
import historiqueConducteurA from '../../assets/projects/pfe/history-driver-1.webp'
import historiqueConducteurB from '../../assets/projects/pfe/history-driver-2.webp'
import messageConducteur from '../../assets/projects/pfe/messaging-driver.webp'
import interfaceMessagerie from '../../assets/projects/pfe/messaging-manager.webp'
import profilConducteur from '../../assets/projects/pfe/profile-driver.webp'
import image1 from '../../assets/projects/tictactoe/game.webp'
import image3 from '../../assets/projects/tictactoe/victory.webp'

export const PROJECTS = [
  {
    id: 0, kind: 'pfe', wide: true, featured: true, icon: Car,
    title: 'Système ADAS/DMS Embarqué — PFE',
    description: 'Plateforme embarquée Edge AI sur Raspberry Pi 4 : détection temps réel de 12 comportements dangereux (fatigue, distraction, FCW, LDW), scoring comportemental ML et supervision flotte via web React et mobile Flutter.',
    tech: ['Python', 'YOLOv8n', 'MediaPipe', 'OpenCV', 'Raspberry Pi 4', 'Spring Boot', 'Java 17', 'Supabase', 'PostgreSQL', 'React 18', 'Flutter'],
    features: ['DMS : fatigue (EAR/MAR), distraction, téléphone, ceinture', 'ADAS : anti-collision (FCW) et sortie de voie (LDW)', 'Scoring comportemental par décroissance exponentielle', 'Dashboards React 18 + app Flutter conducteur'],
    side: [['91,6 %', 'Détection'], ['≤130 ms', 'Latence'], ['52/52', 'Endpoints'], ['74/74', 'Tests C10']],
    gradient: 'from-violet-600 via-purple-500 to-indigo-600', color: '#8b5cf6', ribbon: 'Projet PFE', status: 'Alpha Technology · Binôme',
    demo: 'https://badiegmati.github.io/Projet_pfe/', code: 'https://github.com/badiegmati/Projet_pfe',
    previews: [[dashboardGestionnaire, 'Tableau de bord Gestionnaire'], [dashboardConducteur, 'Tableau de bord Conducteur'], [carteGPS, 'Carte GPS des alertes'], [dashboardAdministrateur, 'Tableau de bord Administrateur']],
    modal: {
      sub: 'Edge AI · YOLOv8n · MediaPipe · Spring Boot · React 18 · Flutter',
      intro: "Réalisé en binôme (avec Ahmed Arfaoui) au sein d'Alpha Technology (Ben Arous). Architecture à trois couches : détection embarquée, scoring backend et applications clientes.",
      title1: 'Architecture Edge-to-Cloud',
      screenshots: [
        [dashboardAdministrateur, 'Tableau de bord Administrateur', 'admin'],
        [dashboardGestionnaire, 'Tableau de bord Gestionnaire', 'gestionnaire'],
        [interfaceGestionConducteurs, 'Gestion des conducteurs', 'gestionnaire'],
        [interfaceMessagerie, 'Messagerie (vue gestionnaire)', 'gestionnaire'],
        [dashboardConducteur, 'Tableau de bord Conducteur', 'conducteur'],
        [profilConducteur, 'Profil du conducteur', 'conducteur'],
        [carteGPS, 'Carte GPS des alertes géolocalisées', 'conducteur'],
        [historiqueConducteurA, 'Historique des événements (1/2)', 'conducteur'],
        [historiqueConducteurB, 'Historique des événements (2/2)', 'conducteur'],
        [alerteConducteur, 'Alerte de risque critique', 'conducteur'],
        [messageConducteur, 'Messagerie (vue conducteur)', 'conducteur'],
      ],
      blocks: [
        ['Couche 1 — Embarquée', Camera, '#a78bfa', 'Raspberry Pi 4 · CAM DMS + ADAS · YOLOv8n · MediaPipe FaceMesh · SQLite (store-and-forward)'],
        ['Couche 2 — Backend & scoring', Server, '#60a5fa', 'Spring Boot (JWT) · Edge Function Supabase (score-drivers, pg_cron 02h00)'],
        ['Couche 3 — Applications', Smartphone, '#34d399', 'Dashboard gestionnaire React 18 · application conducteur Flutter 3.22+'],
        ['DMS — Fatigue & distraction', Eye, '#a78bfa', 'EAR/MAR adaptatifs, pose de tête, session téléphone, ceinture (HSV + Hough)'],
        ['ADAS — Collision & voie', Car, '#fbbf24', 'FCW (distance monoculaire + taux de rapprochement) et LDW (Canny + Hough)'],
        ['Scoring comportemental', Gauge, '#34d399', 'Décroissance exponentielle (0,9), 4 niveaux de risque, calcul nocturne'],
      ],
      metrics: [['91,6 %', 'Détection (190 scénarios)'], ['≤130 ms', 'Latence embarquée'], ['52/52', 'Endpoints API validés'], ['74/74', 'Événements test C10']],
      note: "Projet de Fin d'Études (2025–2026), ISIGK. Encadrement académique : M. Abdelbasset Trad. Encadrement professionnel : M. Wassim Smati (Alpha Technology).",
      links: [],
    },
  },
  {
    id: 7, kind: 'fleet', highlight: true, featured: true, icon: Car,
    title: 'FleetDesk — SaaS Multi-Agences de Gestion de Flotte',
    description: "Plateforme SaaS de location de véhicules : isolation stricte par société (RLS), 4 rôles appliqués par la base, anti double-réservation garanti par PostgreSQL, facturation PDF automatique avec relances, IA optionnelle (Gemini). Déployée sur Vercel + Render + Supabase, sans Docker.",
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4', 'Framer Motion', 'Supabase', 'PostgreSQL', 'RLS', 'Edge Functions', 'Node/Express', 'PDFKit', 'GitHub Actions', 'Vercel', 'Render', 'Gemini'],
    features: ['Calendrier de réservation en temps réel, conflits refusés par la base', 'Contrats signés, états des lieux avec photos, clôture en un clic', 'Facture + PDF automatiques, paiements, relances des retards', 'Assistant IA, prévision de la demande, contrôle des dommages'],
    kpis: [['18', 'tables SQL'], ['36', 'politiques RLS'], ['17', 'tests SQL'], ['3', 'services']],
    chips: [[Shield, 'RLS multi-tenant', '#3b82f6'], [Layers, 'RBAC 4 rôles', '#8b5cf6'], [Zap, 'Facturation auto', '#06b6d4'], [Brain, 'IA Gemini optionnelle', '#6366f1']],
    gradient: 'from-blue-600 via-indigo-500 to-cyan-500', color: '#3b82f6', ribbon: 'SaaS · Production', status: 'Déployé · En ligne',
    demo: 'https://fleetdesk-five.vercel.app/login', code: 'https://github.com/badiegmati/fleetdesk',
    modal: {
      sub: 'Next.js 16 · Supabase/PostgreSQL · Node.js/Express · Vercel · Render',
      intro: "Projet personnel complet : conception, développement full-stack, sécurisation (RLS/RBAC), CI/CD et mise en production. La règle la plus critique — jamais deux réservations qui se chevauchent — est garantie par la base de données, pas seulement par l'interface.",
      title1: 'Architecture et points forts',
      blocks: [
        ['Couche 1 — Frontend', Globe, '#3b82f6', 'Next.js 16 · React 19 · Server Actions · Tailwind 4 · Framer Motion · Vercel'],
        ['Couche 2 — Billing service', Server, '#6366f1', 'Node.js · Express · PDFKit · Nodemailer · node-cron · contrôle JWT et société · Render'],
        ['Couche 3 — Base de données', Database, '#06b6d4', 'Supabase / PostgreSQL 15 · RLS sur toutes les tables · Auth · Storage · Realtime'],
        ['Couche 4 — IA optionnelle', Brain, '#8b5cf6', 'Edge Functions Deno + Gemini : assistant (brouillons à valider), prévision Holt-Winters, dommages'],
        ['Zéro double réservation', CalendarRange, '#06b6d4', "Contrainte EXCLUDE USING gist : deux requêtes simultanées, l'une est refusée (23P01), traduite en message clair."],
        ['Multi-sociétés sécurisé', Lock, '#8b5cf6', '36 politiques RLS, 4 rôles (admin, gestionnaire, agent, comptable), anti-élévation de privilèges, audit.'],
      ],
      metrics: [['17/17', 'Tests SQL réussis'], ['8', 'Migrations'], ['5', 'Jobs CI GitHub Actions'], ['0', 'Docker requis']],
      steps: ['git clone https://github.com/badiegmati/fleetdesk.git', 'cd fleetdesk/web && npm install && npm run dev', 'cd ../billing-service && npm install && npm run dev'],
      note: "Pour tester la démo : crée un compte (confirmation par e-mail), puis clique sur « Charger la démo » sur le tableau de bord. Chaque société est isolée par la RLS.",
      links: [['Résumé détaillé', 'https://github.com/badiegmati/fleetdesk/blob/main/resume.md']],
    },
  },
  {
    id: 3, cube: true, featured: true, icon: Box,
    title: "Rubik's Cube AR — Contrôle Gestuel",
    description: "Application de réalité augmentée Python : un Rubik's Cube 3×3 flotte devant la caméra et se manipule à la main grâce à MediaPipe Hands. Pincement pour tourner une face, poing pour orbiter, pouce levé pour mélanger.",
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Kociemba', 'Vision par ordi'],
    features: ['Détection 21 landmarks main (MediaPipe)', 'Pincement pouce+index → tourne la face', 'Poing fermé + déplacement → orbite vue', 'Solveur Kociemba optimal (≤20 moves)', 'Moteur facelets WCA complet validé', 'Rendu 3D + particules + effets visuels'],
    chips: [[Fingerprint, 'Pincement → Face', '#06b6d4'], [Move3d, 'Poing → Orbite', '#8b5cf6'], [Hand, 'Pouce → Mélange', '#3b82f6'], [RotateCcw, 'V → Résolution auto', '#6366f1']],
    ribbon: 'AR · Vision par ordi', gradient: 'from-indigo-500 via-violet-500 to-cyan-500', color: '#6366f1', status: 'AR · Vision',
    code: 'https://github.com/badiegmati/-Rubik-Cube',
    modal: {
      sub: 'Python · OpenCV · MediaPipe · NumPy · Kociemba', hero: 'cube', title1: 'Contrôle gestuel et architecture',
      intro: 'Le moteur reproduit fidèlement les 54 facelets WCA, tous les moves valides (U/D/R/L/F/B + tranches M/E/S + rotations globales) et intègre un solveur Kociemba optimal.',
      blocks: [
        ['Pincement', Fingerprint, '#06b6d4', 'Pouce + index : attrape et tourne une face'],
        ['Poing', Move3d, '#8b5cf6', 'Poing fermé + déplacement : orbite caméra'],
        ['Pouce levé', Hand, '#3b82f6', 'Maintenu ~1 s : mélange aléatoire du cube'],
        ['Vision', Camera, '#06b6d4', 'MediaPipe Hands 21 pts · pipeline OpenCV · YOLOv8 compatible'],
        ['Moteur Cube', Box, '#3b82f6', 'Facelets WCA validées · 26 moves + rotations · solveur Kociemba'],
        ['Rendu 3D', ScanEye, '#6366f1', 'Projection 3D OpenCV · particules et effets · éclairage dynamique'],
      ],
      keys: [['Q / Esc', 'Quitter'], ['S', 'Mélanger'], ['R', 'Réinitialiser'], ['V', 'Résoudre'], ['+/-', 'Zoom'], ['Flèches', 'Orbiter']],
      metrics: [['21', 'Landmarks main'], ['54', 'Facelets WCA'], ['26', 'Moves validés'], ['≤20', 'Moves solution']],
      steps: ['git clone https://github.com/badiegmati/-Rubik-Cube.git', 'pip install -r requirements.txt', 'python main.py'],
      links: [['Télécharger', 'https://github.com/badiegmati/-Rubik-Cube/archive/refs/heads/main.zip']],
    },
  },
  {
    id: 8, kind: 'crypto', highlight: true, featured: false, icon: TrendingUp,
    title: 'CryptoPredict AI — Prédiction de Prix Crypto Multi-Paires',
    description: "Plateforme de prédiction de prix crypto en temps réel : recherche libre parmi 511 paires Binance USDT actives, ensemble de 3 modèles ML (RandomForest, XGBoost, LightGBM) sur 4 horizons temporels, signal ACHAT/VENTE/ATTENTE avec score de confiance calibré. Edge statistique validé par walk-forward et réplication hors échantillon.",
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'scikit-learn', 'XGBoost', 'LightGBM', 'pandas', 'Next.js 14', 'TypeScript', 'TailwindCSS', 'Recharts', 'PostgreSQL', 'Supabase', 'Vercel', 'Render'],
    features: ['Recherche libre parmi 511 paires Binance USDT actives', '4 horizons simultanés : 15m, 1h, 1d, 7d', 'Vote pondéré de 3 modèles ML indépendants', 'Dashboard pro : accuracy, backtest P&L, win rate, Sharpe ratio'],
    kpis: [['511', 'paires suivies'], ['3', 'modèles ML'], ['4', 'horizons'], ['38-48%', 'win rate filtré']],
    chips: [[Brain, 'Ensemble ML pondéré', '#06b6d4'], [Target, 'Confiance calibrée', '#3b82f6'], [Activity, 'Backtest walk-forward', '#8b5cf6'], [Shield, 'Rigueur scientifique (CI)', '#10b981']],
    gradient: 'from-cyan-500 via-blue-500 to-indigo-600', color: '#06b6d4', ribbon: 'ML · Full-Stack', status: 'Déployé · En ligne',
    demo: 'https://crypto-predict-ai.vercel.app', code: 'https://github.com/badiegmati/crypto-predict-ai',
    previews: [[cryptoDashboard, 'Dashboard — signal et métriques'], [cryptoHome, "Page d'accueil — recherche de paires"]],
    modal: {
      sub: 'FastAPI · scikit-learn/XGBoost/LightGBM · Next.js 14 · Supabase',
      intro: "Projet personnel complet, de la recherche d'edge statistique jusqu'au déploiement : validation rigoureuse (walk-forward, intervalles de confiance, réplication hors échantillon) avant toute mise en production. Aucune donnée de compte Binance requise — API publique uniquement.",
      title1: 'Architecture et pipeline ML',
      blocks: [
        ['Couche 1 — Données', Database, '#06b6d4', 'Binance API publique · 511 paires USDT synchronisées · PostgreSQL via Supabase'],
        ['Couche 2 — Modèles ML', Brain, '#3b82f6', 'RandomForest + XGBoost + LightGBM · vote pondéré · calibration isotonic conditionnelle'],
        ['Couche 3 — API Backend', Server, '#8b5cf6', 'FastAPI · SQLAlchemy · scheduler automatique · déployé sur Render'],
        ['Couche 4 — Frontend', Globe, '#6366f1', 'Next.js 14 · TypeScript · Recharts · recherche libre temps réel · déployé sur Vercel'],
        ['Validation scientifique', Activity, '#10b981', 'Walk-forward 3 folds, intervalles de confiance, réplication 2024-2025 hors échantillon'],
        ['Signal de sortie', Signal, '#f59e0b', "ACHAT / VENTE / ATTENTE + score de confiance, jamais d'accuracy trompeuse affichée"],
      ],
      images: [[cryptoHome, "Page d'accueil — recherche de paires"], [cryptoDashboard, 'Dashboard — signal et métriques']],
      metrics: [['511', 'Paires USDT suivies'], ['38-48%', 'Win rate (vs 33,3% hasard)'], ['4', 'Horizons de prédiction'], ['24', 'Modèles .pkl en production']],
      note: "Edge réel confirmé : 38-48% de win rate sur trades filtrés DOGEUSDT/1h (hasard = 33,3% sur 3 classes), validé par walk-forward et répliqué sur données 2024-2025 hors échantillon. Communiqué sans enjoliver — aucune accuracy trompeuse jamais affichée sans intervalle de confiance complet.",
      links: [],
    },
  },
  {
    id: 9, kind: 'adas', featured: false, icon: Eye,
    title: 'ADAS-DMS Lite — Supervision du Comportement du Conducteur',
    description: "Projet académique : supervision du comportement du conducteur par vision par ordinateur. Détection de la somnolence et du bâillement par webcam (EAR/MAR), détection du téléphone au volant (YOLOv8n), score de risque calculé par décroissance exponentielle, et trois tableaux de bord par rôle (admin, gestionnaire, conducteur). Interface v2 repensée en Interaction Homme-Machine : accessibilité WCAG 2.2, animations sobres, évaluation heuristique et test utilisateur.",
    tech: ['Python', 'OpenCV', 'MediaPipe', 'YOLOv8n', 'Spring Boot 3', 'Java 17', 'Supabase', 'PostgreSQL', 'React 18', 'Vite', 'TailwindCSS', 'Framer Motion', 'Chart.js', 'Leaflet', 'Render', 'Vercel'],
    features: [
      'Détection EAR/MAR (somnolence, bâillement) via webcam',
      'Détection du téléphone au volant (YOLOv8n)',
      'Score de risque par décroissance exponentielle',
      'Authentification JWT (cookie httpOnly) et 3 rôles distincts',
      'Interface accessible : niveau de risque en texte + icône + couleur, navigation clavier, animations réduites sur demande',
    ],
    kpis: [['3', 'Rôles utilisateurs'], ['WCAG 2.2', 'Accessibilité visée (AA)'], ['4', 'Niveaux de risque'], ['3', 'Services cloud déployés']],
    chips: [[Shield, 'Isolation par gestionnaire', '#14b8a6'], [Lock, 'JWT httpOnly', '#06b6d4'], [Eye, 'Détection webcam', '#10b981'], [Gauge, 'Score exponentiel', '#22c55e'], [Layers, 'Design accessible WCAG 2.2', '#2dd4bf']],
    gradient: 'from-teal-500 via-emerald-500 to-green-600', color: '#14b8a6',
    ribbon: 'Projet académique', status: 'Déployé · En ligne',
    demo: 'https://adas-dms-lite-9d16.vercel.app', code: 'https://github.com/badiegmati/ADAS-DMS-Lite',
    previews: [[adasGestDash, 'Tableau de bord gestionnaire'], [adasGestDetail, 'Détail d’un conducteur'], [adasCondDash, 'Score de risque conducteur'], [adasGestMessages, 'Messagerie']],
    modal: {
      sub: 'Python · MediaPipe · YOLOv8n · Spring Boot 3 · React 18 · Supabase',
      intro: "Projet universitaire autonome (version simplifiée, sans matériel embarqué ni machine learning avancé) : un client de détection en Python écrit directement les alertes dans Supabase, un backend Spring Boot sécurise l'accès aux données par rôle, et un frontend React affiche trois tableaux de bord distincts.",
      title1: 'Architecture et captures du projet',
      screenshots: [
        [adasLogin, 'Page de connexion (choix du rôle)', 'commun'],
        [adasMobile, 'Affichage mobile (390 px)', 'commun'],
        [adasAdminGest, 'Gestion des gestionnaires', 'admin'],
        [adasGestDash, 'Tableau de bord de la flotte', 'gestionnaire'],
        [adasGestDetail, 'Détail conducteur : score, courbe, alertes', 'gestionnaire'],
        [adasGestVehicules, 'Gestion des véhicules', 'gestionnaire'],
        [adasGestMessages, 'Messagerie (vue gestionnaire)', 'gestionnaire'],
        [adasCondDash, 'Mon score de risque', 'conducteur'],
        [adasCondHistorique, 'Historique du score', 'conducteur'],
      ],
      blocks: [
        ['Client de détection', Camera, '#14b8a6', 'Python + OpenCV + MediaPipe Face Mesh : calcul EAR/MAR, YOLOv8n pour la détection du téléphone, écriture directe des alertes dans Supabase'],
        ['Backend API', Server, '#06b6d4', 'Spring Boot 3 / Java 17 : authentification JWT (cookie httpOnly), routes par rôle, calcul du score de risque en SQL'],
        ['Base de données', Database, '#10b981', 'Supabase / PostgreSQL managé, source unique de vérité partagée entre le client Python et le backend'],
        ['Frontend', Globe, '#22c55e', 'React 18 + Vite + TailwindCSS : 3 tableaux de bord par rôle, carte Leaflet/OpenStreetMap'],
        ['Sécurité', Shield, '#06b6d4', 'Isolation stricte des données entre gestionnaires, vérifiée par tests manuels (accès refusé 401/403)'],
        ['Déploiement', Zap, '#14b8a6', 'Backend conteneurisé (Docker) sur Render, frontend statique sur Vercel, cookie cross-domain SameSite=None'],
      ],
      metrics: [],
      note: "Captures réalisées avec des données de démonstration. Projet académique réalisé en complément du PFE, dans une version volontairement simplifiée : pas de matériel embarqué, pas de modèle de machine learning entraîné, pas d'application mobile. L'objectif était de maîtriser l'ensemble de la chaîne (détection, backend, frontend, déploiement cloud) sur un périmètre réduit.",
      links: [],
    },
  },
  {
    id: 10, kind: 'marketlens', highlight: true, featured: false, icon: TrendingUp,
    title: 'MarketLens — Agrégateur d’Évidence Multi-Agents',
    description: 'Plateforme d’analyse financière qui agrège les signaux du marché, techniques, actualités, Reddit, macroéconomie, modèles ML et marchés prédictifs pour produire un verdict explicable UP, DOWN ou UNCLEAR.',
    tech: ['Python', 'FastAPI', 'Next.js 14', 'React', 'TypeScript', 'SQLAlchemy', 'SQLite', 'PostgreSQL', 'Zod', 'React Query', 'WebSocket', 'scikit-learn', 'XGBoost', 'LightGBM', 'Docker'],
    features: ['Agents analytiques asynchrones avec timeout et concurrence limitée', 'Verdict agrégé, pondération normalisée et preuves explicables', 'Prévisions chronologiques avec validation walk-forward', 'Interface Next.js temps réel avec REST, WebSocket et graphiques'],
    chips: [[Brain, 'Agrégation multi-agents', '#6366f1'], [Activity, 'ML chronologique', '#06b6d4'], [Database, 'SQLite / PostgreSQL', '#10b981'], [Shield, 'Mode démo explicite', '#f59e0b']],
    gradient: 'from-blue-600 via-indigo-500 to-violet-600', color: '#6366f1', ribbon: 'IA · Data', status: 'Projet personnel · Démo',
    code: 'https://github.com/badiegmati/MarketLens',
    previews: [[marketLensOverview, 'Vue d’ensemble du verdict'], [marketLensExplorer, 'Exploration du marché'], [marketLensAgents, 'Centre multi-agents'], [marketLensNews, 'Actualités et sentiment']],
    modal: {
      sub: 'Next.js 14 · FastAPI · SQLAlchemy · SQLite/PostgreSQL · ML walk-forward',
      intro: 'MarketLens est un agrégateur d’évidence, pas un oracle de prix. Le système consulte plusieurs sources indépendantes, exclut les données indisponibles, normalise les poids des signaux disponibles et conserve les raisons ainsi que les échecs pour expliquer chaque verdict.',
      title1: 'Architecture globale',
      screenshots: [
        [marketLensOverview, 'Vue d’ensemble — verdict agrégé', 'commun'],
        [marketLensExplorer, 'Market Explorer — chandeliers OHLCV', 'commun'],
        [marketLensTechnical, 'Technical Analysis — RSI, MACD et Bollinger', 'commun'],
        [marketLensForecast, 'AI Forecasting — historique et prédiction', 'commun'],
        [marketLensAgents, 'Multi-Agent Center — opinions et poids', 'commun'],
        [marketLensNews, 'News & Sentiment — sources et distribution', 'commun'],
      ],
      blocks: [
        ['Frontend Next.js', Globe, '#6366f1', 'Next.js 14 App Router · React Query/TanStack · Zod · WebSocket reconnecté · graphiques interactifs'],
        ['API FastAPI', Server, '#06b6d4', 'Routes REST typées · SQLAlchemy async · CORS · middleware de corrélation · gestion centralisée des erreurs'],
        ['Orchestrateur', Activity, '#8b5cf6', 'Exécution asynchrone asyncio.gather, timeout wait_for et Semaphore pour limiter la concurrence'],
        ['Agents de données', Brain, '#10b981', 'Market, Technical, News, Reddit, Macro, MLPrediction et Kalshi optionnel'],
        ['Stockage persistant', Database, '#3b82f6', 'OHLCV, nouvelles, analyses, signaux, prévisions, entraînements et modèles dans SQLite ou PostgreSQL'],
        ['Moteur ML', Target, '#f59e0b', 'Features sans fuite · splits walk-forward · intervalle conformel · baseline hors échantillon · registre immuable'],
      ],
      metrics: [['7', 'Agents analysés'], ['UP / DOWN', 'Verdicts directionnels'], ['Walk-forward', 'Validation chronologique'], ['DEMO', 'Mode simulé explicite']],
      steps: ['git clone https://github.com/badiegmati/MarketLens.git', 'cd MarketLens', 'docker compose up --build'],
      note: 'Les données live dépendent des fournisseurs externes. Le mode démo est entièrement simulé et chaque résultat simulé est marqué DEMO dans l’interface, l’API et le CLI. Ce projet est destiné à la recherche et à l’éducation, pas à du conseil financier.',
      links: [],
    },
  },
  {
    id: 1, icon: Globe,
    title: 'Réservation Hôtelière Full-Stack',
    description: "Plateforme web complète de réservation d'hôtels — interface SSR/SSG moderne, auth, PostgreSQL et score Lighthouse > 90.",
    tech: ['Next.js', 'React', 'TailwindCSS', 'Supabase', 'PostgreSQL', 'JavaScript'],
    features: ['Responsive Design', 'REST API', 'Authentification', 'Temps réel'],
    gradient: 'from-blue-500 via-cyan-500 to-purple-600', color: '#3b82f6', status: 'Complet',
    demo: 'https://badiegmati.github.io/Chi5a/', code: 'https://github.com/badiegmati/Chi5a',
  },
  {
    id: 2, icon: GamepadIcon,
    title: 'Tic-Tac-Toe AI — Jeu Python',
    description: 'Jeu de morpion avec IA avancée (Minimax). Interface Kivy professionnelle, 3 niveaux de difficulté.',
    tech: ['Python', 'Kivy', 'IA Minimax', 'Algorithmes', 'OOP', 'AI/ML'],
    features: ['Interface Kivy moderne', "3 niveaux d'IA", 'Algorithme Minimax optimisé', 'Système de score persistant'],
    gradient: 'from-green-500 via-emerald-500 to-cyan-600', color: '#10b981', status: 'Actif',
    code: 'https://github.com/badiegmati/TicTacToe-AI',
    previews: [[image1, 'Interface du jeu'], [image3, 'Écran de victoire']],
    modal: {
      sub: 'Python · Kivy · Minimax', intro: 'Ce jeu Python nécessite une installation locale. Voici comment le tester :', title1: 'Fonctionnalités',
      images: [[image1, 'Interface du jeu'], [image3, 'Écran de victoire']],
      blocks: [
        ['Interface Kivy', GamepadIcon, '#10b981', 'Interface moderne, animations fluides, choix du symbole X/O'],
        ['IA Minimax', Brain, '#06b6d4', "3 niveaux d'IA, algorithme Minimax optimisé"],
        ['Score persistant', Trophy, '#f59e0b', 'Sauvegarde des scores entre les parties'],
      ],
      metrics: [], steps: ['git clone https://github.com/badiegmati/TicTacToe-AI.git', 'pip install kivy', 'python main.py'],
      links: [['Télécharger', 'https://github.com/badiegmati/TicTacToe-AI/archive/refs/heads/main.zip']],
    },
  },
  {
    id: 4, icon: Trophy,
    title: 'Quiz Interactif — Corsair',
    description: 'Application de quiz gamifiée sur la marque Corsair : inscription utilisateur, timer 11s par question, scoring en temps réel, résultats détaillés et persistance via Supabase.',
    tech: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'TailwindCSS', 'Vite'],
    features: ['Timer 11s avec compte à rebours visuel', '10 questions aléatoires sur Corsair Gaming', 'Résultats détaillés avec correction et grade', 'Persistance des scores via Supabase'],
    gradient: 'from-amber-500 via-orange-500 to-red-500', color: '#f59e0b', status: 'Complet',
    demo: 'https://badiegmati.github.io/quiz-with-timer/', code: 'https://github.com/badiegmati/quiz-with-timer',
  },
  {
    id: 5, icon: Smartphone,
    title: 'Application Mobile Angular',
    description: 'Application mobile cross-platform Angular avec fonctionnalités avancées et design responsive.',
    tech: ['Angular', 'TypeScript', 'CSS3', 'API REST', 'RxJS', 'NgRx'],
    features: ['PWA', 'Offline Support', 'Push Notifications', 'Material Design'],
    gradient: 'from-purple-500 via-pink-500 to-rose-600', color: '#a855f7', status: 'En développement',
  },
  {
    id: 6, icon: Database,
    title: 'Plateforme Data Python',
    description: "Dashboard d'analyse de données Flask + MongoDB + D3.js. Visualisations interactives et export multi-format.",
    tech: ['Python', 'MongoDB', 'Flask', 'HTML/CSS', 'D3.js', 'Pandas'],
    features: ['Dashboard interactif', 'Analyse temps réel', 'Export données', 'Visualisations'],
    gradient: 'from-orange-500 via-red-500 to-amber-600', color: '#f97316', status: 'En développement',
  },
]
