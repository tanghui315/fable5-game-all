import type { Author, Duel } from '@fable5/schema';
import {
  GITHUB_REPO,
  SITE_URL,
  X_URL,
  authorName,
  gameSummary,
  gameTitle,
  hasCoverArt,
  type GameView,
} from './data';
import { modelDisplayName } from './models.mjs';
import {
  HTML_LANG,
  authorPath,
  comparePath,
  duelDetailPath,
  duelsPath,
  gamePath,
  genreLabel,
  localePath,
  modelPath,
  otherLang,
  t,
  tagLabel,
  type Lang,
} from '../i18n';

export type JsonLdObject = Record<string, unknown>;

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function ogImageForGame(view: GameView, lang: Lang): string {
  if (hasCoverArt(view) && view.coverUrl.startsWith('/media/')) {
    return `${SITE_URL}/og/${view.game.slug}.jpg`;
  }
  return `${SITE_URL}${lang === 'zh' ? '/og-default-zh.jpg' : '/og-default-en.jpg'}`;
}

function authorSameAs(author: Author | null): string[] {
  if (!author) return [];
  const links: string[] = [];
  if (author.github) links.push(`https://github.com/${author.github}`);
  if (author.x) links.push(`https://x.com/${author.x}`);
  if (author.website) links.push(author.website);
  return links;
}

function itemListElements(lang: Lang, games: GameView[], limit = 20): JsonLdObject[] {
  return games.slice(0, limit).map((view, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `${SITE_URL}${localePath(lang, gamePath(view.game.slug))}`,
    name: gameTitle(view, lang),
  }));
}

