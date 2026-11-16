import React, { useEffect, useMemo, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

const PAGE_SIZE = 25;
const TIER_ORDER = ['S+', 'S', 'S-', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E', 'F'];

function tierSort(a, b) {
  const clean = (v) => String(v || '').replace(/\*/g, '').trim().toUpperCase();
  const ia = TIER_ORDER.indexOf(clean(a));
  const ib = TIER_ORDER.indexOf(clean(b));
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || String(a).localeCompare(String(b));
}

function tierClass(tier) {
  const value = String(tier || 'unknown').toLowerCase().replace(/\*/g, '').trim()
    .replace(/\+/g, '-plus').replace(/-/g, '-minus').replace(/[^a-z0-9-]/g, '');
  return `gpu-tier-badge gpu-tier-${value || 'unknown'}`;
}

function firstValue(...values) {
  return values.find((v) => v !== undefined && v !== null && v !== '');
}

function normalizeGPU(item, index) {
  const name = firstValue(item.name, item.model, item.title, item.product, 'GPU chưa rõ');
  const manufacturer = firstValue(item.manufacturer, item.vendor, item.gpuManufacturer, item.brand, 'Chưa rõ');
  const brand = firstValue(item.brand, item.boardPartner, item.aib, '');
  const vram = Number(firstValue(item.vram, item.vramGB, item.memory, item.memoryGB, 0));
  const power = Number(firstValue(item.powerWatts, item.tdp, item.tbPower, item.boardPower, item.power, 0));
  const architecture = firstValue(item.architecture, item.microarchitecture, 'Chưa rõ');
  const tier = firstValue(item.tier, item.grade, 'Chưa xếp hạng');
  const searchable = [name, manufacturer, brand, architecture, tier, item.series, item.generation, item.notes]
    .filter(Boolean).join(' ').toLocaleLowerCase('vi');
  return { ...item, _uid: item.id ?? `${name}-${index}`, name, manufacturer, brand, vram, power, architecture, tier, _search: searchable };
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('vi-VN');
}

export default function GPUTierList({ onSelectGPU }) {
  const dataUrl = useBaseUrl('/data/gpu-database.json');
  const [database, setDatabase] = useState([]);
  const [updated, setUpdated] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [manufacturer, setManufacturer] = useState('all');
  const [tier, setTier] = useState('all');
  const [vram, setVram] = useState('all');
  const [architecture, setArchitecture] = useState('all');
  const [sort, setSort] = useState('tier');
  const [page, setPage] = useState(1);

  function loadData(signal) {
    setLoading(true);
    setError('');
    fetch(dataUrl, signal ? { signal } : undefined)
      .then((response) => {
        if (!response.ok) throw new Error(`Không tải được dữ liệu (HTTP ${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (!data || !Array.isArray(data.gpus)) throw new Error('File JSON không có mảng "gpus" hợp lệ.');
        setDatabase(data.gpus.map(normalizeGPU));
        setUpdated(data.updated || '');
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu.');
        setLoading(false);
      });
  }

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, [dataUrl]);

  const manufacturers = useMemo(() => [...new Set(database.map((g) => g.manufacturer))].sort(), [database]);
  const tiers = useMemo(() => [...new Set(database.map((g) => g.tier))].sort(tierSort), [database]);
  const architectures = useMemo(() => [...new Set(database.map((g) => g.architecture))].sort(), [database]);
  const vramOptions = useMemo(() => [...new Set(database.map((g) => g.vram).filter((v) => v > 0))].sort((a, b) => a - b), [database]);

  const filtered = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase('vi');
    const rows = database.filter((gpu) => {
      if (keyword && !gpu._search.includes(keyword)) return false;
      if (manufacturer !== 'all' && gpu.manufacturer !== manufacturer) return false;
      if (tier !== 'all' && gpu.tier !== tier) return false;
      if (vram !== 'all' && gpu.vram !== Number(vram)) return false;
      if (architecture !== 'all' && gpu.architecture !== architecture) return false;
      return true;
    });
    return [...rows].sort((a, b) => {
      if (sort === 'tier') return tierSort(a.tier, b.tier) || a.name.localeCompare(b.name);
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'vram-desc') return b.vram - a.vram || a.name.localeCompare(b.name);
      if (sort === 'power-desc') return b.power - a.power || a.name.localeCompare(b.name);
      if (sort === 'manufacturer') return a.manufacturer.localeCompare(b.manufacturer) || a.name.localeCompare(b.name);
      return 0;
    });
  }, [database, search, manufacturer, tier, vram, architecture, sort]);

  useEffect(() => { setPage(1); }, [search, manufacturer, tier, vram, architecture, sort]);

  const hasActiveFilters = search.trim() !== '' || manufacturer !== 'all' || tier !== 'all' ||
    vram !== 'all' || architecture !== 'all' || sort !== 'tier';
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function resetFilters() {
    setSearch('');
    setManufacturer('all');
    setTier('all');
    setVram('all');
    setArchitecture('all');
    setSort('tier');
    setPage(1);
  }

  function selectGPU(gpu) {
    if (typeof onSelectGPU !== 'function') return;
    onSelectGPU({
      id: gpu.id ?? gpu._uid, name: gpu.name, manufacturer: gpu.manufacturer, brand: gpu.brand,
      tier: gpu.tier, vram: gpu.vram, architecture: gpu.architecture, powerWatts: gpu.power, ...gpu,
    });
  }

  return (
    <section className="gpu-explorer">
      <style>{`
        .gpu-explorer{--gx-border:var(--ifm-color-emphasis-200);--gx-muted:var(--ifm-color-emphasis-700);--gx-panel:var(--ifm-card-background-color,var(--ifm-background-surface-color));color:var(--ifm-font-color-base);margin:1.5rem 0;font-family:var(--ifm-font-family-base)}
        .gpu-explorer *{box-sizing:border-box}
        .gpu-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px}
        .gpu-stat{padding:15px 17px;border:1px solid var(--gx-border);border-radius:13px;background:var(--gx-panel)}
        .gpu-stat strong{display:block;color:var(--ifm-color-primary);font-size:1.55rem;line-height:1.2;font-weight:800}
        .gpu-stat span{display:block;margin-top:4px;color:var(--gx-muted);font-size:.82rem}
        .gpu-controls{padding:20px;border:1px solid var(--gx-border);border-radius:16px;background:var(--gx-panel);margin-bottom:16px;box-shadow:0 5px 18px rgba(20,30,50,.035)}
        .gpu-controls-heading{display:flex;align-items:center;gap:9px;margin:0 0 15px;font-size:.82rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--gx-muted)}
        .gpu-controls-heading:before{content:"";width:4px;height:17px;border-radius:5px;background:var(--ifm-color-primary)}
        .gpu-control-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
        .gpu-control{min-width:0}
        .gpu-control-search{grid-column:1/-1}
        .gpu-control label{display:block;margin:0 0 7px;color:var(--gx-muted);font-size:.73rem;font-weight:750;letter-spacing:.035em;text-transform:uppercase}
        .gpu-control input,.gpu-control select,.gpu-sort{display:block;width:100%;height:44px;padding:0 13px;border:1px solid var(--gx-border);border-radius:10px;background:var(--ifm-background-color);color:var(--ifm-font-color-base);font:inherit;font-size:.88rem;transition:border-color .16s,box-shadow .16s}
        .gpu-control input::placeholder{color:var(--ifm-color-emphasis-600)}
        .gpu-control select,.gpu-sort{cursor:pointer}
        .gpu-control input:hover,.gpu-control select:hover,.gpu-sort:hover{border-color:var(--ifm-color-emphasis-500)}
        .gpu-control input:focus,.gpu-control select:focus,.gpu-sort:focus{outline:none;border-color:var(--ifm-color-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--ifm-color-primary) 16%,transparent)}
        .gpu-search-wrap{position:relative}
        .gpu-search-wrap input{height:48px;padding-right:42px}
        .gpu-clear{position:absolute;right:9px;top:50%;transform:translateY(-50%);width:27px;height:27px;border:0;border-radius:7px;background:var(--ifm-color-emphasis-200);color:var(--gx-muted);cursor:pointer;font-size:13px}
        .gpu-clear:hover{background:var(--ifm-color-emphasis-300)}
        .gpu-toolbar{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-top:17px;padding-top:15px;border-top:1px solid var(--gx-border)}
        .gpu-result-count{color:var(--gx-muted);font-size:.86rem}
        .gpu-result-count strong{color:var(--ifm-font-color-base);font-weight:800}
        .gpu-toolbar-actions{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
        .gpu-toolbar-actions label{color:var(--gx-muted);font-size:.82rem;font-weight:650}
        .gpu-sort{width:auto;min-width:205px;height:40px}
        .gpu-reset,.gpu-select{min-height:40px;padding:0 14px;border:1px solid var(--gx-border);border-radius:9px;background:var(--ifm-background-color);color:var(--ifm-font-color-base);font-size:.83rem;font-weight:700;cursor:pointer;transition:background .15s,border-color .15s,transform .15s}
        .gpu-reset:hover:not(:disabled){border-color:var(--ifm-color-danger);background:var(--ifm-color-emphasis-100)}
        .gpu-reset:disabled{opacity:.38;cursor:not-allowed}
        .gpu-select{background:var(--ifm-color-primary);border-color:var(--ifm-color-primary);color:#fff;white-space:nowrap}
        .gpu-select:hover{filter:brightness(.94);transform:translateY(-1px)}
        .gpu-table-wrap{width:100%;overflow-x:auto;border:1px solid var(--gx-border);border-radius:13px;background:var(--gx-panel)}
        .gpu-explorer table.gpu-table{display:table!important;width:100%!important;min-width:850px;border-collapse:collapse!important;border:0!important;margin:0!important;font-size:.87rem}
        .gpu-explorer .gpu-table tr{background:transparent!important;border:0!important}
        .gpu-explorer .gpu-table tbody tr:hover{background:var(--ifm-color-emphasis-100)!important}
        .gpu-explorer .gpu-table th{padding:12px 14px!important;background:var(--ifm-color-emphasis-100)!important;color:var(--gx-muted);font-size:.72rem;font-weight:800;letter-spacing:.045em;text-transform:uppercase;white-space:nowrap;border:0!important;border-bottom:1px solid var(--gx-border)!important}
        .gpu-explorer .gpu-table td{padding:13px 14px!important;border:0!important;border-bottom:1px solid var(--gx-border)!important;vertical-align:middle}
        .gpu-explorer .gpu-table tbody tr:last-child td{border-bottom:0!important}
        .gpu-name{display:block;font-weight:750}.gpu-sub{display:block;margin-top:3px;color:var(--gx-muted);font-size:.78rem}
        .gpu-number{white-space:nowrap;font-weight:700;font-variant-numeric:tabular-nums}
        .gpu-tier-badge{display:inline-flex;align-items:center;justify-content:center;min-width:42px;padding:4px 8px;border-radius:7px;font-size:.77rem;font-weight:850;background:var(--ifm-color-emphasis-200);color:var(--ifm-font-color-base)}
        .gpu-tier-s-plus,.gpu-tier-s,.gpu-tier-s-minus,.gpu-tier-a-plus,.gpu-tier-a,.gpu-tier-a-minus{background:#d9f5e2;color:#176534;border:1px solid #b5e7c4}
        .gpu-tier-b-plus,.gpu-tier-b,.gpu-tier-b-minus{background:#e0edff;color:#2454a3;border:1px solid #c7dcff}
        .gpu-tier-c-plus,.gpu-tier-c,.gpu-tier-c-minus{background:#fff3d5;color:#89580b;border:1px solid #f5dfaa}
        .gpu-tier-d,.gpu-tier-e{background:#ffeadc;color:#99451b;border:1px solid #f4d0b9}
        .gpu-tier-f{background:#ffe1e1;color:#a12d2d;border:1px solid #f4c0c0}
        [data-theme='dark'] .gpu-tier-s-plus,[data-theme='dark'] .gpu-tier-s,[data-theme='dark'] .gpu-tier-s-minus,[data-theme='dark'] .gpu-tier-a-plus,[data-theme='dark'] .gpu-tier-a,[data-theme='dark'] .gpu-tier-a-minus{background:rgba(34,197,94,.16);color:#9ae6b4;border-color:rgba(34,197,94,.3)}
        [data-theme='dark'] .gpu-tier-b-plus,[data-theme='dark'] .gpu-tier-b,[data-theme='dark'] .gpu-tier-b-minus{background:rgba(59,130,246,.16);color:#a8caff;border-color:rgba(59,130,246,.3)}
        [data-theme='dark'] .gpu-tier-c-plus,[data-theme='dark'] .gpu-tier-c,[data-theme='dark'] .gpu-tier-c-minus{background:rgba(234,179,8,.16);color:#f9df7b;border-color:rgba(234,179,8,.3)}
        [data-theme='dark'] .gpu-tier-d,[data-theme='dark'] .gpu-tier-e{background:rgba(249,115,22,.16);color:#ffc18d;border-color:rgba(249,115,22,.3)}
        [data-theme='dark'] .gpu-tier-f{background:rgba(239,68,68,.16);color:#ffaaaa;border-color:rgba(239,68,68,.3)}
        .gpu-state,.gpu-error{padding:26px;border:1px solid var(--gx-border);border-radius:12px;background:var(--gx-panel);text-align:center}
        .gpu-error{border-color:var(--ifm-color-danger)}.gpu-retry{margin-top:10px;padding:8px 15px;border:0;border-radius:8px;background:var(--ifm-color-primary);color:#fff;font-weight:700;cursor:pointer}
        .gpu-pagination{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;margin:18px 0}
        .gpu-pagination button{min-width:36px;height:36px;padding:0 11px;border:1px solid var(--gx-border);border-radius:8px;background:var(--gx-panel);color:var(--ifm-font-color-base);font-weight:650;cursor:pointer}
        .gpu-pagination button:disabled{opacity:.4;cursor:not-allowed}
        .gpu-pagination button[aria-current='page']{background:var(--ifm-color-primary);border-color:var(--ifm-color-primary);color:#fff}
        .gpu-footnote{margin-top:12px;color:var(--gx-muted);font-size:.77rem;line-height:1.55}
        @media(max-width:850px){.gpu-control-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:560px){.gpu-summary{grid-template-columns:1fr 1fr}.gpu-controls{padding:15px}.gpu-control-grid{grid-template-columns:1fr}.gpu-toolbar{align-items:stretch;flex-direction:column}.gpu-toolbar-actions{display:grid;grid-template-columns:auto minmax(0,1fr) auto;width:100%}.gpu-sort{min-width:0;width:100%}}
      `}</style>

      {loading ? <div className="gpu-state">Đang tải dữ liệu GPU Tier List...</div> : error ? (
        <div className="gpu-error">
          <strong>Không thể tải GPU Tier List</strong><p>{error}</p>
          <p className="gpu-sub">Kiểm tra file <code>static/data/gpu-database.json</code>.</p>
          <button type="button" className="gpu-retry" onClick={() => loadData()}>Thử lại</button>
        </div>
      ) : <>
        <div className="gpu-summary">
          <div className="gpu-stat"><strong>{database.length.toLocaleString('vi-VN')}</strong><span>GPU trong dữ liệu</span></div>
          <div className="gpu-stat"><strong>{tiers.length}</strong><span>Mức Tier phân loại</span></div>
          <div className="gpu-stat"><strong>{filtered.length.toLocaleString('vi-VN')}</strong><span>Kết quả phù hợp</span></div>
        </div>

        <div className="gpu-controls">
          <div className="gpu-controls-heading">Bộ lọc GPU</div>
          <div className="gpu-control-grid">
            <div className="gpu-control gpu-control-search">
              <label htmlFor="gpu-search">Tìm kiếm nhanh</label>
              <div className="gpu-search-wrap">
                <input id="gpu-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm theo tên GPU, hãng sản xuất hoặc kiến trúc..." />
                {search && <button type="button" className="gpu-clear" onClick={() => setSearch('')} aria-label="Xóa từ khóa">✕</button>}
              </div>
            </div>
            <div className="gpu-control"><label htmlFor="gpu-manufacturer">Nhà sản xuất</label>
              <select id="gpu-manufacturer" value={manufacturer} onChange={(e) => setManufacturer(e.target.value)}>
                <option value="all">Tất cả hãng</option>{manufacturers.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div className="gpu-control"><label htmlFor="gpu-tier">Mức Tier</label>
              <select id="gpu-tier" value={tier} onChange={(e) => setTier(e.target.value)}>
                <option value="all">Tất cả Tier</option>{tiers.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div className="gpu-control"><label htmlFor="gpu-vram">Dung lượng VRAM</label>
              <select id="gpu-vram" value={vram} onChange={(e) => setVram(e.target.value)}>
                <option value="all">Tất cả VRAM</option>{vramOptions.map((v) => <option key={v} value={v}>{v} GB</option>)}
              </select>
            </div>
            <div className="gpu-control"><label htmlFor="gpu-architecture">Kiến trúc</label>
              <select id="gpu-architecture" value={architecture} onChange={(e) => setArchitecture(e.target.value)}>
                <option value="all">Tất cả kiến trúc</option>{architectures.map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="gpu-toolbar">
            <span className="gpu-result-count">Hiển thị <strong>{filtered.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–{Math.min(safePage * PAGE_SIZE, filtered.length)}</strong> trên tổng số <strong>{filtered.length.toLocaleString('vi-VN')}</strong> GPU</span>
            <div className="gpu-toolbar-actions">
              <label htmlFor="gpu-sort">Sắp xếp</label>
              <select id="gpu-sort" className="gpu-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="tier">Tier (Cao đến thấp)</option><option value="name">Tên GPU (A–Z)</option>
                <option value="manufacturer">Hãng (A–Z)</option><option value="vram-desc">VRAM (Cao đến thấp)</option>
                <option value="power-desc">Công suất (Cao đến thấp)</option>
              </select>
              <button type="button" className="gpu-reset" onClick={resetFilters} disabled={!hasActiveFilters}>Đặt lại</button>
            </div>
          </div>
        </div>

        <div className="gpu-table-wrap">
          <table className="gpu-table"><thead><tr><th>Tier</th><th>Hãng / Model</th><th>VRAM</th><th>Kiến trúc</th><th>Công suất</th>{onSelectGPU && <th>Chọn GPU</th>}</tr></thead>
            <tbody>{visibleRows.length ? visibleRows.map((gpu) => <tr key={gpu._uid}>
              <td style={{ whiteSpace: 'nowrap' }}><span className={tierClass(gpu.tier)}>{gpu.tier}</span></td>
              <td style={{ minWidth: 190 }}><span className="gpu-name">{gpu.name}</span><span className="gpu-sub">{gpu.manufacturer}{gpu.brand ? ` · ${gpu.brand}` : ''}</span></td>
              <td className="gpu-number">{gpu.vram ? `${gpu.vram} GB` : '—'}</td><td>{gpu.architecture || '—'}</td>
              <td className="gpu-number">{gpu.power ? `${gpu.power}W` : '—'}</td>
              {onSelectGPU && <td><button type="button" className="gpu-select" onClick={() => selectGPU(gpu)}>Chọn GPU</button></td>}
            </tr>) : <tr><td colSpan={onSelectGPU ? 6 : 5} style={{ textAlign: 'center', padding: 36 }}>Không tìm thấy GPU phù hợp với bộ lọc hiện tại.</td></tr>}</tbody>
          </table>
        </div>

        {filtered.length > PAGE_SIZE && <nav className="gpu-pagination" aria-label="Phân trang GPU Tier List">
          <button type="button" onClick={() => setPage(1)} disabled={safePage === 1}>Đầu</button>
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1}>Trước</button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).filter((n) => n === 1 || n === pageCount || Math.abs(n - safePage) <= 2).map((n) =>
            <button key={n} type="button" onClick={() => setPage(n)} aria-current={safePage === n ? 'page' : undefined}>{n}</button>)}
          <button type="button" onClick={() => setPage((p) => Math.min(pageCount, p + 1))} disabled={safePage === pageCount}>Sau</button>
          <button type="button" onClick={() => setPage(pageCount)} disabled={safePage === pageCount}>Cuối</button>
        </nav>}
        <p className="gpu-footnote">Tier là phân loại tham khảo từ nguồn dữ liệu, không phải kết quả kiểm định độc lập. Công suất là mức tiêu thụ điện tham chiếu của GPU, không phải công suất PSU khuyến nghị.{updated ? ` Cập nhật dữ liệu: ${formatDate(updated)}.` : ''}</p>
      </>}
    </section>
  );
}
