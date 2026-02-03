
export enum LaminationType {
  NONE = 'None',
  GLOSSY = 'Glossy',
  MATT = 'Matt',
  METALLIC = 'Metallic',
  GOLDEN_METALLIC = 'Golden Metallic'
}

export enum CorrugationType {
  NONE = 'None',
  BROWN_MIDEA = 'Brown Midea',
  BROWN_LAINER = 'Brown-Lainer',
  WHITE = 'White'
}

export interface BoxDimensions {
  length: number;
  width: number;
  height: number;
  quantity: number;
}

export interface ClientInfo {
  name: string;
  phone: string;
  address: string;
}

export interface QuoteInputs {
  dimensions: BoxDimensions;
  client: ClientInfo;
  paperType: string;
  colorSpec: string;
  lamination: LaminationType;
  spotUvEnabled: boolean;
  coatingEnabled: boolean;
  foilEnabled: boolean;
  foilLength: number;
  foilWidth: number;
  foilExtraCost: number;
  amboshEnabled: boolean;
  amboshLength: number;
  amboshWidth: number;
  corrugation: CorrugationType;
  daisCost: number;
  dieCuttingLabor: number;
  otherCosts: number;
}

export interface Machine {
  name: string;
  maxW: number;
  maxH: number;
  plateCost: number;
  printRate: number;
}

export interface PaperStock {
  name: string;
  width: number;
  height: number;
}

export interface QuoteResult {
  sheetWidth: number;
  sheetHeight: number;
  selectedPaper: string;
  machine: string;
  plots: number;
  printingCost: number;
  laminationCost: number;
  spotUvCost: number;
  foilCost: number;
  amboshCost: number;
  corrugationCost: number;
  totalCost: number;
  unitPrice: number;
  errors: string[];
}