export function homeJsonLd(lang: Lang, games: GameView[]): JsonLdObject[] {
  const homeUrl = `${SITE_URL}${localePath(lang, '/')}`;
  const searchTemplate = `${SITE_URL}${localePath(lang, '/search/')}?q={search_term_string}`;
  const orgId = `${SITE_URL}/#organization`;
  const orgDescription =
    lang === 'zh'
      ? '票根（Stub / stubhall.com）是一个非官方社区 AI 网页游戏收录站点（涵盖 Claude Opus 5.6、Fable 5.2、GPT-6.3 Astra、Gemini 4 等），附带生成小票与同题模型擂台；与 Anthropic、OpenAI 及 StubHub 无关。'
      : 'Stub (stubhall.com) is an unofficial community directory of playable browser games made with AI models (Claude Opus 5.6, Fable 5.2, GPT-6.3 Astra, Gemini 4 & more), featuring generation receipts and same-prompt duels — not affiliated with Anthropic, OpenAI, or StubHub.';

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${homeUrl}#website`,
      name: t(lang, 'site.name'),
      alternateName: ['Stub', '票根', 'stubhall.com'],
      url: homeUrl,
      inLanguage: HTML_LANG[lang],
      publisher: { '@id': orgId },
      potentialAction: {
        '@type': 'SearchAction',
        target: searchTemplate,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': orgId,
      name: 'Stub',
      alternateName: ['票根', 'stubhall.com'],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/og-default-en.jpg`,
      description: orgDescription,
      sameAs: [GITHUB_REPO, X_URL],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t(lang, 'home.heading'),
      numberOfItems: Math.min(games.length, 20),
      itemListElement: itemListElements(lang, games, 20),
    },
  ];
}

export function gameJsonLd(
  lang: Lang,
  view: GameView,
  hasModelPage: boolean,
): JsonLdObject[] {
  const { game } = view;
  const title = gameTitle(view, lang);
  const altTitle = gameTitle(view, otherLang(lang));
  const summary = gameSummary(view, lang);
  const url = `${SITE_URL}${localePath(lang, gamePath(game.slug))}`;
  const sameAs = authorSameAs(view.author);

  const authorObject: JsonLdObject = {
    '@type': 'Person',
    name: authorName(view),
  };
  if (view.author) {
    authorObject.url = `${SITE_URL}${localePath(lang, authorPath(view.author.id))}`;
  }
  if (sameAs.length > 0) {
    authorObject.sameAs = sameAs;
  }

  const playMode = game.tags.includes('multiplayer')
    ? game.tags.includes('single-player')
      ? ['SinglePlayer', 'MultiPlayer']
      : 'MultiPlayer'
    : 'SinglePlayer';

  const videoGame: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: title,
    ...(altTitle && altTitle !== title ? { alternateName: altTitle } : {}),
    description: summary,
    url,
    image: ogImageForGame(view, lang),
    genre: genreLabel(lang, game.genre),
    ...(game.tags.length > 0
      ? { keywords: game.tags.map((tag) => tagLabel(lang, tag)).join(', ') }
      : {}),
    applicationCategory: 'Game',
    operatingSystem: 'Web Browser',
    gamePlatform: 'Web Browser',
    playMode,
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    datePublished: view.date,
    inLanguage: HTML_LANG[lang],
    author: authorObject,
    ...(game.repo?.url ? { codeRepository: game.repo.url } : {}),
  };

  const crumbs = [
    { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
  ];
  if (hasModelPage) {
    crumbs.push({
      name: modelDisplayName(game.model.name),
      url: `${SITE_URL}${localePath(lang, modelPath(game.model.name))}`,
    });
  }
  crumbs.push({ name: title, url });

  return [videoGame, breadcrumbJsonLd(crumbs)];
}

export function authorJsonLd(lang: Lang, author: Author, games: GameView[]): JsonLdObject[] {
  const url = `${SITE_URL}${localePath(lang, authorPath(author.id))}`;
  const sameAs = authorSameAs(author);
  const person: JsonLdObject = {
    '@type': 'Person',
    name: author.name,
    url,
    ...(author.avatar ? { image: author.avatar } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url,
      name: author.name,
      inLanguage: HTML_LANG[lang],
      mainEntity: person,
    },
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: author.name, url },
    ]),
  ];
}

export function aboutJsonLd(lang: Lang): JsonLdObject[] {
  const url = `${SITE_URL}${localePath(lang, '/about/')}`;
  const criteriaAnswer = [
    t(lang, 'about.criteria1'),
    t(lang, 'about.criteria2'),
    t(lang, 'about.criteria3'),
    t(lang, 'about.criteria4'),
    t(lang, 'about.criteria5'),
  ].join(' ');
  const evidenceAnswer = [
    t(lang, 'about.evidenceIntro'),
    `L1: ${t(lang, 'about.evidenceL1')}`,
    `L2: ${t(lang, 'about.evidenceL2')}`,
    `L3: ${t(lang, 'about.evidenceL3')}`,
  ].join(' ');

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      url,
      name: t(lang, 'about.title'),
      description: t(lang, 'about.description'),
      inLanguage: HTML_LANG[lang],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: HTML_LANG[lang],
      mainEntity: [
        {
          '@type': 'Question',
          name: t(lang, 'about.faqWhatQ'),
          acceptedAnswer: { '@type': 'Answer', text: t(lang, 'about.lede') },
        },
        {
          '@type': 'Question',
          name: t(lang, 'about.criteriaTitle'),
          acceptedAnswer: { '@type': 'Answer', text: criteriaAnswer },
        },
        {
          '@type': 'Question',
          name: t(lang, 'about.evidenceTitle'),
          acceptedAnswer: { '@type': 'Answer', text: evidenceAnswer },
        },
        {
          '@type': 'Question',
          name: t(lang, 'about.receiptTitle'),
          acceptedAnswer: { '@type': 'Answer', text: t(lang, 'about.receiptBody') },
        },
      ],
    },
  ];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function faqJsonLd(lang: Lang, faqs: FaqEntry[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: HTML_LANG[lang],
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function collectionJsonLd(
  lang: Lang,
  opts: {
    title: string;
    description: string;
    url: string;
    breadcrumbName: string;
    games: GameView[];
    faqs?: FaqEntry[];
  },
): JsonLdObject[] {
  const blocks: JsonLdObject[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: opts.url,
      name: opts.title,
      description: opts.description,
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: opts.games.length,
        itemListElement: itemListElements(lang, opts.games, 30),
      },
    },
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: opts.breadcrumbName, url: opts.url },
    ]),
  ];
  if (opts.faqs && opts.faqs.length > 0) {
    blocks.push(faqJsonLd(lang, opts.faqs));
  }
  return blocks;
}

export function receiptsJsonLd(
  lang: Lang,
  url: string,
  description: string,
  games: GameView[],
): JsonLdObject[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url,
      name: t(lang, 'receipts.title'),
      description,
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: games.length,
        itemListElement: itemListElements(lang, games, 30),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: t(lang, 'receipts.title'),
      description,
      url,
      inLanguage: HTML_LANG[lang],
      license: 'https://opensource.org/licenses/MIT',
      creator: {
        '@type': 'Organization',
        name: 'Stub',
        url: `${SITE_URL}/`,
      },
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/catalog.json`,
        },
      ],
    },
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'receipts.title'), url },
    ]),
  ];
}

