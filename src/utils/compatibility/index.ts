import { getCompatibilityGroup } from './groups';
import type { Catalog, BuildSelection, PartCategory, CPU, Motherboard, RAM, GPU, PSU, Cooler, PCケース } from '../../data/hardware/types';

export type IssueLevel = 'error' | 'warning' | 'info';
export interface CompatibilityIssue { level: IssueLevel; title: string; detail: string; categories: PartCategory[]; }

export function getPart<T extends {id:string}>(items: T[], id?: string): T | undefined {
  return id ? items.find(item => item.id === id) : undefined;
}

export function checkCompatibility(catalog: Catalog, selection: BuildSelection): CompatibilityIssue[] {
  const issues: CompatibilityIssue[] = [];
  const cpu = getPart(catalog.cpu, selection.cpu) as CPU | undefined;
  const board = getPart(catalog.motherboard, selection.motherboard) as Motherboard | undefined;
  const ram = getPart(catalog.ram, selection.ram) as RAM | undefined;
  const gpu = getPart(catalog.gpu, selection.gpu) as GPU | undefined;
  const psu = getPart(catalog.psu, selection.psu) as PSU | undefined;
  const cooler = getPart(catalog.cooler, selection.cooler) as Cooler | undefined;
  const pcCase = getPart(catalog.case, selection.case) as PCケース | undefined;

  if (cpu && board) {
    if (cpu.socket !== board.socket) issues.push({level:'error',title:'CPU và Mainboard khác socket',detail:`CPU dùng ${cpu.socket}, Mainboard dùng ${board.socket}. Không thể lắp chung.`,categories:['cpu','motherboard']});
    else if (!board.supportedCpuGenerations.includes(cpu.generation)) issues.push({level:'error',title:'Mainboard chưa xác nhận hỗ trợ thế hệ CPU',detail:`${board.chipset} chưa có ${cpu.generation} trong danh sách hỗ trợ dữ liệu. Kiểm tra CPU Support List và BIOS của nhà sản xuất.`,categories:['cpu','motherboard']});
    else if (board.biosNote) issues.push({level:'warning',title:'Cần xác minh BIOS',detail:board.biosNote,categories:['cpu','motherboard']});
  }
  if (cpu && board && !cpu.supportedMemory.includes(board.memoryType)) {
    issues.push({level:'error',title:'Chuẩn RAM không phù hợp nền tảng CPU',detail:`CPU khai báo ${cpu.supportedMemory.join('/')} nhưng mainboard dùng ${board.memoryType}.`,categories:['cpu','motherboard','ram']});
  }
  if (board && ram && board.memoryType !== ram.memoryType) {
    issues.push({level:'error',title:'RAM sai thế hệ',detail:`Mainboard hỗ trợ ${board.memoryType}, RAM đang chọn là ${ram.memoryType}.`,categories:['motherboard','ram']});
  }
  if (cpu && cooler && !cooler.supportedSockets.includes(cpu.socket)) {
    issues.push({level:'error',title:'Tản nhiệt không hỗ trợ socket CPU',detail:`Tản nhiệt không có ngàm ${cpu.socket}.`,categories:['cpu','cooler']});
  }
  if (cpu && cooler && cooler.coolingCapacityW < cpu.tdpW) {
    issues.push({level:'warning',title:'Tản nhiệt có thể không đủ',detail:`Mức công suất tản khai báo ${cooler.coolingCapacityW}W thấp hơn TDP CPU ${cpu.tdpW}W.`,categories:['cpu','cooler']});
  }
  if (board && pcCase && !pcCase.supportedFormFactors.includes(board.formFactor)) {
    issues.push({level:'error',title:'Mainboard không vừa Case',detail:`Case không hỗ trợ form factor ${board.formFactor}.`,categories:['motherboard','case']});
  }
  if (gpu && pcCase && gpu.lengthMm > pcCase.maxGpuLengthMm) {
    issues.push({level:'error',title:'GPU quá dài so với Case',detail:`GPU dài ${gpu.lengthMm}mm, Case hỗ trợ tối đa ${pcCase.maxGpuLengthMm}mm.`,categories:['gpu','case']});
  }
  if (cooler?.kind === 'Air' && cooler.heightMm && pcCase && cooler.heightMm > pcCase.maxCoolerHeightMm) {
    issues.push({level:'error',title:'Tản khí quá cao so với Case',detail:`Tản cao ${cooler.heightMm}mm, Case hỗ trợ ${pcCase.maxCoolerHeightMm}mm.`,categories:['cooler','case']});
  }
  if (cooler?.kind === 'AIO' && cooler.radiatorSizeMm && pcCase && !pcCase.maxRadiatorMm.includes(cooler.radiatorSizeMm)) {
    issues.push({level:'error',title:'Case không hỗ trợ radiator đã chọn',detail:`Không thấy radiator ${cooler.radiatorSizeMm}mm trong danh sách hỗ trợ của Case.`,categories:['cooler','case']});
  }
  if (psu && pcCase && !pcCase.psuFormFactors.includes(psu.formFactor)) {
    issues.push({level:'error',title:'PSU không vừa Case',detail:`Case không hỗ trợ PSU ${psu.formFactor}.`,categories:['psu','case']});
  }
  if (gpu && psu) {
    const estimated = (cpu?.tdpW || 100) + gpu.boardPowerW + 100;
    if (psu.wattageW < estimated * 1.2) issues.push({level:'warning',title:'PSU có thể thiếu headroom',detail:`Tải sơ bộ khoảng ${estimated}W; nên kiểm tra khuyến nghị PSU của hãng GPU và transient power.`,categories:['cpu','gpu','psu']});
    const needed = gpu.powerConnectors;
    const hasConnector = needed.every(c => psu.connectors.includes(c));
    if (!hasConnector) issues.push({level:'error',title:'PSU thiếu đầu cấp nguồn GPU',detail:`GPU cần ${needed.join(', ')}; PSU catalog không khai báo đủ đầu nối tương ứng.`,categories:['gpu','psu']});
    if (psu.tier && /D|F|unknown|cần đối chiếu/i.test(psu.tier)) issues.push({level:'warning',title:'Kiểm tra chất lượng PSU',detail:`Tier PSU hiện là "${psu.tier}". Hãy đối chiếu review và PSU Tier List trước khi mua.`,categories:['psu']});
  }
  return issues;
}

