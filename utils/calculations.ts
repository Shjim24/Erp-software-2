
import { QuoteInputs, QuoteResult, LaminationType, CorrugationType, Machine } from '../types';
import { MACHINES, PAPER_STOCKS, LAMINATION_RATES, CORRUGATION_RATES, MIN_CHARGES } from '../constants';

export const calculateQuote = (inputs: QuoteInputs): QuoteResult => {
  const { length: L, width: W, height: H, quantity: Qty } = inputs.dimensions;
  const errors: string[] = [];

  // Step 1: Sheet Size Calculation
  const SW = L + W + 1.5;
  const SH = (W * 2) + H + 1;

  // Step 2: Machine Selection
  // Constraint: If sheet exceeds 27x38, warn
  if (SW > 27 || SH > 38) {
    errors.push("Size exceeds maximum machine capacity (27x38).");
  }

  const machine = MACHINES.find(m => 
    (SW <= m.maxW && SH <= m.maxH) || (SH <= m.maxW && SW <= m.maxH)
  ) || MACHINES[MACHINES.length - 1];

  // Step 3: Printing Total
  const plots = Math.ceil(Qty / 1000);
  const printingCost = machine.plateCost + (machine.printRate * plots);

  // Step 4: Lamination
  const area = SW * SH;
  const laminationCost = area * LAMINATION_RATES[inputs.lamination] * Qty;

  // Step 5: Spot UV & Coating
  let spotUvCost = 0;
  if (inputs.spotUvEnabled) {
    const option1 = Math.max(area * 0.0030 * Qty, MIN_CHARGES.SPOT_UV);
    const coating = inputs.coatingEnabled ? (area * 0.0050 * Qty) : 0;
    spotUvCost = option1 + coating;
  }

  // Step 6: Foil
  let foilCost = 0;
  if (inputs.foilEnabled) {
    const foilArea = inputs.foilLength * inputs.foilWidth;
    const opt1 = Math.max(foilArea * 0.0025 * Qty, MIN_CHARGES.FOIL_POSITIVE);
    const opt2 = foilArea * 0.0100 * Qty;
    foilCost = opt1 + opt2 + inputs.foilExtraCost;
  }

  // Step 7: Ambosh
  let amboshCost = 0;
  if (inputs.amboshEnabled) {
    const amboshArea = inputs.amboshLength * inputs.amboshWidth;
    const opt1 = Math.max(amboshArea * 0.0025 * Qty, MIN_CHARGES.AMBOSH_POSITIVE);
    const opt2 = amboshArea * 0.0080 * Qty;
    const batchRate = 400 * plots;
    amboshCost = opt1 + opt2 + batchRate;
  }

  // Step 8: Corrugation
  let corrugationCost = 0;
  if (inputs.corrugation !== CorrugationType.NONE) {
    const cSW = SW % 2 !== 0 ? SW + 1 : SW;
    const cSH = SH % 2 !== 0 ? SH + 1 : SH;
    corrugationCost = (cSW * cSH) * CORRUGATION_RATES[inputs.corrugation] * Qty;
  }

  // Step 9: Fabrication & Others
  const totalDais = Math.max(inputs.daisCost, MIN_CHARGES.DAIS);
  const totalDieCutting = Math.max(inputs.dieCuttingLabor, MIN_CHARGES.DIE_CUTTING);
  const totalOthers = inputs.otherCosts;

  // Grand Total
  const totalCost = printingCost + laminationCost + spotUvCost + foilCost + amboshCost + corrugationCost + totalDais + totalDieCutting + totalOthers;
  const unitPrice = Qty > 0 ? totalCost / Qty : 0;

  if (Qty < 500) {
    errors.push("Minimum labor charges applied for small orders (Qty < 500).");
  }

  // Recommended Paper Stock
  const selectedPaper = PAPER_STOCKS.find(p => p.name === inputs.paperType)?.name || PAPER_STOCKS[0].name;

  return {
    sheetWidth: SW,
    sheetHeight: SH,
    selectedPaper,
    machine: machine.name,
    plots,
    printingCost,
    laminationCost,
    spotUvCost,
    foilCost,
    amboshCost,
    corrugationCost,
    totalCost,
    unitPrice,
    errors
  };
};

export const formatCurrency = (amount: number) => {
  return `৳${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
