// Project case-study data for portfolio modals
window.PROJECTS = {
    career_hq: {
        title: 'Career HQ',
        subtitle: 'A private, local job-search operating system for Codex.',
        problem:
            'Job searching mixes sensitive personal data, repeated research, document preparation, and decisions that need a clear audit trail.',
        solution:
            'Built a local workflow that combines Codex guidance with deterministic scripts for evidence, privacy, approval, and application tracking.',
        impact: [
            'Keeps applicant data in an ignored local workspace instead of the public repository.',
            'Separates preparation from submission and requires confirmation evidence before an application is recorded as submitted.'
        ],
        stack: ['AI Automation', 'Python', 'Next.js'],
        role: 'Solo developer',
        links: {
            code: 'https://github.com/DrewLickman/Career-HQ'
        }
    },
    music_metadata_macro: {
        title: 'Music Metadata Macro',
        subtitle: 'A PowerShell utility for bulk audio-file cleanup.',
        problem:
            'Downloaded music often arrives with inconsistent filenames and incomplete metadata, and bulk edits can create difficult-to-reverse mistakes.',
        solution:
            'Built a WinForms PowerShell utility that previews filename and tag changes, supports manual edits, detects collisions, and keeps undo history for applied batches.',
        impact: [
            'Uses dry-run previews before a batch changes local files.',
            'Reports filename and metadata failures separately so a failed tag update does not repeat a completed rename.'
        ],
        stack: ['PowerShell', 'WinForms', 'Automation'],
        role: 'Solo developer',
        links: {
            code: 'https://github.com/DrewLickman/Music-Metadata-Macro'
        }
    },
    fileshrinker: {
        title: 'FileShrinker',
        subtitle: 'Compress photos and videos to fit an upload limit without sending files to a server.',
        problem: 'A video that exceeds a file size limit can take several rounds of trimming and exporting to share.',
        solution: 'I built a browser editor that lets users pick a target from 1 to 20 MB, crop photos or trim clips, and compress the result on their device.',
        impact: [
            'Checks the actual file size before enabling the download.',
            'Retries oversized videos at a lower bitrate.'
        ],
        stack: ['TypeScript', 'React', 'WebAssembly'],
        role: 'Media editor and compression pipeline development',
        links: {
            demo: 'https://fileshrinker.vercel.app/',
            demoLabel: 'Open App'
        }
    },
    aislepilot: {
        title: 'AislePilot (Demo)',
        subtitle: 'Turn a shopping list into a route through the Southaven Walmart.',
        problem: 'A shopping list written at home can send shoppers back and forth across a large store.',
        solution: 'I mapped the walkways at the Southaven Walmart and built a demo that matches items to aisles or departments and orders the stops along a route to checkout.',
        impact: [
            'Groups items at the same stop so shoppers can collect them together.',
            'Shows the route on a map or as a list of steps.'
        ],
        stack: ['JavaScript', 'Routing', 'Web'],
        role: 'Store mapping, route planning and interface development',
        links: {
            demo: 'https://aislepilot-southaven.vercel.app/'
        }
    },
    speed_reader_app: {
        title: 'Speed Reader App',
        subtitle: 'Distraction-free speed reading in the browser.',
        problem:
            'Reading long content can be slow and distracting. I wanted a simple tool that helps users focus and control pacing.',
        solution:
            'Built a fast, responsive web app that displays text in a focused reader view, with adjustable settings and a clean UX.',
        impact: [
            'Shipped a polished live demo suitable for recruiters to try immediately.',
            'Prioritized UX clarity and performance for a smooth reading experience.'
        ],
        stack: ['TypeScript', 'Vite', 'Web'],
        role: 'Solo developer',
        links: {
            demo: 'https://speed-reader-app-magicalmongoose.vercel.app/',
            code: 'https://github.com/DrewLickman/Speed-Reader-App'
        }
    },
    mtg_deck_analyzer: {
        title: 'MTG Deck Analyzer',
        subtitle: 'Commander deck analysis powered by Scryfall data.',
        problem:
            'Evaluating a Commander deck by hand is slow—mana curves, role coverage, and synergy are hard to assess at a glance.',
        solution:
            'Built a Next.js web app that imports Moxfield decklists and analyzes mana curves, color pips, card roles, synergy clusters, and upgrade suggestions using Scryfall.',
        impact: [
            'Shipped a live demo for instant deck review via Moxfield URL.',
            'Surfaces actionable insights like ramp/draw gaps and strategy groupings.'
        ],
        stack: ['Next.js', 'React', 'Interactive', 'Web'],
        role: 'Solo developer',
        links: {
            demo: 'https://mtg-deck-analyzer-magicalmongoose.vercel.app/',
            code: 'https://github.com/DrewLickman/MTG-Deck-Analyzer'
        }
    },
    bitcoin_trader: {
        title: 'Bitcoin Trader',
        subtitle: 'Private real-time decision support for Kalshi BTC markets.',
        problem:
            'Short-duration Bitcoin prediction markets move quickly, making it difficult to combine market prices, momentum indicators, and risk checks consistently.',
        solution:
            'Built a FastAPI and React dashboard that monitors Kalshi and Coinbase data, calculates technical indicators and confidence scores, and supports configurable paper-trading and manual-signal workflows.',
        impact: [
            'Consolidates live market data, technical indicators, confidence scores, and trade history in one dashboard.',
            'Supports safer strategy iteration with paper trading, manual signal review, and configurable thresholds.'
        ],
        stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Private Project'],
        role: 'Solo developer',
        links: {}
    },
    random_generator_app: {
        title: 'Random Generator App',
        subtitle: 'Coins, dice, cards, and wheels in one tool.',
        problem:
            'I wanted a single, convenient utility for common randomization tasks (games, decisions, quick testing).',
        solution:
            'Implemented multiple random generators with a consistent UI and straightforward controls for quick use.',
        impact: [
            'Created a practical tool with multiple randomization modes.',
            'Built and deployed a working demo for immediate evaluation.'
        ],
        stack: ['JavaScript', 'HTML/CSS', 'Web'],
        role: 'Solo developer',
        links: {
            demo: 'https://random-generator-app-magicalmongoose.vercel.app/',
            code: 'https://github.com/DrewLickman/Random-Generator-App'
        }
    },
    nlp_pipelines: {
        title: 'NLP Pipeline Project',
        subtitle: 'Text preprocessing and analysis pipeline.',
        problem:
            'Text data needs consistent preprocessing to be useful for downstream NLP tasks and analysis.',
        solution:
            'Created an NLP pipeline that standardizes preprocessing steps and supports analysis workflows.',
        impact: [
            'Shows practical NLP foundations and pipeline thinking.',
            'Highlights ability to structure reusable processing steps.'
        ],
        stack: ['Python', 'NLP', 'AI'],
        role: 'Solo developer',
        links: {
            code: 'https://github.com/DrewLickman/NLP/tree/main/Projects/Project_7_Pipelines'
        }
    },
    ngram_language_model: {
        title: 'N-Gram Language Model',
        subtitle: 'Shakespearean text generation using NLTK.',
        problem:
            'I wanted hands-on experience building probabilistic language models and tuning them for better output quality.',
        solution:
            'Implemented an n-gram model with NLTK and optimized for performance and accuracy on the dataset.',
        impact: [
            'Demonstrates ML/NLP fundamentals (probabilistic modeling).',
            'Focus on both correctness and runtime performance.'
        ],
        stack: ['Python', 'NLTK', 'NLP'],
        role: 'Solo developer',
        links: {
            code: 'https://github.com/DrewLickman/NLP/tree/main/Projects/Project_2_N-gram_Text_Generator'
        }
    },
    code_runner: {
        title: 'Code Runner',
        subtitle: 'Unity 2D platformer built with a 5-person team.',
        problem:
            'Deliver a complete game project with teamwork, scoped features, and solid core mechanics.',
        solution:
            'Led a 5-person team and implemented core gameplay mechanics in Unity, coordinating work and delivery.',
        impact: [
            'Team leadership experience on a shipped game project.',
            'Built core mechanics and contributed to overall delivery.'
        ],
        stack: ['Unity', 'C#', 'Game Dev'],
        role: 'Team lead / programmer',
        links: {
            code: 'https://github.com/DrewLickman/Code-Runner'
        }
    },
    magical_minigames: {
        title: 'Magical Minigames',
        subtitle: 'A web minigame suite for group party play.',
        problem:
            'For group events, it is useful to have quick, browser-based party games that are easy to launch and play together.',
        solution:
            'Built a lightweight Next.js web app with party-style games including Codenames, Spyfall, and Jeopardy.',
        impact: [
            'Provides a practical party-ready game hub that runs in the browser.',
            'Shows end-to-end delivery from concept to hosted demo with continuous iteration.'
        ],
        stack: ['Next.js', 'HTML', 'CSS', 'Interactive Entertainment'],
        role: 'Solo developer',
        links: {
            demo: 'https://magical-minigames.vercel.app/',
            code: 'https://github.com/DrewLickman/Magical-Minigames'
        }
    }
};
