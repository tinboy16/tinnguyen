import type { Catalog } from '../types';
import { cpu_amd_am5_ryzen_9000 } from '../cpu/amd/am5/ryzen-9000';
import { cpu_amd_am5_ryzen_7000 } from '../cpu/amd/am5/ryzen-7000';
import { cpu_amd_am4_ryzen_5000 } from '../cpu/amd/am4/ryzen-5000';
import { cpu_intel_lga1851_core_ultra_200s } from '../cpu/intel/lga1851/core-ultra-200s';
import { cpu_intel_lga1700_core_14th_gen } from '../cpu/intel/lga1700/core-14th-gen';
import { motherboard_amd_am5 } from '../motherboard/amd/am5';
import { motherboard_amd_am4 } from '../motherboard/amd/am4';
import { motherboard_intel_lga1851 } from '../motherboard/intel/lga1851';
import { motherboard_intel_lga1700 } from '../motherboard/intel/lga1700';
import { ram_ddr5 } from '../ram/ddr5';
import { ram_ddr4 } from '../ram/ddr4';
import { gpu_nvidia_rtx_50 } from '../gpu/nvidia/rtx-50';
import { gpu_amd_rx_9000 } from '../gpu/amd/rx-9000';
import { gpu_nvidia_rtx_40 } from '../gpu/nvidia/rtx-40';
import { storage_nvme } from '../storage/nvme';
import { storage_sata } from '../storage/sata';
import { psu_atx } from '../psu/atx';
import { cooler_air } from '../cooler/air';
import { cooler_aio } from '../cooler/aio';
import { case_atx } from '../case/atx';
import { case_matx } from '../case/matx';
import { case_itx } from '../case/itx';
import { caseFan_120mm } from '../caseFan/120mm';
import { caseFan_140mm } from '../caseFan/140mm';

export const hardwareCatalog: Catalog = {
  cpu: [
    ...cpu_amd_am5_ryzen_9000,
    ...cpu_amd_am5_ryzen_7000,
    ...cpu_amd_am4_ryzen_5000,
    ...cpu_intel_lga1851_core_ultra_200s,
    ...cpu_intel_lga1700_core_14th_gen,
  ],
  motherboard: [
    ...motherboard_amd_am5,
    ...motherboard_amd_am4,
    ...motherboard_intel_lga1851,
    ...motherboard_intel_lga1700,
  ],
  ram: [...ram_ddr5, ...ram_ddr4],
  gpu: [...gpu_nvidia_rtx_50, ...gpu_amd_rx_9000, ...gpu_nvidia_rtx_40],
  storage: [...storage_nvme, ...storage_sata],
  psu: [...psu_atx],
  cooler: [...cooler_air, ...cooler_aio],
  case: [...case_atx, ...case_matx, ...case_itx],
  caseFan: [...caseFan_120mm, ...caseFan_140mm],
};
