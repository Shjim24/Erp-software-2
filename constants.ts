
import { Machine, PaperStock, LaminationType, CorrugationType } from './types';

export const MACHINES: Machine[] = [
  { name: 'Hashi', maxW: 20, maxH: 28, plateCost: 120, printRate: 250 },
  { name: 'Short Demai', maxW: 23, maxH: 36, plateCost: 180, printRate: 350 },
  { name: 'Demai', maxW: 25, maxH: 38, plateCost: 200, printRate: 400 },
  { name: 'Double Demai', maxW: 27, maxH: 38, plateCost: 400, printRate: 750 },
  { name: 'Over Double Demai', maxW: 99, maxH: 99, plateCost: 550, printRate: 1100 } // Technically anything > 27x38
];

export const PAPER_STOCKS: PaperStock[] = [
  { name: 'Swedish', width: 28, height: 44 },
  { name: 'Duplex', width: 31.5, height: 41.5 },
  { name: 'Virgin A', width: 29, height: 44 },
  { name: 'Virgin B', width: 29, height: 36 }
];

export const LAMINATION_RATES: Record<LaminationType, number> = {
  [LaminationType.NONE]: 0,
  [LaminationType.GLOSSY]: 0.0035,
  [LaminationType.MATT]: 0.0050,
  [LaminationType.METALLIC]: 0.0055,
  [LaminationType.GOLDEN_METALLIC]: 0.0200
};

export const CORRUGATION_RATES: Record<CorrugationType, number> = {
  [CorrugationType.NONE]: 0,
  [CorrugationType.BROWN_MIDEA]: 0.0130,
  [CorrugationType.BROWN_LAINER]: 0.0150,
  [CorrugationType.WHITE]: 0.0220
};

export const MIN_CHARGES = {
  SPOT_UV: 150,
  FOIL_POSITIVE: 150,
  AMBOSH_POSITIVE: 150,
  DIE_CUTTING: 500,
  DAIS: 500
};
