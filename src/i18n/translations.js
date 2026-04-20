export const translations = {
  en: {
    meta: {
      siteTitle: "0xchou00 — Lightweight Security Detection Tool",
      tagline: "Local logs. Explicit detections. Correlated incidents.",
    },
    nav: {
      home: "Home",
      features: "Features",
      lab: "Lab",
      about: "About",
      feedback: "Feedback",
    },
    common: {
      language: "Language",
      theme: "Theme",
      dark: "Dark",
      light: "Light",
      viewLab: "Open lab",
      readFeatures: "Read features",
      openDocs: "GitHub docs",
      apiLabel: "Configured API target",
      notConfigured: "Not configured",
      openGithub: "Open GitHub",
      contact: "Contact",
    },
    home: {
      eyebrow: "Overview",
      title: "0xchou00",
      subtitle: "Lightweight Security Detection Tool",
      lead:
        "0xchou00 is a local detection workflow for SSH, HTTP, and firewall telemetry. It accepts raw lines, normalizes them into typed events, enriches source IPs, produces bounded alerts, correlates short attack sequences, and preserves stored state through a verifiable integrity chain.",
      scopeTitle: "What the tool does",
      scopeBody:
        "The design stays intentionally narrow. Instead of hiding logic behind a large analytics stack, it keeps the signal path visible: ingest, normalize, enrich, detect, correlate, store, verify.",
      scopeList: [
        "FastAPI backend for ingest and query paths",
        "SQLite persistence with local integrity verification",
        "Detections for SSH brute force, suspicious web activity, port scanning, and YAML rule matches",
        "Correlation rules that promote related detector output into one incident",
      ],
      architectureTitle: "Architecture summary",
      architectureBody:
        "The pipeline order is fixed for a reason. Parsers establish the event schema first. Enrichment adds IP context next. Detections run on normalized fields. Correlation operates on alert output, not raw log lines. Integrity is computed from what was actually written to storage.",
      architecture: [
        {
          title: "Ingest",
          body: "The API and the local agent submit SSH, nginx, and firewall lines without changing their original source format.",
        },
        {
          title: "Normalize",
          body: "The backend extracts stable fields such as source IP, destination port, HTTP path, status code, and event family.",
        },
        {
          title: "Enrich",
          body: "GeoIP, local blacklist data, and optional reputation lookups add source context before detector severity is finalized.",
        },
        {
          title: "Detect",
          body: "Stateful detectors and YAML rules evaluate thresholds, regex conditions, and bounded aggregation windows.",
        },
        {
          title: "Correlate",
          body: "Recent alerts can be joined into one higher-severity incident when they describe one multi-step sequence from the same source.",
        },
        {
          title: "Store + verify",
          body: "Events and alerts are written to SQLite and extended into a reproducible cryptographic integrity chain.",
        },
      ],
      entryPointsTitle: "Entry points",
      entryPointsBody:
        "Use the features page for subsystem details, the lab page for reproducible attack traffic, and the GitHub technical notes for implementation depth.",
    },
    features: {
      eyebrow: "Subsystems",
      title: "Detection path",
      intro:
        "Each subsystem has one clear responsibility. Parsing, context enrichment, alerting, and storage are kept separate so detections stay inspectable.",
      items: [
        {
          title: "Detection engine",
          body:
            "The detector layer is assembled from small stateful components. Each detector answers a specific operational question instead of collapsing unrelated heuristics into one score.",
          details: [
            "SSH brute force uses per-source sliding failure windows.",
            "Web detections watch request rate, error ratio, and direct access to sensitive paths.",
            "Port scanning is based on distinct destination ports seen inside a bounded window.",
            "YAML rules extend the detector set with regex and aggregation without changing Python logic.",
          ],
        },
        {
          title: "Enrichment",
          body:
            "Enrichment runs after parsing and before alert severity is finalized, so detectors can use context without issuing blocking lookups inline.",
          details: [
            "Static blacklist checks run locally and deterministically.",
            "GeoIP stays local when a MaxMind-compatible database is present.",
            "AbuseIPDB lookups are optional and cached to keep ingest latency bounded.",
          ],
        },
        {
          title: "Correlation",
          body:
            "Correlation operates on alerts, not raw logs. That separation keeps parsers simple and makes multi-step activity visible in one incident record.",
          details: [
            "Rules define required detector combinations.",
            "A time window bounds correlation scope.",
            "Source-IP matching prevents unrelated alerts from being merged.",
          ],
        },
        {
          title: "Integrity chain",
          body:
            "Logs and alerts extend a local cryptographic chain after they are stored. Verification recomputes hashes from SQLite instead of trusting a write-time checksum alone.",
          details: [
            "Each entry includes a payload hash, the previous chain hash, and related entity hashes.",
            "Tampering becomes visible when the chain can no longer be reproduced from the current database state.",
          ],
        },
      ],
    },
    lab: {
      eyebrow: "Simulation",
      title: "Attack lab",
      intro:
        "The lab is meant to prove that the pipeline reacts to recognizable hostile behavior. It is not a mockup. You should be able to inject traffic, inspect normalized logs, inspect alerts, and verify integrity afterward.",
      workflowTitle: "What to run",
      workflow: [
        {
          step: "01",
          title: "Start the backend",
          body: "Run the FastAPI service locally so ingest and query routes are available.",
        },
        {
          step: "02",
          title: "Inject SSH failures",
          body: "Submit repeated failed SSH authentications from one source to trigger the brute-force detector.",
        },
        {
          step: "03",
          title: "Inject web probing",
          body: "Send requests for sensitive paths such as `/.env` and `/wp-login.php` to trigger web detections and possible correlation.",
        },
        {
          step: "04",
          title: "Inspect outputs",
          body: "Query `/logs`, `/alerts`, and `/integrity/verify` to confirm parsing, alerting, correlation, and chain integrity.",
        },
      ],
      observeTitle: "What you should observe",
      observe: [
        "SSH failures become normalized authentication events before alerting.",
        "Sensitive HTTP requests appear as typed web events with source IP and status metadata.",
        "Detector alerts remain separate until a correlation rule joins them into one incident.",
        "Integrity verification remains valid after normal ingestion.",
      ],
      commandsTitle: "Commands",
      docsLabel: "Technical documentation",
      docsHref: "https://github.com/0xchou00/0xchou00-tool/blob/main/docs/TECHNICAL.md",
    },
    about: {
      eyebrow: "Profile",
      title: "Omar Chouhani",
      alias: "Alias: 0xchou00",
      bio:
        "Network and security engineering student working on SOC workflows, detection engineering, and telemetry-driven analysis.",
      role:
        "The focus is practical tooling: systems that ingest real logs, expose their logic, and can be tested without pretending to be a full enterprise stack.",
      focusTitle: "Current focus",
      focus: [
        "SOC-oriented detection logic",
        "Correlation from real alert output",
        "Security tooling with readable implementation paths",
      ],
      interestsTitle: "Interests",
      interests: [
        "SIEM internals",
        "Detection engineering",
        "Network security",
        "Building real tools instead of theoretical projects",
      ],
      linksTitle: "Links",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    feedback: {
      eyebrow: "Contact",
      title: "Feedback",
      intro:
        "Use this form to send technical feedback, bug reports, detection ideas, or deployment notes. Messages are routed by email through Formspree to omar.chouhani1@gmail.com.",
      fields: {
        name: "Name (optional)",
        email: "Email (optional)",
        message: "Message",
      },
      placeholders: {
        name: "Your name",
        email: "you@example.com",
        message: "What did you test, what failed, or what should be improved?",
      },
      submit: "Send feedback",
      sending: "Sending...",
      success:
        "Message sent. Thanks for taking the time to send something concrete.",
      errors: {
        messageRequired: "A message is required.",
        emailInvalid: "The email address is not valid.",
        endpointMissing:
          "Feedback is not configured yet. Set VITE_FORMSPREE_ENDPOINT before deploying.",
        requestFailed:
          "The feedback request failed. Try again or contact me directly by email.",
      },
    },
    footer: {
      text: "Built around readable detections, local state, and reproducible attack simulation.",
    },
  },
  fr: {
    meta: {
      siteTitle: "0xchou00 — Outil léger de détection de sécurité",
      tagline: "Logs locaux. Détections explicites. Incidents corrélés.",
    },
    nav: {
      home: "Accueil",
      features: "Fonctionnalités",
      lab: "Lab",
      about: "À propos",
      feedback: "Retour",
    },
    common: {
      language: "Langue",
      theme: "Thème",
      dark: "Sombre",
      light: "Clair",
      viewLab: "Ouvrir le lab",
      readFeatures: "Voir les fonctionnalités",
      openDocs: "Documentation GitHub",
      apiLabel: "API configurée",
      notConfigured: "Non configurée",
      openGithub: "Ouvrir GitHub",
      contact: "Contact",
    },
    home: {
      eyebrow: "Vue d'ensemble",
      title: "0xchou00",
      subtitle: "Outil léger de détection de sécurité",
      lead:
        "0xchou00 est un workflow local de détection pour la télémétrie SSH, HTTP et firewall. L'outil ingère des lignes brutes, les normalise en événements typés, enrichit les IP sources, produit des alertes bornées, corrèle des séquences d'attaque courtes et conserve l'état dans une chaîne d'intégrité vérifiable.",
      scopeTitle: "Ce que fait l'outil",
      scopeBody:
        "Le design reste volontairement étroit. Au lieu de cacher la logique derrière une grosse pile analytique, il garde un chemin de signal lisible : ingestion, normalisation, enrichissement, détection, corrélation, stockage, vérification.",
      scopeList: [
        "Backend FastAPI pour l'ingestion et la requête",
        "Persistance SQLite avec vérification locale d'intégrité",
        "Détections pour brute force SSH, activité web suspecte, scan de ports et correspondances YAML",
        "Règles de corrélation qui élèvent des alertes liées en un incident",
      ],
      architectureTitle: "Résumé d'architecture",
      architectureBody:
        "L'ordre du pipeline est fixe pour une raison précise. Les parseurs établissent d'abord le schéma d'événement. L'enrichissement ajoute ensuite le contexte IP. Les détections s'exécutent sur des champs normalisés. La corrélation travaille sur la sortie des alertes, pas sur les lignes brutes. L'intégrité est calculée à partir de ce qui a réellement été écrit en stockage.",
      architecture: [
        {
          title: "Ingestion",
          body: "L'API et l'agent local soumettent des lignes SSH, nginx et firewall sans modifier leur format d'origine.",
        },
        {
          title: "Normalisation",
          body: "Le backend extrait des champs stables comme l'IP source, le port cible, le chemin HTTP, le statut et la famille d'événement.",
        },
        {
          title: "Enrichissement",
          body: "La GeoIP, les données de blacklist locale et la réputation optionnelle ajoutent du contexte avant la sévérité finale.",
        },
        {
          title: "Détection",
          body: "Les détecteurs stateful et les règles YAML évaluent des seuils, des regex et des fenêtres d'agrégation bornées.",
        },
        {
          title: "Corrélation",
          body: "Des alertes récentes peuvent être regroupées en un incident plus sévère lorsqu'elles décrivent une séquence multi-étapes depuis la même source.",
        },
        {
          title: "Stockage + vérification",
          body: "Les événements et les alertes sont écrits dans SQLite puis prolongés dans une chaîne cryptographique reproductible.",
        },
      ],
      entryPointsTitle: "Points d'entrée",
      entryPointsBody:
        "Utilisez la page des fonctionnalités pour les sous-systèmes, la page lab pour les attaques reproductibles, et les notes techniques GitHub pour le détail d'implémentation.",
    },
    features: {
      eyebrow: "Sous-systèmes",
      title: "Chemin de détection",
      intro:
        "Chaque sous-système a une responsabilité claire. Parsing, enrichissement de contexte, alerte et stockage restent séparés pour que les détections restent inspectables.",
      items: [
        {
          title: "Moteur de détection",
          body:
            "La couche de détection est composée de petits composants stateful. Chaque détecteur répond à une question opérationnelle précise au lieu d'écraser des heuristiques sans lien dans un score opaque.",
          details: [
            "Le brute force SSH utilise des fenêtres glissantes par IP source.",
            "Les détections web surveillent le débit, le ratio d'erreurs et l'accès direct à des chemins sensibles.",
            "Le scan de ports repose sur le nombre de ports distincts observés dans une fenêtre bornée.",
            "Les règles YAML étendent la logique avec regex et agrégation sans modifier le code Python.",
          ],
        },
        {
          title: "Enrichissement",
          body:
            "L'enrichissement intervient après le parsing et avant la sévérité finale pour que les détecteurs disposent de contexte sans dépendre d'appels bloquants inline.",
          details: [
            "Les vérifications de blacklist sont locales et déterministes.",
            "La GeoIP reste locale lorsqu'une base compatible MaxMind est disponible.",
            "Les requêtes AbuseIPDB sont optionnelles et mises en cache pour garder une latence bornée.",
          ],
        },
        {
          title: "Corrélation",
          body:
            "La corrélation agit sur les alertes, pas sur les logs bruts. Cette séparation garde les parseurs simples et rend l'activité multi-étapes visible dans un seul incident.",
          details: [
            "Les règles définissent les combinaisons de détecteurs attendues.",
            "Une fenêtre temporelle borne le périmètre de corrélation.",
            "Le partage d'IP source évite de fusionner des alertes sans lien.",
          ],
        },
        {
          title: "Chaîne d'intégrité",
          body:
            "Les logs et les alertes prolongent une chaîne cryptographique locale après stockage. La vérification recalcule les hashes depuis SQLite au lieu de faire confiance à un simple checksum d'écriture.",
          details: [
            "Chaque entrée contient un hash de payload, le hash précédent et les hashes des entités liées.",
            "Une modification après écriture devient visible si la chaîne ne peut plus être reproduite.",
          ],
        },
      ],
    },
    lab: {
      eyebrow: "Simulation",
      title: "Lab d'attaque",
      intro:
        "Le lab sert à démontrer que le pipeline réagit à un comportement hostile reconnaissable. Ce n'est pas une mise en scène. Vous devez pouvoir injecter du trafic, lire les logs normalisés, inspecter les alertes et vérifier l'intégrité ensuite.",
      workflowTitle: "Ce qu'il faut lancer",
      workflow: [
        {
          step: "01",
          title: "Démarrer le backend",
          body: "Lancez le service FastAPI localement pour rendre les routes d'ingestion et de requête disponibles.",
        },
        {
          step: "02",
          title: "Injecter des échecs SSH",
          body: "Envoyez plusieurs authentifications SSH ratées depuis une même source pour déclencher le détecteur de brute force.",
        },
        {
          step: "03",
          title: "Injecter du probing web",
          body: "Envoyez des requêtes vers des chemins sensibles comme `/.env` et `/wp-login.php` pour déclencher les détections web et la corrélation éventuelle.",
        },
        {
          step: "04",
          title: "Inspecter les sorties",
          body: "Interrogez `/logs`, `/alerts` et `/integrity/verify` pour confirmer parsing, alertes, corrélation et intégrité.",
        },
      ],
      observeTitle: "Ce que vous devez observer",
      observe: [
        "Les échecs SSH deviennent des événements d'authentification normalisés avant l'alerte.",
        "Les requêtes HTTP sensibles apparaissent comme des événements web typés avec IP source et statut.",
        "Les alertes détecteur restent séparées tant qu'une règle de corrélation ne les relie pas.",
        "La vérification d'intégrité reste valide après une ingestion normale.",
      ],
      commandsTitle: "Commandes",
      docsLabel: "Documentation technique",
      docsHref: "https://github.com/0xchou00/0xchou00-tool/blob/main/docs/TECHNICAL.md",
    },
    about: {
      eyebrow: "Profil",
      title: "Omar Chouhani",
      alias: "Alias : 0xchou00",
      bio:
        "Étudiant en ingénierie réseau et sécurité, avec un travail centré sur les workflows SOC, la detection engineering et l'analyse pilotée par la télémétrie.",
      role:
        "L'axe principal reste l'outillage concret : des systèmes qui ingèrent de vrais logs, exposent leur logique et peuvent être testés sans prétendre être une pile entreprise complète.",
      focusTitle: "Axes actuels",
      focus: [
        "Logique de détection orientée SOC",
        "Corrélation à partir d'alertes réelles",
        "Outils de sécurité avec chemin d'implémentation lisible",
      ],
      interestsTitle: "Intérêts",
      interests: [
        "Internals SIEM",
        "Detection engineering",
        "Sécurité réseau",
        "Construire de vrais outils au lieu de projets théoriques",
      ],
      linksTitle: "Liens",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    feedback: {
      eyebrow: "Contact",
      title: "Retour",
      intro:
        "Utilisez ce formulaire pour envoyer un retour technique, un bug, une idée de détection ou une note de déploiement. Les messages sont routés par email via Formspree vers omar.chouhani1@gmail.com.",
      fields: {
        name: "Nom (optionnel)",
        email: "Email (optionnel)",
        message: "Message",
      },
      placeholders: {
        name: "Votre nom",
        email: "vous@example.com",
        message: "Qu'avez-vous testé, qu'est-ce qui a échoué, ou que faut-il améliorer ?",
      },
      submit: "Envoyer",
      sending: "Envoi...",
      success:
        "Message envoyé. Merci d'avoir pris le temps de faire un retour concret.",
      errors: {
        messageRequired: "Un message est requis.",
        emailInvalid: "L'adresse email n'est pas valide.",
        endpointMissing:
          "Le formulaire n'est pas encore configuré. Définissez VITE_FORMSPREE_ENDPOINT avant le déploiement.",
        requestFailed:
          "L'envoi a échoué. Réessayez ou contactez-moi directement par email.",
      },
    },
    footer: {
      text: "Construit autour de détections lisibles, d'un état local et d'attaques reproductibles.",
    },
  },
};
