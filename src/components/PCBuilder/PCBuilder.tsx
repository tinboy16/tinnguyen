import React, {useEffect, useMemo, useRef, useState} from 'react';
import {translate} from '@docusaurus/Translate';
import styles from './PCBuilder.module.css';
import {hardwareCatalog} from '../../data/hardware/catalog';
import {localizeTier} from '../../utils/hardwareLabels';
import type {
  Catalog,
  PartCategory,
  BuildSelection,
  BuildPrices,
  PriceMarket,
} from '../../data/hardware/types';
import {
  checkCompatibility,
  filterCompatible,
  getEstimatedWattage,
  getPart,
} from '../../utils/compatibility';

type Props = {
  catalog?: Catalog;
};

type RowDef = {
  key: PartCategory;
  label: string;
  subtitle: string;
  icon: string;
  required: boolean;
};

// Category labels are resolved through the active locale at render time
// (`getRows()`), keeping the component tree exactly the same.
const rowDefs: {
  key: PartCategory;
  labelId: string;
  labelMessage: string;
  subtitleId: string;
  subtitleMessage: string;
  icon: string;
  required: boolean;
}[] = [
  {key: 'cpu', labelId: 'pcBuilder.category.cpu.label', labelMessage: 'Bộ vi xử lý', subtitleId: 'pcBuilder.category.cpu.subtitle', subtitleMessage: 'CPU / Processor', icon: '/img/icons/cpu.svg', required: true},
  {key: 'motherboard', labelId: 'pcBuilder.category.motherboard.label', labelMessage: 'Bo mạch chủ', subtitleId: 'pcBuilder.category.motherboard.subtitle', subtitleMessage: 'Motherboard', icon: '/img/icons/motherboard.svg', required: true},
  {key: 'ram', labelId: 'pcBuilder.category.ram.label', labelMessage: 'Bộ nhớ RAM', subtitleId: 'pcBuilder.category.ram.subtitle', subtitleMessage: 'Memory', icon: '/img/icons/ram.svg', required: true},
  {key: 'gpu', labelId: 'pcBuilder.category.gpu.label', labelMessage: 'Card đồ họa', subtitleId: 'pcBuilder.category.gpu.subtitle', subtitleMessage: 'Graphics Card', icon: '/img/icons/gpu.svg', required: false},
  {key: 'storage', labelId: 'pcBuilder.category.storage.label', labelMessage: 'Ổ cứng', subtitleId: 'pcBuilder.category.storage.subtitle', subtitleMessage: 'Storage / SSD / HDD', icon: '/img/icons/storage.svg', required: true},
  {key: 'psu', labelId: 'pcBuilder.category.psu.label', labelMessage: 'Nguồn máy tính', subtitleId: 'pcBuilder.category.psu.subtitle', subtitleMessage: 'Power Supply', icon: '/img/icons/psu.svg', required: true},
  {key: 'cooler', labelId: 'pcBuilder.category.cooler.label', labelMessage: 'Tản nhiệt CPU', subtitleId: 'pcBuilder.category.cooler.subtitle', subtitleMessage: 'CPU Cooler', icon: '/img/icons/cooler.svg', required: true},
  {key: 'case', labelId: 'pcBuilder.category.case.label', labelMessage: 'Vỏ máy tính', subtitleId: 'pcBuilder.category.case.subtitle', subtitleMessage: 'PC Case', icon: '/img/icons/pc-case.svg', required: true},
  {key: 'caseFan', labelId: 'pcBuilder.category.caseFan.label', labelMessage: 'Quạt tản nhiệt', subtitleId: 'pcBuilder.category.caseFan.subtitle', subtitleMessage: 'Case Fans', icon: '/img/icons/case-fans.svg', required: false},
];

function getRows(): RowDef[] {
  return rowDefs.map(row => ({
    key: row.key,
    label: translate({id: row.labelId, message: row.labelMessage}),
    subtitle: translate({id: row.subtitleId, message: row.subtitleMessage}),
    icon: row.icon,
    required: row.required,
  }));
}

const money = (value: number, market: PriceMarket) =>
  new Intl.NumberFormat(market === 'VN' ? 'vi-VN' : 'en-US', {
    style: 'currency',
    currency: market === 'VN' ? 'VND' : 'USD',
    maximumFractionDigits: market === 'VN' ? 0 : 2,
  }).format(value);

const basePrice = (part: any, market: PriceMarket): number | undefined => {
  if (market === 'VN') return part?.pricing?.vn?.amount ?? part?.priceVnd;
  return part?.pricing?.intl?.amount ?? part?.priceUsd;
};

const priceMeta = (part: any, market: PriceMarket) =>
  market === 'VN' ? part?.pricing?.vn : part?.pricing?.intl;

const getBuyUrl = (part: any, market: PriceMarket): string | undefined =>
  part?.url || priceMeta(part, market)?.sourceUrl;

