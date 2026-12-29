import {translate} from '@docusaurus/Translate';
import { getCompatibilityGroup } from './groups';
import { localizeBiosNote, localizeTier } from '../hardwareLabels';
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
    if (cpu.socket !== board.socket) issues.push({level:'error',title:translate({id:'pcBuilder.issue.cpuBoardSocket.title',message:'CPU và Mainboard khác socket'}),detail:translate({id:'pcBuilder.issue.cpuBoardSocket.detail',message:'CPU dùng {cpuSocket}, Mainboard dùng {boardSocket}. Không thể lắp chung.'},{cpuSocket:cpu.socket,boardSocket:board.socket}),categories:['cpu','motherboard']});
    else if (!board.supportedCpuGenerations.includes(cpu.generation)) issues.push({level:'error',title:translate({id:'pcBuilder.issue.supportedGeneration.title',message:'Mainboard chưa xác nhận hỗ trợ thế hệ CPU'}),detail:translate({id:'pcBuilder.issue.supportedGeneration.detail',message:'{chipset} chưa có {generation} trong danh sách hỗ trợ dữ liệu. Kiểm tra CPU Support List và BIOS của nhà sản xuất.'},{chipset:board.chipset,generation:cpu.generation}),categories:['cpu','motherboard']});
    else if (board.biosNote) issues.push({level:'warning',title:translate({id:'pcBuilder.issue.biosVerification.title',message:'Cần xác minh BIOS'}),detail:localizeBiosNote(board.biosNote) ?? board.biosNote,categories:['cpu','motherboard']});
  }
  if (cpu && board && !cpu.supportedMemory.includes(board.memoryType)) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.cpuMemoryPlatform.title',message:'Chuẩn RAM không phù hợp nền tảng CPU'}),detail:translate({id:'pcBuilder.issue.cpuMemoryPlatform.detail',message:'CPU khai báo {cpuMemory} nhưng mainboard dùng {boardMemory}.'},{cpuMemory:cpu.supportedMemory.join('/'),boardMemory:board.memoryType}),categories:['cpu','motherboard','ram']});
  }
  if (board && ram && board.memoryType !== ram.memoryType) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.ramGeneration.title',message:'RAM sai thế hệ'}),detail:translate({id:'pcBuilder.issue.ramGeneration.detail',message:'Mainboard hỗ trợ {boardMemory}, RAM đang chọn là {ramMemory}.'},{boardMemory:board.memoryType,ramMemory:ram.memoryType}),categories:['motherboard','ram']});
  }
  if (cpu && cooler && !cooler.supportedSockets.includes(cpu.socket)) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.coolerSocket.title',message:'Tản nhiệt không hỗ trợ socket CPU'}),detail:translate({id:'pcBuilder.issue.coolerSocket.detail',message:'Tản nhiệt không có ngàm {cpuSocket}.'},{cpuSocket:cpu.socket}),categories:['cpu','cooler']});
  }
  if (cpu && cooler && cooler.coolingCapacityW < cpu.tdpW) {
    issues.push({level:'warning',title:translate({id:'pcBuilder.issue.coolerCapacity.title',message:'Tản nhiệt có thể không đủ'}),detail:translate({id:'pcBuilder.issue.coolerCapacity.detail',message:'Mức công suất tản khai báo {coolerCapacity}W thấp hơn TDP CPU {cpuTdp}W.'},{coolerCapacity:cooler.coolingCapacityW,cpuTdp:cpu.tdpW}),categories:['cpu','cooler']});
  }
  if (board && pcCase && !pcCase.supportedFormFactors.includes(board.formFactor)) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.boardCaseFormFactor.title',message:'Mainboard không vừa Case'}),detail:translate({id:'pcBuilder.issue.boardCaseFormFactor.detail',message:'Case không hỗ trợ form factor {formFactor}.'},{formFactor:board.formFactor}),categories:['motherboard','case']});
  }
  if (gpu && pcCase && gpu.lengthMm > pcCase.maxGpuLengthMm) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.gpuLength.title',message:'GPU quá dài so với Case'}),detail:translate({id:'pcBuilder.issue.gpuLength.detail',message:'GPU dài {gpuLength}mm, Case hỗ trợ tối đa {maxGpuLength}mm.'},{gpuLength:gpu.lengthMm,maxGpuLength:pcCase.maxGpuLengthMm}),categories:['gpu','case']});
  }
  if (cooler?.kind === 'Air' && cooler.heightMm && pcCase && cooler.heightMm > pcCase.maxCoolerHeightMm) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.coolerHeight.title',message:'Tản khí quá cao so với Case'}),detail:translate({id:'pcBuilder.issue.coolerHeight.detail',message:'Tản cao {coolerHeight}mm, Case hỗ trợ {maxCoolerHeight}mm.'},{coolerHeight:cooler.heightMm,maxCoolerHeight:pcCase.maxCoolerHeightMm}),categories:['cooler','case']});
  }
  if (cooler?.kind === 'AIO' && cooler.radiatorSizeMm && pcCase && !pcCase.maxRadiatorMm.includes(cooler.radiatorSizeMm)) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.radiatorSize.title',message:'Case không hỗ trợ radiator đã chọn'}),detail:translate({id:'pcBuilder.issue.radiatorSize.detail',message:'Không thấy radiator {radiatorSize}mm trong danh sách hỗ trợ của Case.'},{radiatorSize:cooler.radiatorSizeMm}),categories:['cooler','case']});
  }
  if (psu && pcCase && !pcCase.psuFormFactors.includes(psu.formFactor)) {
    issues.push({level:'error',title:translate({id:'pcBuilder.issue.psuCaseFormFactor.title',message:'PSU không vừa Case'}),detail:translate({id:'pcBuilder.issue.psuCaseFormFactor.detail',message:'Case không hỗ trợ PSU {psuFormFactor}.'},{psuFormFactor:psu.formFactor}),categories:['psu','case']});
  }
  if (gpu && psu) {
    const estimated = (cpu?.tdpW || 100) + gpu.boardPowerW + 100;
    if (psu.wattageW < estimated * 1.2) issues.push({level:'warning',title:translate({id:'pcBuilder.issue.psuHeadroom.title',message:'PSU có thể thiếu headroom'}),detail:translate({id:'pcBuilder.issue.psuHeadroom.detail',message:'Tải sơ bộ khoảng {estimatedWattage}W; nên kiểm tra khuyến nghị PSU của hãng GPU và transient power.'},{estimatedWattage:estimated}),categories:['cpu','gpu','psu']});
    const needed = gpu.powerConnectors;
    const hasConnector = needed.every(c => psu.connectors.includes(c));
    if (!hasConnector) issues.push({level:'error',title:translate({id:'pcBuilder.issue.psuConnectors.title',message:'PSU thiếu đầu cấp nguồn GPU'}),detail:translate({id:'pcBuilder.issue.psuConnectors.detail',message:'GPU cần {gpuConnectors}; PSU catalog không khai báo đủ đầu nối tương ứng.'},{gpuConnectors:needed.join(', ')}),categories:['gpu','psu']});
    if (psu.tier && /D|F|unknown|cần đối chiếu/i.test(psu.tier)) issues.push({level:'warning',title:translate({id:'pcBuilder.issue.psuQuality.title',message:'Kiểm tra chất lượng PSU'}),detail:translate({id:'pcBuilder.issue.psuQuality.detail',message:'Tier PSU hiện là "{psuTier}". Hãy đối chiếu review và PSU Tier List trước khi mua.'},{psuTier:localizeTier(psu.tier) ?? psu.tier}),categories:['psu']});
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
