export const STUB_SITE_URL = 'https://stubhall.com';
export const STUB_SUBMIT_URL =
  'https://github.com/tanghui315/fable5-game-all/issues/new?template=submit-game.yml';

export interface ReceiptCardInput {
  title: string;
  author: string;
  model: string;
  tool?: string | undefined;
  turns?: number | undefined;
  durationMin?: number | undefined;
  costUsd?: number | undefined;
  evidence?: 'L1' | 'L2' | 'L3' | undefined;
  slug?: string | undefined;
  lang: 'en' | 'zh';
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeFilename(value: string): string {
  const clean = value
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return clean || 'stub-receipt';
}

function charDisplayWidth(ch: string): number {
  return /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/.test(ch) ? 2 : 1;
}

function wrapLines(text: string, maxUnits: number, maxLines: number): string[] {
  const trimmed = text.trim().replace(/\s+/g, ' ');
  if (!trimmed) return ['Untitled'];

  const lines: string[] = [];
  let current = '';
  let currentUnits = 0;

  for (const ch of trimmed) {
    const w = charDisplayWidth(ch);
    if (currentUnits + w > maxUnits && current.length > 0) {
      const lastSpace = current.lastIndexOf(' ');
      if (lastSpace > Math.floor(current.length * 0.45) && !/[\u2E80-\u9FFF]/.test(ch)) {
        const line = current.slice(0, lastSpace).trimEnd();
        const rest = current.slice(lastSpace + 1);
        lines.push(line);
        current = rest + ch;
        currentUnits = [...current].reduce((acc, c) => acc + charDisplayWidth(c), 0);
      } else {
        lines.push(current.trimEnd());
        current = ch === ' ' ? '' : ch;
        currentUnits = ch === ' ' ? 0 : w;
      }
      if (lines.length === maxLines) {
        const last = lines[maxLines - 1] ?? '';
        lines[maxLines - 1] = last.length > 1 ? `${last.slice(0, -1)}…` : `${last}…`;
        return lines;
      }
    } else {
      current += ch;
      currentUnits += w;
    }
  }

  if (current.trim().length > 0 && lines.length < maxLines) {
    lines.push(current.trimEnd());
  }
  return lines;
}

function formatDurationLabel(minutes: number, lang: 'en' | 'zh'): string {
  const formatted = Number.isInteger(minutes) ? String(minutes) : minutes.toFixed(1);
  return lang === 'zh' ? `${formatted} 分钟` : `${formatted} min`;
}

export function receiptTargetUrl(input: Pick<ReceiptCardInput, 'lang' | 'slug'>): string {
  const prefix = input.lang === 'zh' ? '/zh' : '';
  if (input.slug && input.slug.trim() !== '') {
    return `${STUB_SITE_URL}${prefix}/g/${input.slug.trim()}/`;
  }
  return `${STUB_SITE_URL}${prefix}/receipts/#maker`;
}

/**
 * Generates a pure, self-contained 1200x675 SVG following Stub's "Night box office"
 * aesthetic. Zero <script>, <foreignObject>, or external URLs so canvas export stays
 * untainted under strict CSP (`img-src 'self' https: data:`).
 */
export function buildReceiptCardSvg(input: ReceiptCardInput): string {
  const isZh = input.lang === 'zh';
  const sansStack = isZh
    ? "'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', system-ui, -apple-system, sans-serif"
    : "system-ui, -apple-system, 'Segoe UI', sans-serif";
  const monoStack = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

  const titleText = input.title.trim() || (isZh ? '未命名 AI 作品' : 'Untitled AI Game');
  const authorText = input.author.trim() || (isZh ? '匿名创作者' : 'Community creator');
  const modelText = input.model.trim() || 'fable-5.2';
  const evidence = input.evidence;

  const eyebrow = isZh ? 'STUB 票根 · AI 游戏生成小票' : 'STUB · AI GAME GENERATION RECEIPT';
  const byLine = isZh ? `作者 ${authorText}` : `By ${authorText}`;
  const titleLines = wrapLines(titleText, 24, 2);
  const titleFontSize = titleLines.length > 1 ? 46 : 54;
  const titleLineHeight = titleLines.length > 1 ? 58 : 64;

  const evidenceLabels: Record<'L1' | 'L2' | 'L3', string> = isZh
    ? {
        L1: 'L1 作者自述',
        L2: 'L2 可查痕迹',
        L3: 'L3 公开过程',
      }
    : {
        L1: 'L1 Author statement',
        L2: 'L2 Checkable traces',
        L3: 'L3 Published process',
      };

  const evidenceDotsCount = evidence === 'L3' ? 3 : evidence === 'L2' ? 2 : evidence === 'L1' ? 1 : 0;
  const evidenceDotsSvg =
    evidenceDotsCount > 0
      ? [0, 1, 2]
          .slice(0, evidenceDotsCount)
          .map(
            (idx) =>
              `<circle cx="${78 + idx * 14}" cy="442" r="4.5" fill="#8C9BFF"/>`,
          )
          .join('') +
        `<text x="${78 + evidenceDotsCount * 14 + 8}" y="447" fill="#D9D5DF" font-family="${monoStack}" font-size="16" font-weight="600">${escapeXml(evidenceLabels[evidence!])}</text>`
      : '';

  const rows: Array<{ label: string; value: string }> = [
    { label: isZh ? '生成模型' : 'Model', value: modelText },
  ];
  if (input.tool && input.tool.trim() !== '') {
    rows.push({ label: isZh ? '制作工具' : 'Tool', value: input.tool.trim() });
  }
  if (input.turns !== undefined && Number.isFinite(input.turns)) {
    rows.push({
      label: isZh ? '交互轮数' : 'Turns',
      value: isZh ? `${Math.round(input.turns)} 轮` : `${Math.round(input.turns)}`,
    });
  }
  if (input.durationMin !== undefined && Number.isFinite(input.durationMin)) {
    rows.push({
      label: isZh ? '制作耗时' : 'Build time',
      value: formatDurationLabel(input.durationMin, input.lang),
    });
  }

  const rowSvg = rows
    .slice(0, 4)
    .map((row, idx) => {
      const y = 264 + idx * 44;
      return [
        `<text x="716" y="${y}" fill="#6E6979" font-family="${sansStack}" font-size="18">${escapeXml(row.label)}</text>`,
        `<text x="1084" y="${y}" text-anchor="end" fill="#1D1B22" font-family="${monoStack}" font-size="19" font-weight="600">${escapeXml(row.value.slice(0, 22))}</text>`,
      ].join('');
    })
    .join('');

  const hasCost = input.costUsd !== undefined && Number.isFinite(input.costUsd);
  const totalLabel = isZh ? '合计（API 折算）' : 'TOTAL (API-EQ)';
  const totalValue = hasCost ? `$${input.costUsd!.toFixed(2)}` : isZh ? '公开制作记录' : 'OPEN RECEIPT';
  const totalValueSize = hasCost ? 42 : 24;

  const targetDisplay = receiptTargetUrl(input).replace(/^https?:\/\//, '');

  // Perforated paper ticket geometry on the right half: x=680..1120 (width 440), y=72..603 (height 531)
  // Semi-circular side notches at y=425 (r=13) match Receipt.astro's ticket silhouette.
  const ticketPath = [
    'M 696 72',
    'H 1104',
    'A 16 16 0 0 1 1120 88',
    'V 412',
    'A 13 13 0 0 0 1120 438',
    'V 587',
    'A 16 16 0 0 1 1104 603',
    'H 696',
    'A 16 16 0 0 1 680 587',
    'V 438',
    'A 13 13 0 0 0 680 412',
    'V 88',
    'A 16 16 0 0 1 696 72',
    'Z',
  ].join(' ');

  const titleSvg = titleLines
    .map((line, idx) => {
      const y = 262 + idx * titleLineHeight;
      return `<text x="72" y="${y}" fill="#FFFDF7" font-family="${sansStack}" font-size="${titleFontSize}" font-weight="800" letter-spacing="-0.02em">${escapeXml(line)}</text>`;
    })
    .join('');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="${escapeXml(`${titleText} - ${eyebrow}`)}">`,
    `<title>${escapeXml(`${titleText} · ${modelText}`)}</title>`,
    `<rect width="1200" height="675" fill="#111016"/>`,
    `<rect x="24" y="24" width="1152" height="627" rx="20" fill="#16151D" stroke="#2D2B36" stroke-width="1.5"/>`,
    // Stub ticket mark + eyebrow
    `<g transform="translate(72, 74)">`,
    `<path fill="#8C9BFF" fill-rule="evenodd" d="M10 4H37A4.5 4.5 0 0 0 46 4H52L58 8L52 12L58 16L52 20L58 24L52 28L58 32L52 36H46A4.5 4.5 0 0 0 37 36H10A6 6 0 0 1 4 30V10A6 6 0 0 1 10 4ZM15 12.5L28 20L15 27.5ZM40.5 12h2v3.5h-2ZM40.5 18.25h2v3.5h-2ZM40.5 24.5h2v3.5h-2Z"/>`,
    `</g>`,
    `<text x="148" y="101" fill="#9A96A3" font-family="${monoStack}" font-size="16" font-weight="600" letter-spacing="0.06em">${escapeXml(eyebrow)}</text>`,
    // Title & author
    titleSvg,
    `<text x="72" y="${titleLines.length > 1 ? 378 : 344}" fill="#9A96A3" font-family="${sansStack}" font-size="24" font-weight="500">${escapeXml(byLine)}</text>`,
    evidenceDotsSvg,
    // Footer URL badge on dark side
    `<rect x="72" y="534" width="532" height="58" rx="12" fill="#1A1920" stroke="#2F2D39" stroke-width="1"/>`,
    `<text x="94" y="570" fill="#8C9BFF" font-family="${monoStack}" font-size="17" font-weight="600">${escapeXml(targetDisplay.slice(0, 48))}</text>`,
    // Right paper ticket
    `<path d="${ticketPath}" fill="#F1ECE1"/>`,
    `<text x="716" y="130" fill="#1D1B22" font-family="${sansStack}" font-size="20" font-weight="900" letter-spacing="0.06em">ADMIT ONE</text>`,
    `<text x="1084" y="130" text-anchor="end" fill="#6E6979" font-family="${monoStack}" font-size="17" font-weight="600">${escapeXml(modelText.slice(0, 22))}</text>`,
    `<text x="716" y="176" fill="#4A4553" font-family="${monoStack}" font-size="15">${escapeXml(isZh ? '生成小票存根 · STUB RECEIPT' : 'STUB GENERATION ARCHIVE')}</text>`,
    `<line x1="696" y1="208" x2="1104" y2="208" stroke="#C5BEB2" stroke-width="2" stroke-dasharray="7 7"/>`,
    rowSvg,
    `<line x1="696" y1="425" x2="1104" y2="425" stroke="#C5BEB2" stroke-width="2" stroke-dasharray="7 7"/>`,
    `<text x="716" y="482" fill="#6E6979" font-family="${sansStack}" font-size="18" font-weight="600">${escapeXml(totalLabel)}</text>`,
    `<text x="1084" y="544" text-anchor="end" fill="#1D1B22" font-family="${monoStack}" font-size="${totalValueSize}" font-weight="700">${escapeXml(totalValue)}</text>`,
    `</svg>`,
  ].join('');
}

export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export async function exportReceiptCardPng(svg: string, filenameBase: string): Promise<boolean> {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  const dataUri = svgToDataUri(svg);
  const safeName = `${sanitizeFilename(filenameBase)}-receipt.png`;

  return new Promise<boolean>((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 675;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(false);
          return;
        }
        ctx.drawImage(img, 0, 0, 1200, 675);

        const triggerDownload = (href: string, revoke?: () => void) => {
          const link = document.createElement('a');
          link.href = href;
          link.download = safeName;
          document.body.appendChild(link);
          link.click();
          link.remove();
          if (revoke) window.setTimeout(revoke, 1000);
          resolve(true);
        };

        if (typeof canvas.toBlob === 'function') {
          canvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              triggerDownload(url, () => URL.revokeObjectURL(url));
            } else {
              triggerDownload(canvas.toDataURL('image/png'));
            }
          }, 'image/png');
        } else {
          triggerDownload(canvas.toDataURL('image/png'));
        }
      } catch {
        resolve(false);
      }
    };
    img.onerror = () => resolve(false);
    img.src = dataUri;
  });
}

export function buildReceiptMarkdown(input: ReceiptCardInput): string {
  const isZh = input.lang === 'zh';
  const title = input.title.trim() || (isZh ? '未命名 AI 作品' : 'Untitled AI Game');
  const model = input.model.trim() || 'fable-5.2';
  const targetUrl = receiptTargetUrl(input);
  const badgeImg = `${STUB_SITE_URL}/badge/${isZh ? 'play-on-stub-zh.svg' : 'play-on-stub.svg'}`;
  const badgeAlt = isZh ? '在票根试玩 · Stub' : 'Play on Stub';

  const parts: string[] = [
    `**${isZh ? '模型' : 'Model'}**: \`${model}\``,
  ];
  if (input.tool && input.tool.trim() !== '') {
    parts.push(`**${isZh ? '工具' : 'Tool'}**: ${input.tool.trim()}`);
  }
  if (input.turns !== undefined && Number.isFinite(input.turns)) {
    parts.push(
      isZh ? `**轮数**: ${Math.round(input.turns)}` : `**Turns**: ${Math.round(input.turns)}`,
    );
  }
  if (input.durationMin !== undefined && Number.isFinite(input.durationMin)) {
    parts.push(
      isZh
        ? `**耗时**: ${formatDurationLabel(input.durationMin, 'zh')}`
        : `**Time**: ${formatDurationLabel(input.durationMin, 'en')}`,
    );
  }
  if (input.costUsd !== undefined && Number.isFinite(input.costUsd)) {
    parts.push(
      isZh
        ? `**API 折算**: $${input.costUsd.toFixed(2)}`
        : `**API Cost**: $${input.costUsd.toFixed(2)}`,
    );
  }

  const lines = [
    `> **${title}** — ${parts.join(' · ')}`,
    input.slug
      ? `[![${badgeAlt}](${badgeImg})](${targetUrl})`
      : isZh
        ? `[生成同款 AI 游戏小票 · Stub](${targetUrl})`
        : `[Create your AI game receipt · Stub](${targetUrl})`,
  ];
  return lines.join('\n\n');
}

export function buildPrefilledSubmitUrl(input: ReceiptCardInput): string {
  const url = new URL(STUB_SUBMIT_URL);
  const title = input.title.trim();
  if (title) url.searchParams.set('title', `[Submit] ${title}`);
  if (input.model.trim()) url.searchParams.set('model', input.model.trim());
  return url.toString();
}
