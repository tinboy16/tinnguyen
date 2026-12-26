
import type { Platform } from '../../data/hardware/types';

/**
 * Central compatibility groups.
 * Add new CPU generations and supported motherboard models here.
 * Exact BIOS revisions should be maintained per motherboard SKU in production data.
 */
export interface CompatibilityGroup {
  id: string;
  label: string;
  platform: Platform;
  socket: string;
  cpuGenerations: string[];
  cpuIds: string[];
  motherboardIds: string[];
  memoryTypes: ('DDR4' | 'DDR5')[];
}

export const compatibilityGroups: CompatibilityGroup[] = [
  {
    id:'amd-am5-ryzen-9000', label:'AMD AM5 / Ryzen 9000', platform:'AMD', socket:'AM5',
    cpuGenerations:['Ryzen 9000'], cpuIds:['cpu-amd-9800x3d','cpu-amd-9700x'],
    motherboardIds:['mb-x870e','mb-b650'], memoryTypes:['DDR5'],
  },
  {
    id:'amd-am5-ryzen-7000', label:'AMD AM5 / Ryzen 7000', platform:'AMD', socket:'AM5',
    cpuGenerations:['Ryzen 7000'], cpuIds:['cpu-amd-7800x3d'],
    motherboardIds:['mb-x870e','mb-b650'], memoryTypes:['DDR5'],
  },
  {
    id:'amd-am4-ryzen-5000', label:'AMD AM4 / Ryzen 5000', platform:'AMD', socket:'AM4',
    cpuGenerations:['Ryzen 5000'], cpuIds:['cpu-amd-5600'],
    motherboardIds:['mb-b550'], memoryTypes:['DDR4'],
  },
  {
    id:'intel-lga1851-ultra-200s', label:'Intel LGA1851 / Core Ultra 200S', platform:'Intel', socket:'LGA1851',
    cpuGenerations:['Core Ultra 200S'], cpuIds:['cpu-intel-265k','cpu-intel-245k'],
    motherboardIds:['mb-z890','mb-b860'], memoryTypes:['DDR5'],
  },
  {
    id:'intel-lga1700-core-14', label:'Intel LGA1700 / Core 14th Gen', platform:'Intel', socket:'LGA1700',
    cpuGenerations:['Core 14th Gen'], cpuIds:['cpu-intel-14700k','cpu-intel-14400f'],
    motherboardIds:['mb-z790d5','mb-b760d4'], memoryTypes:['DDR4','DDR5'],
  },
];

export function getCompatibilityGroup(cpuId?: string) {
  return compatibilityGroups.find(group => group.cpuIds.includes(cpuId || ''));
}
