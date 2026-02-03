
import React from 'react';
import { QuoteInputs, QuoteResult, LaminationType, CorrugationType } from '../types';
import { formatCurrency } from '../utils/calculations';

interface Props {
  inputs: QuoteInputs;
  result: QuoteResult;
}

const Invoice: React.FC<Props> = ({ inputs, result }) => {
  const currentDate = new Date().toLocaleDateString('en-GB');

  return (
    <div id="invoice-container" className="bg-white p-8 md:p-12 shadow-xl border border-slate-100 mx-auto max-w-[800px] text-slate-800 printable-area">
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-slate-900 leading-none">PAPER BOX</h1>
          <p className="text-sm font-bold text-slate-500 mt-1 uppercase tracking-widest">By RATROVA</p>
          <p className="text-xs italic text-indigo-600 mt-2">"Quality you need, price you love"</p>
        </div>
        <div className="text-right text-xs space-y-1">
          <p className="flex items-center justify-end font-medium">
            <span className="mr-2">📞</span> 09639990099
          </p>
          <p className="flex items-center justify-end font-medium">
            <span className="mr-2">📱</span> 01743470186 (WhatsApp)
          </p>
          <p className="flex items-center justify-end font-medium">
            <span className="mr-2">📧</span> paperboxbd@gmail.com
          </p>
          <p className="mt-4 font-bold text-slate-900">Date: {currentDate}</p>
        </div>
      </div>

      {/* Client Info */}
      <div className="mb-10 grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-bold uppercase text-slate-500 mb-2 border-b border-slate-100 pb-1">To:</h3>
          <div className="space-y-1">
            <p className="text-lg font-bold text-slate-900">{inputs.client.name || 'Valued Customer'}</p>
            <p className="text-sm">{inputs.client.phone}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{inputs.client.address}</p>
          </div>
        </div>
        <div className="text-right">
          <h3 className="text-sm font-bold uppercase text-slate-500 mb-2 border-b border-slate-100 pb-1">Ref:</h3>
          <p className="text-xs font-mono text-slate-400">#PB-{(Math.random() * 10000).toFixed(0)}</p>
        </div>
      </div>

      {/* Product Description */}
      <div className="mb-10">
        <h3 className="text-sm font-bold uppercase text-slate-500 mb-4 bg-slate-50 p-2 border-l-4 border-slate-900">Product Specifications</h3>
        <table className="w-full text-sm border-collapse">
          <tbody>
            <tr className="border-b border-slate-100">
              <td className="py-3 font-semibold text-slate-600 w-1/3">Size (L x W x H)</td>
              <td className="py-3 text-slate-900">{inputs.dimensions.length}" × {inputs.dimensions.width}" × {inputs.dimensions.height}"</td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-3 font-semibold text-slate-600">Board/Paper Type</td>
              <td className="py-3 text-slate-900">{result.selectedPaper} ({inputs.dimensions.length+inputs.dimensions.width+1.5}" x {(inputs.dimensions.width*2)+inputs.dimensions.height+1}")</td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-3 font-semibold text-slate-600">Quantity</td>
              <td className="py-3 text-slate-900">{inputs.dimensions.quantity.toLocaleString()} Pcs</td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-3 font-semibold text-slate-600">Colour Specification</td>
              <td className="py-3 text-slate-900">{inputs.colorSpec || 'Standard 4C'}</td>
            </tr>
            <tr className="border-b border-slate-100">
              <td className="py-3 font-semibold text-slate-600">Lamination</td>
              <td className="py-3 text-slate-900">{inputs.lamination}</td>
            </tr>
            {inputs.foilEnabled && (
              <tr className="border-b border-slate-100">
                <td className="py-3 font-semibold text-slate-600">Foil Treatment</td>
                <td className="py-3 text-slate-900">Foil Applied ({inputs.foilLength}" × {inputs.foilWidth}")</td>
              </tr>
            )}
            {inputs.amboshEnabled && (
              <tr className="border-b border-slate-100">
                <td className="py-3 font-semibold text-slate-600">Ambosh (Embossing)</td>
                <td className="py-3 text-slate-900">Ambosh Applied ({inputs.amboshLength}" × {inputs.amboshWidth}")</td>
              </tr>
            )}
            {inputs.spotUvEnabled && (
              <tr className="border-b border-slate-100">
                <td className="py-3 font-semibold text-slate-600">Spot UV</td>
                <td className="py-3 text-slate-900">Spot UV Applied {inputs.coatingEnabled ? "+ Coating" : ""}</td>
              </tr>
            )}
            {inputs.corrugation !== CorrugationType.NONE && (
              <tr className="border-b border-slate-100">
                <td className="py-3 font-semibold text-slate-600">Corrugation Type</td>
                <td className="py-3 text-slate-900">{inputs.corrugation}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Financials */}
      <div className="bg-slate-900 text-white p-6 rounded-lg flex justify-between items-center mb-12">
        <div>
          <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Unit Price</p>
          <p className="text-3xl font-black">{formatCurrency(result.unitPrice)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase font-bold text-slate-400 tracking-wider">Grand Total</p>
          <p className="text-4xl font-black text-indigo-400">{formatCurrency(result.totalCost)}</p>
        </div>
      </div>

      {/* Warnings (Notice) */}
      {result.errors.length > 0 && (
        <div className="mb-12 p-4 bg-amber-50 border-l-4 border-amber-400 text-amber-900 text-xs">
          <h4 className="font-bold mb-1 uppercase tracking-wider">Production Notes:</h4>
          <ul className="list-disc list-inside space-y-1">
            {result.errors.map((err, i) => <li key={i}>{err}</li>)}
          </ul>
        </div>
      )}

      {/* Footer */}
      <div className="grid grid-cols-2 gap-12 text-[10px] text-slate-500 border-t border-slate-100 pt-8 mt-12">
        <div className="space-y-1">
          <p className="font-bold text-slate-900 uppercase">RATROVA Creative Labs</p>
          <p>Al-Modina Tower, 2nd Floor, Flat-3E</p>
          <p>Sonr Bangla Project, Godabagh</p>
          <p>Keranigonj, Dhaka-1310</p>
          <div className="pt-2 flex flex-col space-y-0.5">
            <p className="font-medium text-slate-700">🌐 www.ratrova.com</p>
            <p className="font-medium text-slate-700">📧 creative@ratrova.com</p>
            <p className="font-medium text-slate-700">📞 09639990099</p>
          </div>
        </div>
        <div className="space-y-1 text-right">
          <p className="font-bold text-slate-900 uppercase">Paper Box Production</p>
          <p>House # 7, Zindabahar</p>
          <p>Road # 1, Nayabazar</p>
          <p>Dhaka-1100</p>
          <div className="pt-2 flex flex-col space-y-0.5">
            <p className="font-medium text-slate-700">📞 09639990099</p>
            <p className="font-medium text-slate-700">📱 01743470186 (WhatsApp)</p>
            <p className="font-medium text-slate-700">📧 paperboxbd@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-50 flex justify-between items-end opacity-50 text-[8px] uppercase font-bold tracking-[0.2em]">
        <span>Precision Estimates</span>
        <span>Paper Box &copy; 2024 Ratrova</span>
        <span>Industrial Grade ERP</span>
      </div>
    </div>
  );
};

export default Invoice;
