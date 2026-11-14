import React, { useEffect, useMemo, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

const PAGE_SIZE = 25;
const TIER_ORDER = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'D-', 'E', 'F'];
const WATT_OPTIONS = [400, 500, 550, 600, 650, 700, 750, 800, 850, 900, 1000, 1200, 1500];

function tierSort(a, b) {
  const cleanA = String(a || '').replace(/\*/g, '').trim();
  const cleanB = String(b || '').replace(/\*/g, '').trim();
  const idxA = TIER_ORDER.indexOf(cleanA);
  const idxB = TIER_ORDER.indexOf(cleanB);

  const rankA = idxA === -1 ? 999 : idxA;
  const rankB = idxB === -1 ? 999 : idxB;

  if (rankA !== rankB) return rankA - rankB;
  return String(a || '').localeCompare(String(b || ''));
}

function tierClass(tier) {
  const safeTier = String(tier || 'unknown')
    .toLowerCase()
    .replace(/\*/g, '')
    .trim()
    .replace(/\+/g, '-plus')
    .replace(/-/g, '-minus')
    .replace(/[^a-z0-9-]/g, '');
  return `psu-tier-badge psu-tier-${safeTier || 'unknown'}`;
}

function formatWatts(psu) {
  if (psu?.watts) return psu.watts;
  if (Array.isArray(psu?.w?.list) && psu.w.list.length > 0) {
    return `${psu.w.list.join(' / ')}W`;
  }
  if (psu?.w?.max) return `${psu.w.max}W`;
  return '—';
}

function formatUpdatedDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return Number.isNaN(date.getTime()) ? dateStr : date.toLocaleDateString('vi-VN');
}

