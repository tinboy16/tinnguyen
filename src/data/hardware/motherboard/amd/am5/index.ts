import type { Motherboard } from '../../../types';

export const motherboard_amd_am5: Motherboard[] = [
  { id:'mb-x870e', category:'motherboard', name:'X870E ATX (DDR5)', brand:'AMD platform', platform:'AMD', socket:'AM5', chipset:'X870E', memoryType:'DDR5', formFactor:'ATX', supportedCpuGenerations:['Ryzen 7000','Ryzen 8000G','Ryzen 9000'], m2Slots:4, priceVnd:9500000 },
  { id:'mb-b650', category:'motherboard', name:'B650 ATX (DDR5)', brand:'AMD platform', platform:'AMD', socket:'AM5', chipset:'B650', memoryType:'DDR5', formFactor:'ATX', supportedCpuGenerations:['Ryzen 7000','Ryzen 8000G','Ryzen 9000'], biosNote:'Một số CPU có thể cần BIOS phù hợp; kiểm tra CPU Support List của hãng.', m2Slots:3, priceVnd:4800000 },
];
