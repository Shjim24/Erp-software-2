
import React, { useState, useMemo, useCallback } from 'react';
import { QuoteInputs, LaminationType, CorrugationType, QuoteResult } from './types';
import { calculateQuote } from './utils/calculations';
import InputSection from './components/InputSection';
import Invoice from './components/Invoice';

const initialInputs: QuoteInputs = {
  dimensions: { length: 10, width: 8, height: 4, quantity: 1000 },
  client: { name: '', phone: '', address: '' },
  paperType: 'Swedish',
  colorSpec: '4 Color',
  lamination: LaminationType.GLOSSY,
  spotUvEnabled: false,
  coatingEnabled: false,
  foilEnabled: false,
  foilLength: 0,
  foilWidth: 0,
  foilExtraCost: 0,
  amboshEnabled: false,
  amboshLength: 0,
  amboshWidth: 0,
  corrugation: CorrugationType.NONE,
  daisCost: 500,
  dieCuttingLabor: 500,
  otherCosts: 0,
};

const App: React.FC = () => {
  const [inputs, setInputs] = useState<QuoteInputs>(initialInputs);

  const result = useMemo(() => calculateQuote(inputs), [inputs]);

  const updateInputs = useCallback((updates: Partial<QuoteInputs>) => {
    setInputs(prev => ({ ...prev, ...updates }));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    if (!inputs.client.name || !inputs.client.phone) {
      alert("Please fill in Client Name and Phone before exporting.");
      return;
    }
    const element = document.getElementById('invoice-container');
    if (element && typeof (window as any).html2pdf === 'function') {
      (window as any).html2pdf()
        .from(element)
        .set({
          margin: 0,
          filename: `PaperBox_Quote_${inputs.client.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 3, useCORS: true },
          jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
        })
        .save();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navbar */}
      <nav className="bg-slate-900 text-white p-4 sticky top-0 z-50 shadow-md no-print">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-black tracking-tighter">PAPER BOX</span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-600 rounded-full text-white uppercase">ERP</span>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold rounded-lg transition flex items-center"
            >
              <span className="mr-2">🖨️</span> Print
            </button>
            <button 
              onClick={handleExportPDF}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold rounded-lg transition flex items-center"
            >
              <span className="mr-2">📄</span> Export PDF
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Sidebar: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <header className="mb-8 no-print">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Quote Engine</h1>
            <p className="text-slate-500 font-medium">Configure production specs to generate instant estimates.</p>
          </header>
          
          <InputSection inputs={inputs} onChange={updateInputs} />
          
          <div className="no-print p-6 bg-slate-900 rounded-xl text-white shadow-lg space-y-2">
            <h3 className="text-sm font-bold uppercase text-slate-400">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-slate-400">Sheet Size</p>
                <p className="text-lg font-bold">{result.sheetWidth}" × {result.sheetHeight}"</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Machine</p>
                <p className="text-lg font-bold">{result.machine}</p>
              </div>
            </div>
            {result.errors.length > 0 && (
              <div className="mt-4 p-2 bg-red-900/30 border border-red-500/50 rounded text-xs text-red-200">
                {result.errors[0]}
              </div>
            )}
          </div>
        </div>

        {/* Main: Invoice Preview */}
        <div className="lg:col-span-7">
          <div className="sticky top-24">
            <div className="flex items-center justify-between mb-4 no-print px-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Invoice Preview</h2>
              <div className="flex space-x-1">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
            </div>
            <Invoice inputs={inputs} result={result} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
