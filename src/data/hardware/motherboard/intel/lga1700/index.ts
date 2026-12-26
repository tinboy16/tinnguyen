import type { Motherboard } from '../../../types';

export const motherboard_intel_lga1700: Motherboard[] = [
  { id:'mb-z790d5', category:'motherboard', name:'Z790 ATX (DDR5)', brand:'Intel platform', platform:'Intel', socket:'LGA1700', chipset:'Z790', memoryType:'DDR5', formFactor:'ATX', supportedCpuGenerations:['Core 12th Gen','Core 13th Gen','Core 14th Gen'], biosNote:'Kiểm tra phiên bản BIOS cho CPU thế hệ 13/14.', m2Slots:4, priceVnd:6500000 },
  { id:'mb-b760d4', category:'motherboard', name:'B760 mATX (DDR4)', brand:'Intel platform', platform:'Intel', socket:'LGA1700', chipset:'B760', memoryType:'DDR4', formFactor:'Micro-ATX', supportedCpuGenerations:['Core 12th Gen','Core 13th Gen','Core 14th Gen'], biosNote:'Kiểm tra BIOS trước khi lắp CPU thế hệ mới.', m2Slots:2, priceVnd:3200000 },
];