export function filterCompatible(catalog: Catalog, selection: BuildSelection, category: PartCategory) {
  const cpu = getPart(catalog.cpu, selection.cpu);
  const board = getPart(catalog.motherboard, selection.motherboard);
  const pcCase = getPart(catalog.case, selection.case);
  switch (category) {
    case 'motherboard': {
      const group = getCompatibilityGroup(selection.cpu);
      return catalog.motherboard.filter(m =>
        !cpu || (!!group && group.motherboardIds.includes(m.id) &&
          m.socket === cpu.socket &&
          m.supportedCpuGenerations.includes(cpu.generation) &&
          cpu.supportedMemory.includes(m.memoryType))
      );
    }
    case 'ram':
      return catalog.ram.filter(r => (!board || r.memoryType === board.memoryType) && (!cpu || cpu.supportedMemory.includes(r.memoryType)));
    case 'cooler':
      return catalog.cooler.filter(c => !cpu || c.supportedSockets.includes(cpu.socket));
    case 'case':
      return catalog.case.filter(c => (!board || c.supportedFormFactors.includes(board.formFactor)));
    case 'gpu':
      return catalog.gpu.filter(g => !pcCase || g.lengthMm <= pcCase.maxGpuLengthMm);
    case 'psu':
      return catalog.psu.filter(p => {
        const gpu = getPart(catalog.gpu, selection.gpu);
        return !gpu || gpu.powerConnectors.every(connector => p.connectors.includes(connector));
      });
    default:
      return catalog[category] as any[];
  }
}

export function getEstimatedWattage(catalog: Catalog, selection: BuildSelection): number {
  const cpu = getPart(catalog.cpu, selection.cpu);
  const gpu = getPart(catalog.gpu, selection.gpu);
  return (cpu?.tdpW || 0) + (gpu?.boardPowerW || 0) + 100;
}
