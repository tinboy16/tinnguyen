import type { GPU } from '../../../types';

export const gpu_nvidia_rtx_50: GPU[] = [
  { id:'gpu-rtx5090', category:'gpu', name:'GeForce RTX 5090 32GB', brand:'NVIDIA', tier:'Tier tham khảo: flagship', vramGb:32, lengthMm:360, boardPowerW:575, powerConnectors:['12V-2x6'], interface:'PCIe 5.0 x16', priceVnd:95000000 },
  { id:'gpu-rtx5080', category:'gpu', name:'GeForce RTX 5080 16GB', brand:'NVIDIA', tier:'Tier tham khảo: high-end', vramGb:16, lengthMm:330, boardPowerW:360, powerConnectors:['12V-2x6'], interface:'PCIe 5.0 x16', priceVnd:42000000 },
  { id:'gpu-rtx5070ti', category:'gpu', name:'GeForce RTX 5070 Ti 16GB', brand:'NVIDIA', tier:'Tier tham khảo: upper high-end', vramGb:16, lengthMm:330, boardPowerW:300, powerConnectors:['12V-2x6'], interface:'PCIe 5.0 x16', priceVnd:27000000 },
  { id:'gpu-rtx5070', category:'gpu', name:'GeForce RTX 5070 12GB', brand:'NVIDIA', tier:'Tier tham khảo: upper mid-range', vramGb:12, lengthMm:300, boardPowerW:250, powerConnectors:['12V-2x6'], interface:'PCIe 5.0 x16', priceVnd:19000000 },
];
