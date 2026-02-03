
import React from 'react';
import { QuoteInputs, LaminationType, CorrugationType } from '../types';
import { PAPER_STOCKS } from '../constants';

interface Props {
  inputs: QuoteInputs;
  onChange: (updates: Partial<QuoteInputs>) => void;
}

const InputSection: React.FC<Props> = ({ inputs, onChange }) => {
  const handleDimensionChange = (field: keyof QuoteInputs['dimensions'], value: string) => {
    const val = parseFloat(value) || 0;
    onChange({ dimensions: { ...inputs.dimensions, [field]: val } });
  };

  const handleClientChange = (field: keyof QuoteInputs['client'], value: string) => {
    onChange({ client: { ...inputs.client, [field]: value } });
  };

  return (
    <div className="space-y-8 bg-white p-6 rounded-xl shadow-sm border border-slate-200 no-print">
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">1. Box Dimensions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Length (in)</span>
            <input type="number" value={inputs.dimensions.length} onChange={(e) => handleDimensionChange('length', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Width (in)</span>
            <input type="number" value={inputs.dimensions.width} onChange={(e) => handleDimensionChange('width', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Height (in)</span>
            <input type="number" value={inputs.dimensions.height} onChange={(e) => handleDimensionChange('height', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Quantity (pcs)</span>
            <input type="number" value={inputs.dimensions.quantity} onChange={(e) => handleDimensionChange('quantity', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">2. Client Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Name</span>
            <input type="text" value={inputs.client.name} onChange={(e) => handleClientChange('name', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Phone</span>
            <input type="text" value={inputs.client.phone} onChange={(e) => handleClientChange('phone', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Address</span>
            <input type="text" value={inputs.client.address} onChange={(e) => handleClientChange('address', e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-600">Paper Selection</span>
            <select value={inputs.paperType} onChange={(e) => onChange({ paperType: e.target.value })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
              {PAPER_STOCKS.map(p => <option key={p.name} value={p.name}>{p.name} ({p.width}"x{p.height}")</option>)}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-600">Color Specification</span>
            <input type="text" value={inputs.colorSpec} onChange={(e) => onChange({ colorSpec: e.target.value })} placeholder="e.g. 4C, CMYK, Pantone" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-600">Lamination</span>
            <select value={inputs.lamination} onChange={(e) => onChange({ lamination: e.target.value as LaminationType })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
              {Object.values(LaminationType).map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-600">Corrugation</span>
            <select value={inputs.corrugation} onChange={(e) => onChange({ corrugation: e.target.value as CorrugationType })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
              {Object.values(CorrugationType).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
        </div>

        <div className="space-y-4 border-l pl-8 border-slate-100">
           <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={inputs.spotUvEnabled} onChange={(e) => onChange({ spotUvEnabled: e.target.checked })} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              <span className="text-sm font-medium text-slate-700">Enable Spot UV</span>
            </label>
            {inputs.spotUvEnabled && (
              <label className="flex items-center space-x-2 ml-6">
                <input type="checkbox" checked={inputs.coatingEnabled} onChange={(e) => onChange({ coatingEnabled: e.target.checked })} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                <span className="text-sm font-medium text-slate-600">Add Coating</span>
              </label>
            )}
           </div>

           <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={inputs.foilEnabled} onChange={(e) => onChange({ foilEnabled: e.target.checked })} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              <span className="text-sm font-medium text-slate-700">Enable Foil</span>
            </label>
            {inputs.foilEnabled && (
              <div className="grid grid-cols-2 gap-2 ml-6 mt-2">
                <input type="number" placeholder="L (in)" value={inputs.foilLength} onChange={(e) => onChange({ foilLength: parseFloat(e.target.value) || 0 })} className="block w-full rounded-md border-slate-300 sm:text-xs p-1 border" />
                <input type="number" placeholder="W (in)" value={inputs.foilWidth} onChange={(e) => onChange({ foilWidth: parseFloat(e.target.value) || 0 })} className="block w-full rounded-md border-slate-300 sm:text-xs p-1 border" />
                <input type="number" placeholder="Extra ৳" value={inputs.foilExtraCost} onChange={(e) => onChange({ foilExtraCost: parseFloat(e.target.value) || 0 })} className="col-span-2 block w-full rounded-md border-slate-300 sm:text-xs p-1 border" />
              </div>
            )}
           </div>

           <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input type="checkbox" checked={inputs.amboshEnabled} onChange={(e) => onChange({ amboshEnabled: e.target.checked })} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              <span className="text-sm font-medium text-slate-700">Enable Ambosh (Embossing)</span>
            </label>
            {inputs.amboshEnabled && (
              <div className="grid grid-cols-2 gap-2 ml-6 mt-2">
                <input type="number" placeholder="L (in)" value={inputs.amboshLength} onChange={(e) => onChange({ amboshLength: parseFloat(e.target.value) || 0 })} className="block w-full rounded-md border-slate-300 sm:text-xs p-1 border" />
                <input type="number" placeholder="W (in)" value={inputs.amboshWidth} onChange={(e) => onChange({ amboshWidth: parseFloat(e.target.value) || 0 })} className="block w-full rounded-md border-slate-300 sm:text-xs p-1 border" />
              </div>
            )}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Dais Cost (Die-making)</span>
          <input type="number" value={inputs.daisCost} onChange={(e) => onChange({ daisCost: parseFloat(e.target.value) || 0 })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Die-cutting Labor</span>
          <input type="number" value={inputs.dieCuttingLabor} onChange={(e) => onChange({ dieCuttingLabor: parseFloat(e.target.value) || 0 })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-600">Others (Misc)</span>
          <input type="number" value={inputs.otherCosts} onChange={(e) => onChange({ otherCosts: parseFloat(e.target.value) || 0 })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" />
        </label>
      </div>
    </div>
  );
};

export default InputSection;
