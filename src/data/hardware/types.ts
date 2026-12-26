export type Platform = 'AMD' | 'Intel';
export type PartCategory =
  | 'cpu' | 'motherboard' | 'ram' | 'gpu' | 'storage'
  | 'psu' | 'cooler' | 'case' | 'caseFan';

export interface BasePart {
  id: string;
  name: string;
  brand: string;
  /** Giá tham khảo tại Việt Nam (VND). Giữ priceVnd để tương thích dữ liệu cũ. */
  priceVnd?: number;
  /** Giá tham khảo quốc tế (USD). Không tự suy ra từ giá Việt Nam. */
  priceUsd?: number;
  /** Nguồn và thời điểm cập nhật của từng thị trường. */
  pricing?: {
    vn?: { amount: number; currency: 'VND'; sourceName?: string; sourceUrl?: string; updatedAt?: string };
    intl?: { amount: number; currency: 'USD'; sourceName?: string; sourceUrl?: string; updatedAt?: string };
  };
  url?: string;
  notes?: string;
}

export interface CPU extends BasePart {
  category: 'cpu';
  platform: Platform;
  socket: string;
  generation: string;
  tdpW: number;
  supportedMemory: ('DDR4' | 'DDR5')[];
}
export interface Motherboard extends BasePart {
  category: 'motherboard';
  platform: Platform;
  socket: string;
  chipset: string;
  memoryType: 'DDR4' | 'DDR5';
  formFactor: 'E-ATX' | 'ATX' | 'Micro-ATX' | 'Mini-ITX';
  supportedCpuGenerations: string[];
  biosNote?: string;
  m2Slots: number;
}
export interface RAM extends BasePart {
  category: 'ram';
  memoryType: 'DDR4' | 'DDR5';
  capacityGb: number;
  speedMhz: number;
  sticks: number;
}
export interface GPU extends BasePart {
  category: 'gpu';
  tier?: string;
  vramGb: number;
  lengthMm: number;
  boardPowerW: number;
  powerConnectors: string[];
  interface: string;
}
export interface Storage extends BasePart {
  category: 'storage';
  kind: 'NVMe M.2' | 'SATA SSD' | 'HDD';
  capacityGb: number;
  pcieGeneration?: string;
}
export interface PSU extends BasePart {
  category: 'psu';
  tier?: string;
  wattageW: number;
  efficiency?: string;
  connectors: string[];
  formFactor: 'ATX' | 'SFX' | 'SFX-L';
}
export interface Cooler extends BasePart {
  category: 'cooler';
  supportedSockets: string[];
  coolingCapacityW: number;
  kind: 'Air' | 'AIO';
  radiatorSizeMm?: number;
  heightMm?: number;
}
export interface PCケース extends BasePart {
  category: 'case';
  supportedFormFactors: ('E-ATX' | 'ATX' | 'Micro-ATX' | 'Mini-ITX')[];
  maxGpuLengthMm: number;
  maxCoolerHeightMm: number;
  maxRadiatorMm: number[];
  psuFormFactors: ('ATX' | 'SFX' | 'SFX-L')[];
}
export interface CaseFan extends BasePart {
  category: 'caseFan';
  sizeMm: 120 | 140;
  airflowCfm?: number;
}
export type HardwarePart = CPU | Motherboard | RAM | GPU | Storage | PSU | Cooler | PCケース | CaseFan;
export type Catalog = {
  cpu: CPU[];
  motherboard: Motherboard[];
  ram: RAM[];
  gpu: GPU[];
  storage: Storage[];
  psu: PSU[];
  cooler: Cooler[];
  case: PCケース[];
  caseFan: CaseFan[];
};
export type BuildSelection = Partial<Record<PartCategory, string>>;
export type BuildPrices = Partial<Record<PartCategory, number>>;
export type PriceMarket = 'VN' | 'INTL';