export default function PSUTierList() {
  const dataUrl = useBaseUrl('/data/psu-tier-list.json');

  const [database, setDatabase] = useState([]);
  const [updated, setUpdated] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [tier, setTier] = useState('all');
  const [minWatt, setMinWatt] = useState('all');
  const [atx, setAtx] = useState('all');
  const [modular, setModular] = useState('all');
  const [sort, setSort] = useState('tier');
  const [page, setPage] = useState(1);

  const loadData = (signal) => {
    setLoading(true);
    setError('');

    fetch(dataUrl, { signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Không tải được dữ liệu (HTTP ${response.status}).`);
        }
        return response.json();
      })
      .then((data) => {
        if (!data || !Array.isArray(data.psus)) {
          throw new Error('File JSON không có mảng "psus" hợp lệ.');
        }

        const normalized = data.psus.map((item, idx) => {
          const seriesArr = Array.isArray(item.series)
            ? item.series
            : item.series
            ? [String(item.series)]
            : [];

          const searchable = [
            item.brand,
            ...seriesArr,
            item.watts,
            item.tier,
            item.grade,
            item.year,
            item.size,
            item.atx,
            item.input,
            item.modular,
            item.eff,
            item.topology,
            item.secondary,
            item.regulation,
            item.odm,
            item.platform,
            item.notes,
          ]
            .filter(Boolean)
            .join(' ')
            .toLocaleLowerCase('vi');

          return {
            ...item,
            _uid: item.id ?? `${item.brand || 'psu'}-${idx}`,
            _seriesText: seriesArr.join(' '),
            _searchStr: searchable,
          };
        });

        setDatabase(normalized);
        setUpdated(data.updated || '');
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu.');
        setLoading(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, [dataUrl]);

  const tiers = useMemo(
    () => [...new Set(database.map((item) => item.tier).filter(Boolean))].sort(tierSort),
    [database]
  );

  const filtered = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase('vi');

    const rows = database.filter((item) => {
      if (keyword && !item._searchStr.includes(keyword)) return false;
      if (tier !== 'all' && item.tier !== tier) return false;
      if (minWatt !== 'all' && Number(item.w?.max || item.w?.min || 0) < Number(minWatt)) return false;
      if (atx !== 'all' && (item.atx || 'Chưa rõ') !== atx) return false;
      if (modular !== 'all' && (item.modular || 'Chưa rõ') !== modular) return false;
      return true;
    });

    return rows.sort((a, b) => {
      if (sort === 'tier') {
        return tierSort(a.tier, b.tier) || String(a.brand || '').localeCompare(String(b.brand || ''));
      }
      if (sort === 'brand') {
        return (
          String(a.brand || '').localeCompare(String(b.brand || '')) ||
          String(a._seriesText || '').localeCompare(String(b._seriesText || ''))
        );
      }
      if (sort === 'watt-desc') {
        return Number(b.w?.max || b.w?.min || 0) - Number(a.w?.max || a.w?.min || 0);
      }
      if (sort === 'year-desc') {
        return Number(b.year || 0) - Number(a.year || 0);
      }
      return 0;
    });
  }, [database, search, tier, minWatt, atx, modular, sort]);

  useEffect(() => {
    setPage(1);
  }, [search, tier, minWatt, atx, modular, sort]);

  const hasActiveFilters =
    search.trim() !== '' ||
    tier !== 'all' ||
    minWatt !== 'all' ||
    atx !== 'all' ||
    modular !== 'all' ||
    sort !== 'tier';

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function resetFilters() {
    setSearch('');
    setTier('all');
    setMinWatt('all');
    setAtx('all');
    setModular('all');
    setSort('tier');
    setPage(1);
  }

  return (
    <section className="psu-explorer">
      <style>{`
        .psu-explorer,
        .psu-explorer * {
          box-sizing: border-box;
          text-align: left;
        }
        .psu-explorer {
          --psu-border: var(--ifm-color-emphasis-200);
          --psu-border-strong: var(--ifm-color-emphasis-300);
          --psu-muted: var(--ifm-color-emphasis-700);
          --psu-surface: var(--ifm-card-background-color, var(--ifm-background-surface-color));
          --psu-header-bg: var(--ifm-background-surface-color, #1b1b1d);
          --psu-hover: var(--ifm-color-emphasis-100);
          color: var(--ifm-font-color-base);
          margin: 1.5rem 0;
          font-family: var(--ifm-font-family-base);
        }

        /* Summary Cards */
        .psu-summary {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 16px;
        }
        .psu-stat {
          padding: 16px 18px;
          border: 1px solid var(--psu-border);
          border-radius: 12px;
          background: var(--psu-surface);
        }
        .psu-stat strong {
          display: block;
          font-size: 1.65rem;
          font-weight: 800;
          line-height: 1.2;
          color: var(--ifm-color-primary);
          margin-bottom: 4px;
        }
        .psu-stat span {
          font-size: 0.84rem;
          font-weight: 500;
          color: var(--psu-muted);
        }

        /* Controls & Filter Bar - Chia 2 hàng để không bao giờ bị tràn khung Docusaurus */
        .psu-controls {
          padding: 18px;
          border: 1px solid var(--psu-border);
          border-radius: 14px;
          background: var(--psu-surface);
          margin-bottom: 16px;
        }
        .psu-control-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }
        .psu-control-search {
          grid-column: 1 / -1;
        }
        .psu-control {
          min-width: 0;
        }
        .psu-control label {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 6px;
          color: var(--psu-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .psu-search-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .psu-control input,
        .psu-control select {
          width: 100%;
          height: 40px;
          padding: 0 12px;
          border: 1px solid var(--psu-border-strong);
          border-radius: 8px;
          background: var(--ifm-background-color);
          color: var(--ifm-font-color-base);
          font-size: 0.88rem;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .psu-search-wrap input {
          padding-right: 34px;
        }
        .psu-clear-input {
          position: absolute;
          right: 8px;
          border: none;
          background: transparent;
          color: var(--psu-muted);
          cursor: pointer;
          font-size: 0.95rem;
          line-height: 1;
          padding: 4px 6px;
          border-radius: 4px;
        }
        .psu-clear-input:hover {
          color: var(--ifm-font-color-base);
          background: var(--psu-hover);
        }
        .psu-control input:focus,
        .psu-control select:focus,
        .psu-sort-select:focus {
          outline: none;
          border-color: var(--ifm-color-primary);
          box-shadow: 0 0 0 2px rgba(37, 194, 160, 0.2);
        }

        /* Toolbar */
        .psu-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px dashed var(--psu-border);
          font-size: 0.86rem;
          color: var(--psu-muted);
        }
        .psu-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }
        .psu-sort-select {
          height: 36px;
          padding: 0 10px;
          border: 1px solid var(--psu-border-strong);
          border-radius: 8px;
          background: var(--ifm-background-color);
          color: var(--ifm-font-color-base);
          font-size: 0.85rem;
        }
        .psu-reset {
          height: 36px;
          padding: 0 12px;
          border: 1px solid var(--psu-border-strong);
          border-radius: 8px;
          background: var(--ifm-background-color);
          color: var(--ifm-color-danger, #e13238);
          font-weight: 600;
          font-size: 0.83rem;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .psu-reset:hover:not(:disabled) {
          background: var(--ifm-color-danger, #e13238);
          border-color: var(--ifm-color-danger, #e13238);
          color: #fff;
        }
        .psu-reset:disabled {
          opacity: 0.45;
          cursor: not-allowed;
          color: var(--psu-muted);
        }

        /* Table - Ghi đè hoàn toàn CSS bảng mặc định của Docusaurus */
        .psu-table-wrap {
          width: 100%;
          overflow-x: auto;
          border: 1px solid var(--psu-border);
          border-radius: 14px;
          background: var(--psu-surface);
        }
        .psu-explorer table.psu-table {
          display: table !important;
          width: 100% !important;
          min-width: 860px;
          border-collapse: collapse !important;
          border: none !important;
          margin: 0 !important;
          font-size: 0.87rem;
          overflow: visible !important;
        }
        .psu-explorer table.psu-table thead tr,
        .psu-explorer table.psu-table tbody tr {
          background: transparent !important;
          border: none !important;
        }
        .psu-explorer table.psu-table tbody tr:hover {
          background: var(--psu-hover) !important;
        }
        .psu-explorer table.psu-table th {
          background: var(--ifm-color-emphasis-100) !important;
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          white-space: nowrap;
          color: var(--psu-muted);
          padding: 12px 14px !important;
          border: none !important;
          border-bottom: 1px solid var(--psu-border-strong) !important;
        }
        .psu-explorer table.psu-table td {
          padding: 13px 14px !important;
          border: none !important;
          border-bottom: 1px solid var(--psu-border) !important;
          vertical-align: top;
        }
        .psu-explorer table.psu-table tbody tr:last-child td {
          border-bottom: none !important;
        }

        .psu-brand {
          font-weight: 700;
          color: var(--ifm-font-color-base);
          display: block;
        }
        .psu-model {
          font-weight: 500;
          line-height: 1.4;
        }
        .psu-sub {
          display: block;
          color: var(--psu-muted);
          font-size: 0.79rem;
          margin-top: 3px;
        }
        .psu-watt-cell {
          white-space: nowrap;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        /* Tier Badges - Light Mode */
        .psu-tier-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          padding: 4px 8px;
          border-radius: 6px;
          font-weight: 800;
          font-size: 0.78rem;
          line-height: 1.2;
          background: var(--ifm-color-emphasis-200);
          color: var(--ifm-font-color-base);
        }
        .psu-tier-a-plus, .psu-tier-a, .psu-tier-a-minus { background: #d4f4dd; color: #116329; border: 1px solid #a7e3b7; }
        .psu-tier-b-plus, .psu-tier-b, .psu-tier-b-minus { background: #dbeafe; color: #1e40af; border: 1px solid #bfdbfe; }
        .psu-tier-c-plus, .psu-tier-c, .psu-tier-c-minus { background: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
        .psu-tier-d, .psu-tier-d-minus { background: #ffedd5; color: #9a3412; border: 1px solid #fed7aa; }
        .psu-tier-e { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
        .psu-tier-f { background: #f3e8ff; color: #6b21a8; border: 1px solid #e9d5ff; }

        /* Tier Badges - Dark Mode */
        [data-theme='dark'] .psu-tier-a-plus, [data-theme='dark'] .psu-tier-a, [data-theme='dark'] .psu-tier-a-minus {
          background: rgba(34, 197, 94, 0.18); color: #86efac; border-color: rgba(34, 197, 94, 0.35);
        }
        [data-theme='dark'] .psu-tier-b-plus, [data-theme='dark'] .psu-tier-b, [data-theme='dark'] .psu-tier-b-minus {
          background: rgba(59, 130, 246, 0.18); color: #93c5fd; border-color: rgba(59, 130, 246, 0.35);
        }
        [data-theme='dark'] .psu-tier-c-plus, [data-theme='dark'] .psu-tier-c, [data-theme='dark'] .psu-tier-c-minus {
          background: rgba(234, 179, 8, 0.18); color: #fde047; border-color: rgba(234, 179, 8, 0.35);
        }
        [data-theme='dark'] .psu-tier-d, [data-theme='dark'] .psu-tier-d-minus {
          background: rgba(249, 115, 22, 0.18); color: #fdba74; border-color: rgba(249, 115, 22, 0.35);
        }
        [data-theme='dark'] .psu-tier-e {
          background: rgba(239, 68, 68, 0.18); color: #fca5a5; border-color: rgba(239, 68, 68, 0.35);
        }
        [data-theme='dark'] .psu-tier-f {
          background: rgba(168, 85, 247, 0.18); color: #d8b4fe; border-color: rgba(168, 85, 247, 0.35);
        }

        .psu-limited {
          display: inline-block;
          margin-left: 6px;
          padding: 2px 6px;
          border-radius: 4px;
          background: rgba(234, 179, 8, 0.15);
          color: #b45309;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          vertical-align: middle;
        }
        [data-theme='dark'] .psu-limited {
          color: #fcd34d;
        }
        .psu-notes {
          max-width: 280px;
          min-width: 180px;
          color: var(--psu-muted);
          font-size: 0.8rem;
          line-height: 1.45;
        }

        /* Pagination */
        .psu-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          margin: 18px 0;
        }
        .psu-pagination button {
          min-width: 36px;
          height: 36px;
          padding: 0 12px;
          border: 1px solid var(--psu-border-strong);
          border-radius: 8px;
          background: var(--psu-surface);
          color: var(--ifm-font-color-base);
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.15s ease;
          text-align: center;
        }
        .psu-pagination button:hover:not(:disabled):not([aria-current='page']) {
          border-color: var(--ifm-color-primary);
          color: var(--ifm-color-primary);
        }
        .psu-pagination button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .psu-pagination button[aria-current='page'] {
          background: var(--ifm-color-primary);
          border-color: var(--ifm-color-primary);
          color: #fff;
        }
        .psu-ellipsis {
          padding: 0 4px;
          color: var(--psu-muted);
        }

        /* States */
        .psu-state,
        .psu-error {
          padding: 28px;
          border: 1px solid var(--psu-border);
          border-radius: 12px;
          background: var(--psu-surface);
          text-align: center !important;
        }
        .psu-error {
          border-color: var(--ifm-color-danger, #e13238);
        }
        .psu-retry-btn {
          margin-top: 10px;
          padding: 8px 16px;
          border: none;
          border-radius: 8px;
          background: var(--ifm-color-primary);
          color: #fff;
          font-weight: 600;
          cursor: pointer;
        }
        .psu-spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2.5px solid var(--psu-border-strong);
          border-top-color: var(--ifm-color-primary);
          border-radius: 50%;
          animation: psu-spin 0.7s linear infinite;
          vertical-align: -4px;
          margin-right: 8px;
        }
        @keyframes psu-spin {
          to { transform: rotate(360deg); }
        }
        .psu-footnote {
          font-size: 0.78rem;
          color: var(--psu-muted);
          margin-top: 12px;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .psu-summary {
            grid-template-columns: 1fr;
          }
          .psu-control-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 480px) {
          .psu-control-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {loading ? (
        <div className="psu-state">
          <span className="psu-spinner" /> Đang tải dữ liệu PSU Tier List...
        </div>
      ) : error ? (
        <div className="psu-error">
          <strong>Không thể tải PSU Tier List</strong>
          <p style={{ margin: '8px 0', textAlign: 'center' }}>{error}</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--psu-muted)', textAlign: 'center' }}>
            Kiểm tra file <code>static/data/psu-tier-list.json</code> hoặc thử tải lại.
          </p>
          <button type="button" className="psu-retry-btn" onClick={() => loadData()}>
            Thử lại
          </button>
        </div>
      ) : (
        <>
          <div className="psu-summary">
            <div className="psu-stat">
              <strong>{database.length.toLocaleString('vi-VN')}</strong>
              <span>Bộ nguồn trong dữ liệu</span>
            </div>
            <div className="psu-stat">
              <strong>{tiers.length}</strong>
              <span>Mức Tier phân loại</span>
            </div>
            <div className="psu-stat">
              <strong>{filtered.length.toLocaleString('vi-VN')}</strong>
              <span>Kết quả phù hợp</span>
            </div>
          </div>

          <div className="psu-controls">
            <div className="psu-control-grid">
              <div className="psu-control psu-control-search">
                <label htmlFor="psu-search">Tìm kiếm nhanh</label>
                <div className="psu-search-wrap">
                  <input
                    id="psu-search"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Nhập hãng, model, nền tảng, ODM, ghi chú..."
                  />
                  {search && (
                    <button
                      type="button"
                      className="psu-clear-input"
                      onClick={() => setSearch('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              <div className="psu-control">
                <label htmlFor="psu-tier">Mức Tier</label>
                <select id="psu-tier" value={tier} onChange={(e) => setTier(e.target.value)}>
                  <option value="all">Tất cả Tier</option>
                  {tiers.map((value) => (
                    <option key={value} value={value}>
                      Tier {value}
                    </option>
                  ))}
                </select>
              </div>

              <div className="psu-control">
                <label htmlFor="psu-watt">Công suất tối thiểu</label>
                <select id="psu-watt" value={minWatt} onChange={(e) => setMinWatt(e.target.value)}>
                  <option value="all">Tất cả công suất</option>
                  {WATT_OPTIONS.map((value) => (
                    <option key={value} value={value}>
                      ≥ {value}W
                    </option>
                  ))}
                </select>
              </div>

              <div className="psu-control">
                <label htmlFor="psu-atx">Chuẩn ATX</label>
                <select id="psu-atx" value={atx} onChange={(e) => setAtx(e.target.value)}>
                  <option value="all">Tất cả chuẩn</option>
                  <option value="ATX 2.x">ATX 2.x</option>
                  <option value="ATX 3.x">ATX 3.x</option>
                  <option value="Chưa rõ">Chưa rõ</option>
                </select>
              </div>

              <div className="psu-control">
                <label htmlFor="psu-modular">Cáp Modular</label>
                <select id="psu-modular" value={modular} onChange={(e) => setModular(e.target.value)}>
                  <option value="all">Tất cả loại cáp</option>
                  <option value="Full">Full Modular</option>
                  <option value="Semi">Semi Modular</option>
                  <option value="No">Non-Modular</option>
                  <option value="Chưa rõ">Chưa rõ</option>
                </select>
              </div>
            </div>

            <div className="psu-toolbar">
              <span>
                Hiển thị{' '}
                <strong>
                  {filtered.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–
                  {Math.min(safePage * PAGE_SIZE, filtered.length)}
                </strong>{' '}
                trên tổng số <strong>{filtered.length.toLocaleString('vi-VN')}</strong> kết quả
              </span>

              <div className="psu-toolbar-actions">
                <label htmlFor="psu-sort">Sắp xếp:</label>
                <select
                  id="psu-sort"
                  className="psu-sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="tier">Tier (Cao đến thấp)</option>
                  <option value="brand">Tên hãng (A – Z)</option>
                  <option value="watt-desc">Công suất (Cao đến thấp)</option>
                  <option value="year-desc">Năm ra mắt (Mới đến cũ)</option>
                </select>

                <button
                  className="psu-reset"
                  type="button"
                  onClick={resetFilters}
                  disabled={!hasActiveFilters}
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            </div>
          </div>

          <div className="psu-table-wrap">
            <table className="psu-table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Hãng / Model</th>
                  <th>Công suất</th>
                  <th>Năm</th>
                  <th>Chuẩn</th>
                  <th>Modular</th>
                  <th>Nền tảng / ODM</th>
                  <th>Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.length > 0 ? (
                  visibleRows.map((item) => (
                    <tr key={item._uid}>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        <span className={tierClass(item.tier)}>{item.tier || '—'}</span>
                        {item.limited && <span className="psu-limited">LIMITED</span>}
                      </td>
                      <td style={{ minWidth: '180px' }}>
                        <span className="psu-brand">{item.brand || 'Chưa rõ'}</span>
                        <span className="psu-sub psu-model">
                          {item._seriesText || 'Model chưa ghi rõ'}
                        </span>
                      </td>
                      <td className="psu-watt-cell">{formatWatts(item)}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>{item.year || '—'}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {item.atx || '—'}
                        {item.size && <span className="psu-sub">{item.size}</span>}
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>{item.modular || '—'}</td>
                      <td style={{ minWidth: '140px' }}>
                        {item.platform || '—'}
                        {item.odm && <span className="psu-sub">ODM: {item.odm}</span>}
                      </td>
                      <td className="psu-notes">{item.notes || '—'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '36px 16px' }}>
                      Không tìm thấy bộ nguồn nào khớp với bộ lọc hiện tại.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filtered.length > PAGE_SIZE && (
            <nav className="psu-pagination" aria-label="Phân trang PSU Tier List">
              <button type="button" onClick={() => setPage(1)} disabled={safePage === 1}>
                Đầu
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
              >
                Trước
              </button>

              {Array.from({ length: pageCount }, (_, i) => i + 1)
                .filter(
                  (number) =>
                    number === 1 || number === pageCount || Math.abs(number - safePage) <= 2
                )
                .map((number, index, items) => (
                  <React.Fragment key={number}>
                    {index > 0 && number - items[index - 1] > 1 && (
                      <span className="psu-ellipsis">…</span>
                    )}
                    <button
                      type="button"
                      onClick={() => setPage(number)}
                      aria-current={safePage === number ? 'page' : undefined}
                    >
                      {number}
                    </button>
                  </React.Fragment>
                ))}

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                disabled={safePage === pageCount}
              >
                Sau
              </button>
              <button
                type="button"
                onClick={() => setPage(pageCount)}
                disabled={safePage === pageCount}
              >
                Cuối
              </button>
            </nav>
          )}

          <p className="psu-footnote">
            Dữ liệu được giữ theo phân loại của nguồn PSU Tier List, bao gồm các biến thể có dấu *
            và trạng thái LIMITED. Tier là đánh giá từ nguồn dữ liệu, không phải kết quả kiểm định
            độc lập. {updated ? `Cập nhật dữ liệu: ${formatUpdatedDate(updated)}.` : ''}
          </p>
        </>
      )}
    </section>
  );
}