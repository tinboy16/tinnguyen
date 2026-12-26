import type { PSU } from '../../types';

export const psu_atx: PSU[] = [
  { id:'psu-850-gold', category:'psu', name:'850W 80+ Gold ATX 3.x', brand:'PSU', tier:'Tier cần đối chiếu database', wattageW:850, efficiency:'80+ Gold', connectors:['12V-2x6','2x8-pin','8-pin'], formFactor:'ATX', priceVnd:3800000 },
  { id:'psu-1000-gold', category:'psu', name:'1000W 80+ Gold ATX 3.x', brand:'PSU', tier:'Tier cần đối chiếu database', wattageW:1000, efficiency:'80+ Gold', connectors:['12V-2x6','2x8-pin','8-pin'], formFactor:'ATX', priceVnd:5200000 },
  { id:'psu-650-bronze', category:'psu', name:'650W 80+ Bronze', brand:'PSU', tier:'Tier cần đối chiếu database', wattageW:650, efficiency:'80+ Bronze', connectors:['2x8-pin','8-pin'], formFactor:'ATX', priceVnd:1700000 },
  { id:'psu-750-gold', category:'psu', name:'750W 80+ Gold', brand:'PSU', tier:'Tier cần đối chiếu database', wattageW:750, efficiency:'80+ Gold', connectors:['2x8-pin','8-pin'], formFactor:'ATX', priceVnd:2900000 },
];