const getSpecs = (part: any): string[] => {
  if (!part) return [];
  const specs = [
    part.socket,
    part.chipset,
    part.memoryType,
    part.capacityGb ? `${part.capacityGb}GB` : undefined,
    part.speedMhz ? `${part.speedMhz}MHz` : undefined,
    part.vramGb ? `${part.vramGb}GB VRAM` : undefined,
    part.wattageW ? `${part.wattageW}W` : undefined,
    part.tier
      ? translate(
          {id: 'pcBuilder.spec.tier', message: 'Tier {tier}'},
          {tier: localizeTier(part.tier) ?? part.tier},
        )
      : undefined,
    part.kind,
    part.formFactor,
    part.generation,
  ];
  return specs.filter(Boolean).slice(0, 4);
};

/* ==========================================
   SEARCH HELPERS
   ========================================== */

type SearchToken = {raw: string; lower: string};

// [field, weight] — điểm càng cao càng ưu tiên
const SEARCH_FIELDS: Array<[string, number]> = [
  ['name', 5],
  ['brand', 4],
  ['socket', 3],
  ['chipset', 3],
  ['memoryType', 3],
  ['generation', 2],
  ['tier', 2],
  ['kind', 2],
  ['formFactor', 2],
  ['platform', 2],
  ['notes', 1],
];

function tokenize(query: string): SearchToken[] {
  const trimmed = query.toLowerCase().trim();
  if (!trimmed) return [];
  return trimmed.split(/\s+/).map(raw => ({raw, lower: raw}));
}

function scorePart(part: any, tokens: SearchToken[]): number {
  if (!part || tokens.length === 0) return 0;

  let total = 0;

  for (const token of tokens) {
    let best = 0;

    for (const [field, weight] of SEARCH_FIELDS) {
      const value = part[field];
      if (value == null) continue;

      const hay = String(value).toLowerCase();

      if (hay === token.lower) {
        best = Math.max(best, weight * 3);
      } else if (hay.startsWith(token.lower)) {
        best = Math.max(best, weight * 2);
      } else if (hay.includes(token.lower)) {
        best = Math.max(best, weight);
      }
    }

    // AND logic — mọi token phải match ít nhất 1 trường
    if (best === 0) return 0;
    total += best;
  }

  return total;
}

const escapeRegex = (s: string) =>
  s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function Highlight({
  text,
  tokens,
}: {
  text: string;
  tokens: SearchToken[];
}): React.ReactElement {
  if (!text || tokens.length === 0) return <>{text}</>;

  const pattern = tokens
    .map(t => escapeRegex(t.raw))
    .sort((a, b) => b.length - a.length)
    .join('|');

  const regex = new RegExp(`(${pattern})`, 'gi');
  const segments = text.split(regex);

  return (
    <>
      {segments.map((segment, i) => {
        const isMatch = tokens.some(t => t.lower === segment.toLowerCase());
        return isMatch ? (
          <mark key={i} className={styles.searchHighlight}>
            {segment}
          </mark>
        ) : (
          <React.Fragment key={i}>{segment}</React.Fragment>
        );
      })}
    </>
  );
}

