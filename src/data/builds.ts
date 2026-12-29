export interface BuildLink {
  label: string;
  href: string;
  id: string;
  primary?: boolean;
}

export interface BuildItem {
  id: string;
  title: string;
  category: string;
  goal: string;
  links: BuildLink[];
}

export const builds: BuildItem[] = [
  {
    id: 'ai-power-atlas',
    title: 'AI Power Atlas',
    category: 'Data Atlas · World Map',
    goal: 'Live observatory tracking global AI adoption, compute campuses, energy grids, chip supply chains, and stack trends across countries.',
    links: [
      {
        label: 'Live Atlas',
        href: 'https://amir-h-rassafi.github.io/ai-power-atlas/',
        id: 'build_ai_power_atlas_live',
        primary: true
      },
      {
        label: 'GitHub',
        href: 'https://github.com/amir-h-rassafi/ai-power-atlas',
        id: 'build_ai_power_atlas_github'
      }
    ]
  },
  {
    id: 'frontier-rss-reader',
    title: 'Frontier AI Feed Reader',
    category: 'Chrome Extension',
    goal: 'Follow 17 frontier AI labs and engineering blogs sorted into seven layers across Chrome New Tab and Side Panel—zero dependencies, zero tracking.',
    links: [
      {
        label: 'Install',
        href: 'https://chromewebstore.google.com/detail/frontier-ai-feed-reader/fahecahilojnminbenmjifpaopiofghk',
        id: 'build_frontier_rss_cws',
        primary: true
      },
      {
        label: 'GitHub',
        href: 'https://github.com/amir-h-rassafi/frontier-rss-reader',
        id: 'build_frontier_rss_github'
      }
    ]
  },
  {
    id: 'threadwise',
    title: 'Threadwise',
    category: 'Rust · CLI',
    goal: 'Offline session advisor for CLI coding agents that inspects local transcripts and tells you whether to stay, resume, or fork.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/amir-h-rassafi/threadwise',
        id: 'build_threadwise_github'
      }
    ]
  },
  {
    id: 'ratelimiter-simulator',
    title: 'Rate Limiter Simulator',
    category: 'JavaScript · Systems',
    goal: 'Interactive browser simulator for traffic bursts, sliding-window rate limits, queue pressure, and HTTP 429/503 behavior.',
    links: [
      {
        label: 'Live Demo',
        href: 'https://ratelimiter-simulator.amir-rassafi.workers.dev/',
        id: 'build_ratelimit_demo',
        primary: true
      },
      {
        label: 'GitHub',
        href: 'https://github.com/amir-h-rassafi/ratelimiter-simulator',
        id: 'build_ratelimit_github'
      }
    ]
  },
  {
    id: 'light-weight-persian-stt',
    title: 'Lightweight Persian STT',
    category: 'Python · Speech AI',
    goal: 'Real-time browser-local Persian speech-to-text captions powered by AmirHybrid v2 with optional speaker tracking.',
    links: [
      {
        label: 'Live Studio',
        href: 'https://stt.rassafi.com',
        id: 'build_persian_stt_demo',
        primary: true
      },
      {
        label: 'GitHub',
        href: 'https://github.com/amir-h-rassafi/light-weight-persian-stt',
        id: 'build_persian_stt_github'
      }
    ]
  }
];