export function duelsJsonLd(
  lang: Lang,
  url: string,
  description: string,
  duels: Duel[],
): JsonLdObject[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url,
      name: t(lang, 'duels.title'),
      description,
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: duels.length,
        itemListElement: duels.map((duel, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}${localePath(lang, duelDetailPath(duel.id))}`,
          name: duel.title[lang] || duel.title.en,
        })),
      },
    },
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'duels.title'), url },
    ]),
  ];
}

export function duelDetailJsonLd(
  lang: Lang,
  duel: Duel,
  url: string,
  description: string,
): JsonLdObject[] {
  const title = duel.title[lang] || duel.title.en;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url,
      name: title,
      description,
      datePublished: duel.date,
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: duel.contenders.length,
        itemListElement: duel.contenders.map((contender, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `${contender.model} — ${contender.title[lang] || contender.title.en}`,
          url: contender.play_url,
        })),
      },
    },
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'duels.title'), url: `${SITE_URL}${localePath(lang, duelsPath())}` },
      { name: title, url },
    ]),
  ];
}

export function compareJsonLd(
  lang: Lang,
  opts: {
    slug: string;
    title: string;
    description: string;
    modelAName: string;
    modelBName: string;
    duels: Duel[];
    faqs: FaqEntry[];
  },
): JsonLdObject[] {
  const url = `${SITE_URL}${localePath(lang, comparePath(opts.slug))}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url,
      name: opts.title,
      description: opts.description,
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: opts.duels.length,
        itemListElement: opts.duels.map((duel, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}${localePath(lang, duelDetailPath(duel.id))}`,
          name: duel.title[lang] || duel.title.en,
        })),
      },
    },
    faqJsonLd(lang, opts.faqs),
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'duels.title'), url: `${SITE_URL}${localePath(lang, duelsPath())}` },
      { name: `${opts.modelAName} vs ${opts.modelBName}`, url },
    ]),
  ];
}

export function leaderboardJsonLd(
  lang: Lang,
  opts: {
    title: string;
    description: string;
    url: string;
    topGames: GameView[];
    faqs: FaqEntry[];
  },
): JsonLdObject[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: opts.url,
      name: opts.title,
      description: opts.description,
      inLanguage: HTML_LANG[lang],
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: Math.min(opts.topGames.length, 20),
        itemListElement: itemListElements(lang, opts.topGames, 20),
      },
    },
    faqJsonLd(lang, opts.faqs),
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'header.leaderboard'), url: opts.url },
    ]),
  ];
}

export function arenaJsonLd(
  lang: Lang,
  opts: {
    title: string;
    description: string;
    url: string;
    matchupCount: number;
    faqs: FaqEntry[];
  },
): JsonLdObject[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: opts.url,
      name: opts.title,
      description: opts.description,
      inLanguage: HTML_LANG[lang],
      numberOfItems: opts.matchupCount,
    },
    faqJsonLd(lang, opts.faqs),
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'duels.title'), url: `${SITE_URL}${localePath(lang, duelsPath())}` },
      { name: t(lang, 'arena.title'), url: opts.url },
    ]),
  ];
}

export function reportJsonLd(
  lang: Lang,
  opts: {
    title: string;
    description: string;
    url: string;
    dateModified: string;
    faqs: FaqEntry[];
  },
): JsonLdObject[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: opts.title,
      description: opts.description,
      url: opts.url,
      dateModified: opts.dateModified,
      datePublished: '2026-12-30',
      inLanguage: HTML_LANG[lang],
      author: {
        '@type': 'Organization',
        name: 'Stub',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Stub',
        url: `${SITE_URL}/`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: opts.title,
      description: opts.description,
      url: opts.url,
      inLanguage: HTML_LANG[lang],
      license: 'https://opensource.org/licenses/MIT',
      creator: {
        '@type': 'Organization',
        name: 'Stub',
        url: `${SITE_URL}/`,
      },
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/catalog.json`,
        },
      ],
    },
    faqJsonLd(lang, opts.faqs),
    breadcrumbJsonLd([
      { name: t(lang, 'breadcrumb.home'), url: `${SITE_URL}${localePath(lang, '/')}` },
      { name: t(lang, 'report.title'), url: opts.url },
    ]),
  ];
}