function HardwareIcon({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

/* ==========================================
   PART COMBOBOX — searchable dropdown
   ========================================== */

function PartCombobox({
  value,
  options,
  onChange,
  compatibleIds,
  label,
}: {
  value: string;
  options: any[];
  onChange: (id: string) => void;
  compatibleIds: Set<string>;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const selected = options.find(o => o.id === value);
  const tokens = useMemo(() => tokenize(query), [query]);

  const filtered = useMemo(() => {
    if (!query.trim()) return options;
    return options
      .map(part => ({part, score: scorePart(part, tokens)}))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(x => x.part);
  }, [options, query, tokens]);

  // Click ngoài → đóng
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Mở → reset + focus input
  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // Giữ item active trong view
  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.children[activeIdx] as HTMLElement | undefined;
    el?.scrollIntoView({block: 'nearest'});
  }, [activeIdx, open]);

  const select = (id: string) => {
    onChange(id);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = filtered[activeIdx];
      if (item && compatibleIds.has(item.id)) {
        select(item.id);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div className={styles.combobox} ref={wrapRef}>
      <button
        type="button"
        className={styles.comboboxTrigger}
        onClick={() => setOpen(o => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {selected ? (
          <span className={styles.comboboxValue}>
            <strong>{selected.brand}</strong> {selected.name}
            {selected.socket && (
              <span className={styles.comboboxMeta}>· {selected.socket}</span>
            )}
            {selected.memoryType && (
              <span className={styles.comboboxMeta}>
                · {selected.memoryType}
              </span>
            )}
          </span>
        ) : (
          <span className={styles.comboboxPlaceholder}>
            ＋{' '}
            {translate(
              {id: 'pcBuilder.combobox.select', message: 'Chọn {label}'},
              {label},
            )}
          </span>
        )}
        <span className={styles.comboboxArrow} aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div className={styles.comboboxPanel} onKeyDown={onKeyDown}>
          <div className={styles.comboboxSearch}>
            <span className={styles.comboboxSearchIcon} aria-hidden="true">
              ⌕
            </span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setActiveIdx(0);
              }}
              placeholder={translate(
                {
                  id: 'pcBuilder.combobox.searchPlaceholder',
                  message: 'Tìm trong {label}...',
                },
                {label},
              )}
              aria-label={translate(
                {id: 'pcBuilder.combobox.searchAria', message: 'Tìm {label}'},
                {label},
              )}
            />
            {query && (
              <button
                type="button"
                className={styles.comboboxClear}
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={translate({
                  id: 'pcBuilder.combobox.clearSearch',
                  message: 'Xóa tìm kiếm',
                })}
              >
                ×
              </button>
            )}
          </div>

          <div className={styles.comboboxList} role="listbox" ref={listRef}>
            {filtered.length === 0 ? (
              <div className={styles.comboboxEmpty}>
                {translate(
                  {
                    id: 'pcBuilder.combobox.empty',
                    message: 'Không tìm thấy "{query}" trong {label}',
                  },
                  {query, label},
                )}
              </div>
            ) : (
              filtered.slice(0, 80).map((part, idx) => {
                const compatible = compatibleIds.has(part.id);
                const isSelected = part.id === value;
                const isActive = idx === activeIdx;

                return (
                  <button
                    key={part.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={!compatible}
                    className={[
                      styles.comboboxItem,
                      isActive && styles.comboboxItemActive,
                      isSelected && styles.comboboxItemSelected,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => select(part.id)}
                    onMouseEnter={() => setActiveIdx(idx)}
                  >
                    <span className={styles.comboboxItemMain}>
                      <Highlight
                        text={[part.brand, part.name]
                          .filter(Boolean)
                          .join(' ')}
                        tokens={tokens}
                      />
                    </span>
                    <span className={styles.comboboxItemMeta}>
                      {part.socket && <span>{part.socket}</span>}
                      {part.memoryType && <span>{part.memoryType}</span>}
                      {part.wattageW && <span>{part.wattageW}W</span>}
                      {part.capacityGb && <span>{part.capacityGb}GB</span>}
                      {part.vramGb && <span>{part.vramGb}GB VRAM</span>}
                      {!compatible && (
                        <span className={styles.comboboxItemDisabled}>
                          {translate({
                            id: 'pcBuilder.combobox.incompatible',
                            message: 'Không tương thích',
                          })}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {filtered.length > 80 && (
            <div className={styles.comboboxFooter}>
              {translate(
                {
                  id: 'pcBuilder.combobox.limit',
                  message: 'Hiển thị 80 / {total} — gõ thêm để thu hẹp',
                },
                {total: filtered.length},
              )}
            </div>
          )}

          {value && (
            <div className={styles.comboboxFooter}>
              <button
                type="button"
                className={styles.comboboxClearBtn}
                onClick={() => {
                  onChange('');
                  setOpen(false);
                }}
              >
                ✕{' '}
                {translate({
                  id: 'pcBuilder.combobox.clearSelection',
                  message: 'Bỏ chọn',
                })}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================
   MAIN COMPONENT
   ========================================== */

export default function PCBuilder({catalog = hardwareCatalog}: Props) {
  const [selection, setSelection] = useState<BuildSelection>({});
  const [manualPrices, setManualPrices] = useState<BuildPrices>({});
  const [useManualPrice, setUseManualPrice] = useState<Record<string, boolean>>({});
  const [quantities, setQuantities] = useState<Partial<Record<PartCategory, number>>>({});
  const [search, setSearch] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const [platform, setPlatform] = useState<'all' | 'AMD' | 'Intel'>('all');
  const [market, setMarket] = useState<PriceMarket>('VN');
  const [showOnlyCompatible, setShowOnlyCompatible] = useState(true);
  const [activeCategory, setActiveCategory] = useState<PartCategory | 'all'>('all');

  const rows = useMemo(getRows, []);

  const issues = useMemo(
    () => checkCompatibility(catalog, selection),
    [catalog, selection],
  );

  const errors = issues.filter(issue => issue.level === 'error');
  const warnings = issues.filter(issue => issue.level === 'warning');

  const estimatedWattage = getEstimatedWattage(catalog, selection);

  const selectedPart = (key: PartCategory) =>
    getPart(catalog[key] as any[], selection[key]) as any;

  const selectedCount = Object.values(selection).filter(Boolean).length;

  const totalQuantity = rows.reduce(
    (sum, row) =>
      sum + (selection[row.key] ? Math.max(1, quantities[row.key] || 1) : 0),
    0,
  );

  const total = rows.reduce((sum, row) => {
    const part = selectedPart(row.key);
    if (!part) return sum;
    const price =
      useManualPrice[row.key] && manualPrices[row.key] !== undefined
        ? manualPrices[row.key]!
        : basePrice(part, market) || 0;
    return sum + price * Math.max(1, quantities[row.key] || 1);
  }, 0);

  /* ---- Search state ---- */

  const searchTokens = useMemo(() => tokenize(search), [search]);
  const isSearching = searchTokens.length > 0;

  // Keyboard shortcuts: Esc clears, / focuses
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && search) {
        setSearch('');
        return;
      }
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(
          document.activeElement?.tagName || '',
        )
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [search]);

  // Memoize compatibility — fix double-call per category
  const compatibleByCategory = useMemo(() => {
    const map: Partial<Record<PartCategory, any[]>> = {};
    for (const row of rows) {
      map[row.key] = filterCompatible(catalog, selection, row.key) as any[];
    }
    return map;
  }, [catalog, selection]);

  // Search index — 1 lần duy nhất, tái sử dụng cho mọi category
  const searchIndex = useMemo(() => {
    if (!isSearching) return null;

    const perCategory: Partial<Record<PartCategory, any[]>> = {};
    let totalCount = 0;
    const categoriesWithMatches: PartCategory[] = [];

    for (const row of rows) {
      let source: any[] = showOnlyCompatible
        ? compatibleByCategory[row.key] || []
        : (catalog[row.key] as any[]);

      if (row.key === 'cpu' && platform !== 'all') {
        source = source.filter(p => p.platform === platform);
      }

      const scored = source
        .map(part => ({part, score: scorePart(part, searchTokens)}))
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(x => x.part);

      if (scored.length > 0) {
        perCategory[row.key] = scored;
        categoriesWithMatches.push(row.key);
        totalCount += scored.length;
      }
    }

    return {perCategory, totalCount, categoriesWithMatches};
  }, [
    catalog,
    compatibleByCategory,
    isSearching,
    platform,
    searchTokens,
    showOnlyCompatible,
  ]);

  const getOptions = (key: PartCategory): any[] => {
    if (isSearching && searchIndex) {
      return searchIndex.perCategory[key] || [];
    }

    let items: any[] = showOnlyCompatible
      ? compatibleByCategory[key] || []
      : (catalog[key] as any[]);

    if (key === 'cpu' && platform !== 'all') {
      items = items.filter(p => p.platform === platform);
    }

    return items;
  };

  const choose = (key: PartCategory, id: string) => {
    setSelection(prev => ({...prev, [key]: id || undefined}));

    if (id && !quantities[key]) {
      setQuantities(prev => ({...prev, [key]: 1}));
    }
    if (!id) {
      setQuantities(prev => ({...prev, [key]: undefined}));
    }

    setManualPrices(prev => ({...prev, [key]: undefined}));
    setUseManualPrice(prev => ({...prev, [key]: false}));
  };

  const changeQuantity = (key: PartCategory, amount: number) => {
    setQuantities(prev => ({
      ...prev,
      [key]: Math.min(99, Math.max(1, amount)),
    }));
  };

  const shareBuild = async () => {
    const payload = {
      v: 4,
      market,
      selection,
      manualPrices,
      useManualPrice,
      quantities,
    };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const url = `${window.location.origin}${window.location.pathname}#build=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      alert(
        translate({
          id: 'pcBuilder.share.copied',
          message: 'Đã sao chép link cấu hình!',
        }),
      );
    } catch {
      window.prompt(
        translate({
          id: 'pcBuilder.share.prompt',
          message: 'Sao chép link cấu hình:',
        }),
        url,
      );
    }
  };

  const exportBuild = () => {
    const payload = {
      createdAt: new Date().toISOString(),
      market,
      currency: market === 'VN' ? 'VND' : 'USD',
      selection,
      quantities,
      manualPrices,
      useManualPrice,
      estimatedWattage,
      total,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pc-build.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('docusaurus-pc-builder-v1');
      if (saved) {
        const payload = JSON.parse(saved);
        setSelection(payload.selection || {});
        setManualPrices(payload.manualPrices || {});
        setUseManualPrice(payload.useManualPrice || {});
        setQuantities(payload.quantities || {});
        if (payload.market === 'VN' || payload.market === 'INTL') {
          setMarket(payload.market);
        }
      }
    } catch {
      // Ignore invalid saved configuration.
    }

    const hash = window.location.hash;
    if (hash.startsWith('#build=')) {
      try {
        const payload = JSON.parse(
          decodeURIComponent(escape(atob(hash.slice(7)))),
        );
        setSelection(payload.selection || {});
        setManualPrices(payload.manualPrices || {});
        setUseManualPrice(payload.useManualPrice || {});
        setQuantities(payload.quantities || {});
        if (payload.market === 'VN' || payload.market === 'INTL') {
          setMarket(payload.market);
        }
      } catch {
        // Ignore invalid shared link.
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'docusaurus-pc-builder-v1',
      JSON.stringify({
        selection,
        manualPrices,
        useManualPrice,
        quantities,
        market,
      }),
    );
  }, [selection, manualPrices, useManualPrice, quantities, market]);

  const resetBuild = () => {
    if (
      !window.confirm(
        translate({
          id: 'pcBuilder.reset.confirm',
          message: 'Bạn có chắc muốn xóa toàn bộ cấu hình?',
        }),
      )
    )
      return;
    setSelection({});
    setManualPrices({});
    setUseManualPrice({});
    setQuantities({});
    localStorage.removeItem('docusaurus-pc-builder-v1');
  };

  return (
    <div className={styles.builder}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <span className={styles.liveDot} />
            PC HARDWARE CONFIGURATOR
          </div>
          <h1>
            BUILD YOUR PC<span>.</span>
          </h1>
          <p>
            {translate({
              id: 'pcBuilder.hero.description',
              message:
                'Tự thiết kế bộ PC của bạn. Chọn linh kiện, kiểm tra tương thích, xem giá và tìm nơi mua chỉ trong một giao diện.',
            })}
          </p>
          <div className={styles.heroTags}>
            <span>AMD + Intel</span>
            <span>Compatibility Check</span>
            <span>Vietnam + Global Pricing</span>
          </div>
        </div>

        <div className={styles.heroDecoration}>
          <div className={styles.heroChip}>PC</div>
          <div className={styles.heroCircle} />
        </div>
      </header>

      <section className={styles.toolbar}>
        <div className={styles.searchBox}>
          <span>⌕</span>
          <input
            ref={searchRef}
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder={translate({
              id: 'pcBuilder.search.placeholder',
              message: 'Tìm CPU, GPU, RAM... (nhấn "/" để focus)',
            })}
            aria-label={translate({
              id: 'pcBuilder.search.aria',
              message: 'Tìm linh kiện',
            })}
          />
          {isSearching && searchIndex && searchIndex.totalCount > 0 && (
            <span className={styles.searchCount}>
              {searchIndex.totalCount}
            </span>
          )}
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                searchRef.current?.focus();
              }}
              aria-label={translate({
                id: 'pcBuilder.search.clear',
                message: 'Xóa tìm kiếm',
              })}
              title={translate({
                id: 'pcBuilder.search.clearTitle',
                message: 'Xóa tìm kiếm (Esc)',
              })}
            >
              ×
            </button>
          )}
        </div>

        <select
          value={platform}
          onChange={event => setPlatform(event.target.value as any)}
          aria-label={translate({
            id: 'pcBuilder.filter.platformAria',
            message: 'Nền tảng',
          })}
        >
          <option value="all">
            {translate({
              id: 'pcBuilder.filter.allPlatforms',
              message: 'Tất cả nền tảng',
            })}
          </option>
          <option value="AMD">AMD</option>
          <option value="Intel">Intel</option>
        </select>

        <select
          value={market}
          onChange={event => setMarket(event.target.value as PriceMarket)}
          aria-label={translate({
            id: 'pcBuilder.filter.marketAria',
            message: 'Thị trường giá',
          })}
        >
          <option value="VN">
            {translate({
              id: 'pcBuilder.market.vn',
              message: '🇻🇳 Việt Nam · VND',
            })}
          </option>
          <option value="INTL">
            {translate({
              id: 'pcBuilder.market.intl',
              message: '🌎 Quốc tế · USD',
            })}
          </option>
        </select>
      </section>

      {isSearching && searchIndex && (
        <div
          className={styles.searchStatus}
          role="status"
          aria-live="polite"
        >
          {searchIndex.totalCount > 0 ? (
            <>
              <strong>
                {translate(
                  {
                    id: 'pcBuilder.search.found',
                    message: 'Tìm thấy {count} linh kiện',
                  },
                  {count: searchIndex.totalCount},
                )}
              </strong>
              <span>
                {translate(
                  {
                    id: 'pcBuilder.search.foundMeta',
                    message: 'cho "{query}" · trong {groups} nhóm',
                  },
                  {
                    query: search,
                    groups: searchIndex.categoriesWithMatches.length,
                  },
                )}
              </span>
            </>
          ) : (
            <>
              <strong>
                {translate({
                  id: 'pcBuilder.search.none',
                  message: 'Không tìm thấy linh kiện nào',
                })}
              </strong>
              <span>
                {translate(
                  {
                    id: 'pcBuilder.search.noneMeta',
                    message:
                      'cho "{query}". Thử: RTX, B650, DDR5, 750W, LGA1700...',
                  },
                  {query: search},
                )}
              </span>
            </>
          )}
        </div>
      )}

      <div className={styles.builderGrid}>
        <main className={styles.mainContent}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionEyebrow}>YOUR COMPONENTS</span>
              <h2>
                {translate({
                  id: 'pcBuilder.section.title',
                  message: 'Chọn linh kiện',
                })}
              </h2>
              <p>
                {translate({
                  id: 'pcBuilder.section.description',
                  message:
                    'Chọn từng thành phần để hoàn thiện cấu hình máy tính.',
                })}
              </p>
            </div>
            <span className={styles.progress}>
              {translate(
                {id: 'pcBuilder.section.progress', message: '{count} / 9 đã chọn'},
                {count: selectedCount},
              )}
            </span>
          </div>

          <div className={styles.filterBar}>
            <button
              type="button"
              className={activeCategory === 'all' ? styles.filterActive : ''}
              onClick={() => setActiveCategory('all')}
            >
              {translate({id: 'pcBuilder.filter.all', message: 'Tất cả'})}
              {isSearching && searchIndex && searchIndex.totalCount > 0 && (
                <span className={styles.filterBadge}>
                  {searchIndex.totalCount}
                </span>
              )}
            </button>

            {rows.map(row => {
              const matchCount = isSearching
                ? searchIndex?.perCategory[row.key]?.length ?? 0
                : undefined;

              return (
                <button
                  type="button"
                  key={row.key}
                  className={activeCategory === row.key ? styles.filterActive : ''}
                  onClick={() => setActiveCategory(row.key)}
                >
                  <HardwareIcon
                    src={row.icon}
                    alt=""
                    className={styles.filterIcon}
                  />
                  {row.label}
                  {matchCount !== undefined && matchCount > 0 && (
                    <span className={styles.filterBadge}>{matchCount}</span>
                  )}
                </button>
              );
            })}
          </div>

          <label className={styles.compatibleToggle}>
            <input
              type="checkbox"
              checked={showOnlyCompatible}
              onChange={event => setShowOnlyCompatible(event.target.checked)}
            />
            {translate({
              id: 'pcBuilder.filter.compatibleOnly',
              message: 'Chỉ hiển thị linh kiện tương thích',
            })}
          </label>

          <div className={styles.componentList}>
            {rows
              .filter(row => {
                if (activeCategory !== 'all') {
                  return activeCategory === row.key;
                }
                // Trong tab "Tất cả" + đang search → chỉ hiện category có match
                if (isSearching && searchIndex) {
                  return !!searchIndex.perCategory[row.key];
                }
                return true;
              })
              .map(row => {
                const selected = selectedPart(row.key);
                const options = getOptions(row.key);
                const quantity = quantities[row.key] || 1;

                const price = selected
                  ? useManualPrice[row.key] &&
                    manualPrices[row.key] !== undefined
                    ? manualPrices[row.key]!
                    : basePrice(selected, market) || 0
                  : 0;

                const buyUrl = selected
                  ? getBuyUrl(selected, market)
                  : undefined;

                const compatibleIds = new Set(
                  (compatibleByCategory[row.key] || []).map((p: any) => p.id),
                );

                const selectionInOptions =
                  !!selected &&
                  options.some((p: any) => p.id === selected.id);

                return (
                  <article className={styles.componentCard} key={row.key}>
                    <div className={styles.componentHeader}>
                      <div className={styles.componentIdentity}>
                        <div className={styles.componentIcon}>
                          <HardwareIcon src={row.icon} alt={row.label} />
                        </div>
                        <div>
                          <div className={styles.componentTitle}>
                            <h3>{row.label}</h3>
                            {row.required && (
                              <span className={styles.required}>
                                {translate({
                                  id: 'pcBuilder.card.required',
                                  message: 'BẮT BUỘC',
                                })}
                              </span>
                            )}
                          </div>
                          <span className={styles.componentSubtitle}>
                            {row.subtitle}
                          </span>
                        </div>
                      </div>
                      <span
                        className={
                          selected ? styles.statusSelected : styles.statusEmpty
                        }
                      >
                        {selected
                          ? translate({
                              id: 'pcBuilder.card.selected',
                              message: '✓ Đã chọn',
                            })
                          : translate({
                              id: 'pcBuilder.card.notSelected',
                              message: 'Chưa chọn',
                            })}
                      </span>
                    </div>

                    <PartCombobox
                      value={selection[row.key] || ''}
                      options={options}
                      onChange={id => choose(row.key, id)}
                      compatibleIds={compatibleIds}
                      label={row.label}
                    />

                    {/* Quick-pick: top 5 kết quả khi search */}
                    {isSearching && options.length > 0 && !selectionInOptions && (
                      <div className={styles.quickPick}>
                        <span className={styles.quickPickLabel}>
                          {translate({
                            id: 'pcBuilder.quickPick.label',
                            message: 'Kết quả nhanh:',
                          })}
                        </span>
                        {options.slice(0, 5).map((part: any) => (
                          <button
                            key={part.id}
                            type="button"
                            className={styles.quickPickItem}
                            onClick={() => choose(row.key, part.id)}
                            disabled={!compatibleIds.has(part.id)}
                          >
                            <Highlight
                              text={[part.brand, part.name]
                                .filter(Boolean)
                                .join(' ')}
                              tokens={searchTokens}
                            />
                            {part.socket && (
                              <span className={styles.quickPickMeta}>
                                · {part.socket}
                              </span>
                            )}
                          </button>
                        ))}
                        {options.length > 5 && (
                          <span className={styles.quickPickMore}>
                            {translate(
                              {
                                id: 'pcBuilder.quickPick.more',
                                message: '+{count} khác trong danh sách',
                              },
                              {count: options.length - 5},
                            )}
                          </span>
                        )}
                      </div>
                    )}

                    {/* No results + jump buttons */}
                    {isSearching && options.length === 0 && (
                      <div className={styles.noResults}>
                        <strong>
                          {translate(
                            {
                              id: 'pcBuilder.noResults.categoryTitle',
                              message: 'Không có kết quả trong "{category}"',
                            },
                            {category: row.label},
                          )}
                        </strong>
                        {searchIndex &&
                          searchIndex.categoriesWithMatches.filter(
                            k => k !== row.key,
                          ).length > 0 && (
                            <div>
                              {translate({
                                id: 'pcBuilder.noResults.resultsIn',
                                message: 'Có kết quả trong:',
                              })}{' '}
                              {searchIndex.categoriesWithMatches
                                .filter(k => k !== row.key)
                                .map(k => {
                                  const r = rows.find(x => x.key === k);
                                  if (!r) return null;
                                  return (
                                    <button
                                      key={k}
                                      type="button"
                                      className={styles.jumpButton}
                                      onClick={() => setActiveCategory(k)}
                                    >
                                      {r.label} (
                                      {searchIndex.perCategory[k]?.length || 0})
                                    </button>
                                  );
                                })}
                            </div>
                          )}
                      </div>
                    )}

                    {selected && (
                      <div className={styles.selectedProduct}>
                        <div className={styles.productInfo}>
                          <strong>{selected.name}</strong>
                          <div className={styles.specTags}>
                            {getSpecs(selected).map(spec => (
                              <span key={spec}>{spec}</span>
                            ))}
                          </div>
                          {selected.notes && (
                            <p className={styles.productNote}>
                              {selected.notes}
                            </p>
                          )}
                        </div>

                        <div className={styles.productPricing}>
                          <strong>
                            {basePrice(selected, market) === undefined &&
                            !(
                              useManualPrice[row.key] &&
                              manualPrices[row.key] !== undefined
                            )
                              ? translate({
                                  id: 'pcBuilder.price.none',
                                  message: 'Chưa có giá',
                                })
                              : money(price, market)}
                          </strong>
                          <span>
                            {translate({
                              id: 'pcBuilder.price.unit',
                              message: 'Đơn giá',
                            })}
                          </span>
                        </div>

                        <div className={styles.quantityRow}>
                          <span>
                            {translate({
                              id: 'pcBuilder.quantity.label',
                              message: 'Số lượng',
                            })}
                          </span>
                          <div className={styles.quantityControl}>
                            <button
                              type="button"
                              onClick={() => changeQuantity(row.key, quantity - 1)}
                              disabled={quantity <= 1}
                              aria-label={translate({
                                id: 'pcBuilder.quantity.decrease',
                                message: 'Giảm số lượng',
                              })}
                            >
                              −
                            </button>
                            <input
                              type="number"
                              min="1"
                              max="99"
                              value={quantity}
                              onChange={event =>
                                changeQuantity(
                                  row.key,
                                  Number(event.target.value) || 1,
                                )
                              }
                              aria-label={translate(
                                {
                                  id: 'pcBuilder.quantity.aria',
                                  message: 'Số lượng {label}',
                                },
                                {label: row.label},
                              )}
                            />
                            <button
                              type="button"
                              onClick={() => changeQuantity(row.key, quantity + 1)}
                              disabled={quantity >= 99}
                              aria-label={translate({
                                id: 'pcBuilder.quantity.increase',
                                message: 'Tăng số lượng',
                              })}
                            >
                              +
                            </button>
                          </div>
                          <strong>{money(price * quantity, market)}</strong>
                        </div>

                        <div className={styles.productActions}>
                          {buyUrl ? (
                            <a
                              className={styles.buyButton}
                              href={buyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span>↗</span>{' '}
                              {translate({
                                id: 'pcBuilder.actions.buy',
                                message: 'Xem nơi bán / Mua hàng',
                              })}
                            </a>
                          ) : (
                            <span className={styles.noBuyLink}>
                              {translate({
                                id: 'pcBuilder.actions.noBuyLink',
                                message: 'Chưa có link mua hàng',
                              })}
                            </span>
                          )}

                          <label className={styles.manualPrice}>
                            <input
                              type="checkbox"
                              checked={!!useManualPrice[row.key]}
                              onChange={event =>
                                setUseManualPrice(prev => ({
                                  ...prev,
                                  [row.key]: event.target.checked,
                                }))
                              }
                            />
                            {translate({
                              id: 'pcBuilder.price.manualToggle',
                              message: 'Sửa giá',
                            })}
                          </label>

                          {useManualPrice[row.key] && (
                            <input
                              className={styles.manualInput}
                              type="number"
                              min="0"
                              step={market === 'VN' ? 1000 : 0.01}
                              value={manualPrices[row.key] ?? price}
                              onChange={event =>
                                setManualPrices(prev => ({
                                  ...prev,
                                  [row.key]: Number(event.target.value),
                                }))
                              }
                              aria-label={translate(
                                {
                                  id: 'pcBuilder.price.manualInputAria',
                                  message: 'Giá tự nhập {label}',
                                },
                                {label: row.label},
                              )}
                            />
                          )}

                          <button
                            type="button"
                            className={styles.removeButton}
                            onClick={() => choose(row.key, '')}
                          >
                            {translate({
                              id: 'pcBuilder.actions.remove',
                              message: 'Bỏ chọn',
                            })}
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
          </div>

          {/* Empty-state toàn cục khi search không có kết quả */}
          {isSearching &&
            searchIndex &&
            searchIndex.totalCount === 0 && (
              <div className={styles.noResults}>
                <strong>
                  {translate(
                    {
                      id: 'pcBuilder.noResults.globalTitle',
                      message: 'Không có linh kiện nào khớp với "{query}".',
                    },
                    {query: search},
                  )}
                </strong>
                <div>
                  {translate({
                    id: 'pcBuilder.noResults.globalHint',
                    message:
                      'Gợi ý: thử từ khóa ngắn hơn, hoặc kiểm tra lại bộ lọc tương thích / nền tảng.',
                  })}
                </div>
              </div>
            )}
        </main>

        <aside className={styles.summary}>
          <div className={styles.summaryHeader}>
            <div>
              <span className={styles.sectionEyebrow}>BUILD OVERVIEW</span>
              <h2>
                {translate({
                  id: 'pcBuilder.summary.title',
                  message: 'Cấu hình của bạn',
                })}
              </h2>
            </div>
            <span className={styles.summaryIcon}>▦</span>
          </div>

          <div className={styles.totalBox}>
            <span>
              {translate({
                id: 'pcBuilder.summary.totalLabel',
                message: 'TỔNG CHI PHÍ DỰ KIẾN',
              })}
            </span>
            <strong>{money(total, market)}</strong>
            <small>
              {market === 'VN'
                ? translate({
                    id: 'pcBuilder.summary.vnReference',
                    message: 'Giá tham khảo Việt Nam',
                  })
                : translate({
                    id: 'pcBuilder.summary.intlReference',
                    message: 'International reference price',
                  })}
            </small>
          </div>

          <div className={styles.summaryStats}>
            <div>
              <span>
                {translate({
                  id: 'pcBuilder.summary.groups',
                  message: 'Nhóm linh kiện',
                })}
              </span>
              <strong>{selectedCount} / 9</strong>
            </div>
            <div>
              <span>
                {translate({
                  id: 'pcBuilder.summary.quantity',
                  message: 'Tổng số lượng',
                })}
              </span>
              <strong>
                {translate(
                  {id: 'pcBuilder.summary.items', message: '{count} món'},
                  {count: totalQuantity},
                )}
              </strong>
            </div>
            <div>
              <span>
                {translate({
                  id: 'pcBuilder.summary.wattage',
                  message: 'Công suất ước tính',
                })}
              </span>
              <strong>{estimatedWattage}W</strong>
            </div>
          </div>

          <div className={styles.summaryParts}>
            <h3>
              {translate({
                id: 'pcBuilder.summary.partsTitle',
                message: 'Danh sách cấu hình',
              })}
            </h3>
            {rows.map(row => {
              const part = selectedPart(row.key);
              if (!part) return null;
              const price =
                useManualPrice[row.key] &&
                manualPrices[row.key] !== undefined
                  ? manualPrices[row.key]!
                  : basePrice(part, market) || 0;
              return (
                <div className={styles.summaryPart} key={row.key}>
                  <HardwareIcon
                    src={row.icon}
                    alt=""
                    className={styles.summaryPartIcon}
                  />
                  <div>
                    <strong>{part.name}</strong>
                    <small>
                      {translate(
                        {id: 'pcBuilder.summary.qtyShort', message: 'SL: {count}'},
                        {count: quantities[row.key] || 1},
                      )}
                    </small>
                  </div>
                  <b>{money(price * (quantities[row.key] || 1), market)}</b>
                </div>
              );
            })}
            {selectedCount === 0 && (
              <p className={styles.emptySummary}>
                {translate({
                  id: 'pcBuilder.summary.empty',
                  message:
                    'Chưa có linh kiện. Hãy bắt đầu chọn linh kiện bên trái.',
                })}
              </p>
            )}
          </div>

          <div className={styles.compatibilityBox}>
            <h3>
              {errors.length > 0
                ? translate(
                    {
                      id: 'pcBuilder.compat.errors',
                      message: '⚠ {count} lỗi tương thích',
                    },
                    {count: errors.length},
                  )
                : warnings.length > 0
                  ? translate(
                      {
                        id: 'pcBuilder.compat.warnings',
                        message: '! {count} cảnh báo',
                      },
                      {count: warnings.length},
                    )
                  : translate({
                      id: 'pcBuilder.compat.checkTitle',
                      message: '✓ Kiểm tra tương thích',
                    })}
            </h3>

            {issues.length === 0 ? (
              <p>
                {translate({
                  id: 'pcBuilder.compat.noIssues',
                  message:
                    'Chưa phát hiện vấn đề trong các linh kiện đã chọn.',
                })}
              </p>
            ) : (
              issues.map((issue, index) => (
                <div
                  key={index}
                  className={
                    issue.level === 'error'
                      ? styles.issueError
                      : issue.level === 'warning'
                        ? styles.issueWarning
                        : styles.issueInfo
                  }
                >
                  <strong>{issue.title}</strong>
                  <span>{issue.detail}</span>
                </div>
              ))
            )}
          </div>

          <div className={styles.summaryActions}>
            <button
              type="button"
              onClick={shareBuild}
              disabled={errors.length > 0}
            >
              {translate({
                id: 'pcBuilder.actions.share',
                message: '↗ Chia sẻ cấu hình',
              })}
            </button>
            <button
              type="button"
              className={styles.exportButton}
              onClick={exportBuild}
              disabled={errors.length > 0}
            >
              {translate({
                id: 'pcBuilder.actions.export',
                message: '↓ Xuất file JSON',
              })}
            </button>
            <button
              type="button"
              className={styles.resetButton}
              onClick={resetBuild}
            >
              {translate({
                id: 'pcBuilder.actions.reset',
                message: 'Xóa cấu hình',
              })}
            </button>
          </div>

          <p className={styles.disclaimer}>
            {translate({
              id: 'pcBuilder.disclaimer',
              message:
                'Giá chỉ mang tính tham khảo. Hãy kiểm tra tồn kho, giá bán và thông số thực tế tại nhà cung cấp trước khi mua.',
            })}
          </p>
        </aside>
      </div>
    </div>
  );
}