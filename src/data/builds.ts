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
  status?: string;
  summary: string;
  highlights?: string[];
  icon?: string;
  image?: string;
  imageAlt?: string;
  links: BuildLink[];
}

export const featuredBuild: BuildItem = {
  id: 'frontier-rss-reader',
  title: 'Frontier AI Feed Reader',
  category: 'Chrome Extension · Manifest V3',
  status: 'Open Source · MIT',
  summary:
    'A minimal, zero-dependency RSS and Atom reader that brings 10 frontier AI research labs and engineering blogs into one clean popup—with live title search, color-coded source filters, 30-minute local caching, automatic light/dark themes, and OPML export.',
  highlights: ['Zero dependencies', '10 curated AI feeds', '30m local cache', 'OPML 2.0 export'],
  icon: '/projects/frontier-rss-reader-icon.png',
  image: '/projects/frontier-rss-reader-showcase.png',
  imageAlt: 'Frontier AI Feed Reader Chrome extension shown in light and dark mode',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/amir-h-rassafi/frontier-rss-reader',
      id: 'build_frontier_rss_github',
      primary: true
    },
    {
      label: 'OPML Export',
      href: 'https://github.com/amir-h-rassafi/frontier-rss-reader/blob/main/frontier-ai.opml',
      id: 'build_frontier_rss_opml'
    },
    {
      label: 'Chrome Web Store',
      href: 'https://chromewebstore.google.com/detail/fahecahilojnminbenmjifpaopiofghk',
      id: 'build_frontier_rss_cws'
    }
  ]
};

export const otherBuilds: BuildItem[] = [
  {
    id: 'threadwise',
    title: 'Threadwise',
    category: 'Rust · CLI',
    summary:
      'Local session advisor for CLI coding agents (tw) that inspects transcripts offline and tells you whether to stay, resume, or fork a focused session.',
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
    category: 'JavaScript · Distributed Systems',
    summary:
      'Interactive browser simulator for traffic bursts, sliding-window rate limits, queue pressure, backend latency, and HTTP 429/503 behavior.',
    links: [
      {
        label: 'Live Demo',
        href: 'https://ratelimiter-simulator.amir-rassafi.workers.dev/',
        id: 'build_ratelimit_demo'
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
    summary:
      'Real-time browser-local Persian speech-to-text captions powered by AmirHybrid v2 with optional speaker tracking.',
    links: [
      {
        label: 'Live Studio',
        href: 'https://stt.rassafi.com',
        id: 'build_persian_stt_demo'
      },
      {
        label: 'GitHub',
        href: 'https://github.com/amir-h-rassafi/light-weight-persian-stt',
        id: 'build_persian_stt_github'
      }
    ]
  }
];
