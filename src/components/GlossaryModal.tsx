import React, { useState } from 'react';
import { X, BookOpen, Search, CheckCircle2, DollarSign, Droplet, Sun, HelpCircle, ShieldAlert, Cpu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface GlossaryItem {
  term: string;
  simpleTranslation: string;
  category: 'core' | 'finance' | 'water' | 'tech';
  analogy: string;
  inAppExample: string;
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'AcreFlow AI System',
    simpleTranslation: 'An Autonomous Smart Assistant for Enterprise Farm Operations',
    category: 'core',
    analogy: 'Like an automated stock broker and farm supervisor rolled into one, constantly watching weather forecasts and market prices to protect farm profits.',
    inAppExample: 'When a heatwave hits California, AcreFlow automatically finds a cheaper solar-powered farm in Mexico, writes a purchase contract, and dispatches an email to the procurement manager.',
  },
  {
    term: 'Carbon Credit',
    simpleTranslation: 'A digital cash reward certificate earned by saving energy or water',
    category: 'finance',
    analogy: 'Like store reward points that you get for recycling or saving power, except large companies pay you real money ($25 - $40 per credit) for them.',
    inAppExample: 'By switching a farm zone from diesel grid pumps to solar drip irrigation, AcreFlow generates 152 tCO₂e carbon credits and lists them on Dubai’s ACX Exchange for $4,061 cash revenue.',
  },
  {
    term: 'Carbon Penalty / Climate Risk Surcharge',
    simpleTranslation: 'An extra tax or fine paid when using dirty energy or wasting water during a crisis',
    category: 'finance',
    analogy: 'Like a peak surge charge when calling a ride during a thunderstorm, plus a fine for heavy electricity usage.',
    inAppExample: 'During severe heatwaves, local power grids charge extra for power, adding $86.30 per ton in environmental surcharges to traditional alfalfa feed.',
  },
  {
    term: 'Autonomous Procurement',
    simpleTranslation: 'AI automatically buying supplies and negotiating contracts for a company',
    category: 'core',
    analogy: 'Like setting up smart auto-reorder for your kitchen pantry, but the AI actively searches all stores nearby for sales and coupons before placing the order.',
    inAppExample: 'AcreFlow compares 3 suppliers in seconds and generates a complete, legally binding Purchase Order (PO-2027-8891) for 50 tons of sustainable feed.',
  },
  {
    term: 'ReAct AI Engine (Reason + Act)',
    simpleTranslation: 'How the AI thinks step-by-step like a human investigator before taking action',
    category: 'tech',
    analogy: 'A detective looking at evidence (Observe), forming a hypothesis (Thought), checking a database (Action), inspecting results (Observation), and making a decision (Synthesis).',
    inAppExample: 'Step 1: Read sensor temperature (43.6°C). Step 2: Calculate financial loss ($12,400). Step 3: Search alternative solar suppliers. Step 4: Draft contract. Step 5: Notify manager.',
  },
  {
    term: 'Evapotranspiration (ET₀)',
    simpleTranslation: 'Daily rate of water evaporating into the air from heat and wind',
    category: 'water',
    analogy: 'How fast water disappears from a swimming pool on a hot 100°F sunny day compared to a cool cloudy day.',
    inAppExample: 'An ET₀ spike of 9.8 mm/day means the soil is drying out fast and crops will wilt without instant irrigation adjustment or alternative feed sourcing.',
  },
  {
    term: 'MRV Protocol (Measurable, Reportable, Verifiable)',
    simpleTranslation: 'Official digital audit proof showing that environmental savings actually happened',
    category: 'water',
    analogy: 'A certified bank statement or receipt proving you spent money or saved electricity, so nobody can accuse you of lying.',
    inAppExample: 'AcreFlow creates a Verra VCS VM0042 digital audit packet with satellite imagery and meter telemetry to prove 76,000 m³ of water was saved.',
  },
  {
    term: 'Procurement Arbitrage / Price Delta',
    simpleTranslation: 'Saving money by buying from a cheaper, greener supplier instead of an overpriced one',
    category: 'finance',
    analogy: 'Buying gasoline at $3.00/gallon across the street instead of $4.50/gallon at a busy highway stop.',
    inAppExample: 'Switching from Supplier A ($370.30/ton) to Supplier B ($284.00/ton) saves $86.30 per ton, resulting in $4,315 net savings on a 50-ton order.',
  },
  {
    term: 'Scope 1, 2, and 3 Carbon Emissions',
    simpleTranslation: 'Categorizing where pollution comes from in a business',
    category: 'tech',
    analogy: 'Scope 1 = Exhaust from your own car. Scope 2 = Pollution from the power company that lights your house. Scope 3 = Pollution created by factories that make the clothes you buy.',
    inAppExample: 'Scope 2 measures water pump electricity; Scope 3 measures the carbon footprint of feed brought in from external supplier farms.',
  },
  {
    term: 'VCS / VCP (Verified Carbon Standard / Program)',
    simpleTranslation: 'The world’s most trusted global standard and registry for issuing official carbon credits (managed by Verra)',
    category: 'finance',
    analogy: 'Like the official ISO quality certification stamp or a government passport office for environmental carbon credits.',
    inAppExample: 'AcreFlow formats farm water and solar savings into an official Verra VCS compliance bundle so global carbon buyers know it is 100% legitimate.',
  },
  {
    term: 'VM0042 Methodology',
    simpleTranslation: 'The official rulebook used to calculate carbon credits from agricultural soil and water conservation',
    category: 'tech',
    analogy: 'The exact mathematical formula used by tax accountants to calculate your legal tax refund.',
    inAppExample: 'AcreFlow uses VM0042 rules to convert 76,000 m³ of saved irrigation water into 142.5 verified carbon credits.',
  },
  {
    term: 'ESG (Environmental, Social, Governance)',
    simpleTranslation: 'A company rating report card showing how clean, fair, and responsible a business is operating',
    category: 'core',
    analogy: 'Like a credit score or health report card for a business, where 100 means super clean & safe, and below 50 means risky & polluting.',
    inAppExample: 'AcreFlow evaluates suppliers: Supplier A has a low ESG score of 48 (dirty diesel pumps), while Supplier B has a high ESG score of 94 (100% solar drip irrigation).',
  },
  {
    term: 'Groundwater Quota & Curtailment',
    simpleTranslation: 'Legal limit on how much underground water a farm is allowed to pump',
    category: 'water',
    analogy: 'A monthly mobile phone data limit where speed slows down or heavy fines apply if you go over your limit.',
    inAppExample: 'When Imperial Valley reaches 91.5% of its annual 450,000 m³ water quota, the AI throttles valves to prevent water fines.',
  }
];

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  if (!isOpen) return null;

  const filteredItems = GLOSSARY_ITEMS.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.simpleTranslation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.analogy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div
        className={`relative w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col border ${
          theme === 'dark' ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
            theme === 'dark' ? 'bg-slate-800/80 border-slate-700' : 'bg-emerald-50/80 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight">Simple Terms &amp; Jargon Translator</h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                Plain-English explanations and analogies for every agribusiness &amp; AI term
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-slate-700 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-600'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className={`p-4 border-b flex flex-col sm:flex-row gap-3 items-center justify-between ${theme === 'dark' ? 'border-slate-800 bg-slate-900/50' : 'border-slate-100 bg-slate-50'}`}>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search terms, concepts, or words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-lg border focus:outline-none transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-800 border-slate-700 text-white focus:border-emerald-500'
                  : 'bg-white border-slate-300 text-slate-900 focus:border-emerald-600'
              }`}
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto no-scrollbar pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'All Terms' },
              { id: 'core', label: '🤖 Core AI' },
              { id: 'finance', label: '💵 Finance & Carbon' },
              { id: 'water', label: '💧 Water & Farming' },
              { id: 'tech', label: '⚙️ Tech & Audits' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white font-semibold'
                    : theme === 'dark'
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Glossary Item Cards List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No matching terms found. Try searching for &quot;carbon&quot;, &quot;water&quot;, or &quot;AI&quot;.
            </div>
          ) : (
            filteredItems.map((item, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600'
                    : 'bg-white border-slate-200 hover:border-emerald-300 shadow-2xs'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    {item.term}
                  </h3>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      theme === 'dark' ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.category}
                  </span>
                </div>

                <div className="text-sm font-semibold mb-2.5 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item.simpleTranslation}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div
                    className={`p-2.5 rounded-lg border ${
                      theme === 'dark' ? 'bg-slate-900/60 border-slate-700/60 text-slate-300' : 'bg-amber-50/70 border-amber-200/80 text-amber-900'
                    }`}
                  >
                    <span className="font-bold block mb-1 flex items-center gap-1 text-amber-700 dark:text-amber-400">
                      💡 Real-World Analogy
                    </span>
                    {item.analogy}
                  </div>

                  <div
                    className={`p-2.5 rounded-lg border ${
                      theme === 'dark' ? 'bg-slate-900/60 border-slate-700/60 text-slate-300' : 'bg-emerald-50/70 border-emerald-200/80 text-emerald-900'
                    }`}
                  >
                    <span className="font-bold block mb-1 flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      🎯 In AcreFlow AI
                    </span>
                    {item.inAppExample}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div
          className={`p-4 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
            theme === 'dark' ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-emerald-500" />
            <span>Click any term in the dashboard for simple plain-English tooltips!</span>
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors shadow-xs"
          >
            Got It, Close Glossary
          </button>
        </div>
      </div>
    </div>
  );
};
