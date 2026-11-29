import React, { useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  Utensils, 
  Building2, 
  Truck, 
  CheckCircle2, 
  Info,
  Calendar,
  Layers
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  CartesianGrid, 
  LineChart, 
  Line 
} from 'recharts';
import { getAllListings, getTrackingRecords } from '../utils/storage';
import { SAMPLE_COMMUNITY_PARTNERS } from '../data/sampleData';
import { computeMetrics, CATEGORY_LABELS } from '../utils/calculations';
import { useTheme } from '../context/ThemeContext';

export const CommunityImpact: React.FC = () => {
  const { theme, themeConfig } = useTheme();
  const listings = getAllListings();
  const partners = SAMPLE_COMMUNITY_PARTNERS;
  const trackingRecords = getTrackingRecords();

  const completedJourneys = trackingRecords.filter((r) => r.status === 'completed').length;
  const activeJourneys = trackingRecords.filter((r) => r.status === 'in_progress').length;

  const metrics = useMemo(() => {
    return computeMetrics(listings, partners.length, completedJourneys, activeJourneys);
  }, [listings, partners.length, completedJourneys, activeJourneys]);

  // Chart 1: Category Distribution
  const categoryChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of listings) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return Object.entries(counts).map(([catKey, count]) => ({
      name: CATEGORY_LABELS[catKey] || catKey,
      count,
    }));
  }, [listings]);

  // Chart 2: Source Distribution
  const sourceChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of listings) {
      counts[item.sourceType] = (counts[item.sourceType] || 0) + 1;
    }
    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [listings]);

  // Chart 3: Simulated Monthly Redistribution Timeline
  const monthlyData = [
    { month: 'Jun', portions: 420, batches: 8 },
    { month: 'Jul', portions: 650, batches: 12 },
    { month: 'Aug', portions: 890, batches: 16 },
    { month: 'Sep', portions: 1100, batches: 20 },
    { month: 'Oct', portions: 1280, batches: 22 },
    { month: 'Nov', portions: metrics.totalEstimatedPortions, batches: metrics.totalListings },
  ];

  // Palette-aware dynamic chart colors
  const primaryColor = themeConfig.palette.primary;
  const accentColor = themeConfig.palette.accent;
  const secondaryColor = themeConfig.palette.secondary;
  const textColor = themeConfig.palette.text;
  const borderColor = theme === 'tomato-butter' ? '#EADBBE' : '#E8D3C4';
  const tooltipBg = primaryColor;

  const PIE_COLORS = theme === 'tomato-butter'
    ? ['#B74332', '#F2B544', '#7C9A6D', '#D49929', '#C95645', '#97B289', '#983324']
    : ['#4C315B', '#E9A58D', '#C5A6D2', '#614073', '#CE866D', '#AC88BD', '#372143'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 text-forest text-xs font-semibold">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Real-time Prototype Analytics</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-forest">
          Community Impact Dashboard
        </h1>
        <p className="text-charcoal/70 text-base max-w-3xl leading-relaxed">
          Transparent metrics derived from demonstration listings and simulated distributions. Reflects current application state and user-created surplus batches.
        </p>
      </div>

      {/* METRIC HIGHLIGHT CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-sand/50 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-forest/10 text-forest flex items-center justify-center">
            <Utensils className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold font-display text-forest">
            ~{metrics.totalEstimatedPortions.toLocaleString()}
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
            Total Portions Represented
          </div>
          <p className="text-[11px] text-charcoal/50">
            Calculated using standard 350g/meal equivalent
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-sand/50 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-sage/30 text-forest flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold font-display text-forest">
            {metrics.totalListings}
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
            Logged Surplus Batches
          </div>
          <p className="text-[11px] text-charcoal/50">
            {metrics.availableListings} Available • {metrics.closedListings} Completed
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-sand/50 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-sand/60 text-forest flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold font-display text-forest">
            {metrics.partnerCount}
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
            Community Partners
          </div>
          <p className="text-[11px] text-charcoal/50">
            Shelters, community kitchens & food banks
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-sand/50 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-terracotta/20 text-terracotta flex items-center justify-center">
            <Truck className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold font-display text-forest">
            {metrics.completedJourneys}
          </div>
          <div className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
            Completed Dispatches
          </div>
          <p className="text-[11px] text-charcoal/50">
            {metrics.activeJourneys} currently in simulated transit
          </p>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Chart 1: Category Distribution */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-sand/50 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-sand/30">
            <div>
              <h2 className="text-lg font-display font-bold text-forest">
                Surplus by Food Category
              </h2>
              <p className="text-xs text-charcoal/60">
                Number of recorded batches per category
              </p>
            </div>
            <BarChart3 className="w-5 h-5 text-forest/40" />
          </div>

          <div className="h-64 sm:h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={borderColor} opacity={0.7} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 11, fill: textColor }} 
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis tick={{ fontSize: 11, fill: textColor }} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, color: '#FFFFFF', borderRadius: '12px', border: 'none' }}
                  itemStyle={{ color: accentColor }}
                />
                <Bar dataKey="count" fill={primaryColor} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Source Type Distribution */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-sand/50 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-sand/30">
            <div>
              <h2 className="text-lg font-display font-bold text-forest">
                Donor Source Origin
              </h2>
              <p className="text-xs text-charcoal/60">
                Breakdown of contributing donor sectors
              </p>
            </div>
            <PieIcon className="w-5 h-5 text-forest/40" />
          </div>

          <div className="h-64 sm:h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceChartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={45}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {sourceChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, color: '#FFFFFF', borderRadius: '12px', border: 'none' }}
                  itemStyle={{ color: accentColor }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-2 justify-center text-[10px] text-charcoal/70 pt-2">
            {sourceChartData.map((item, idx) => (
              <span key={item.name} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}></span>
                <span>{item.name} ({item.value})</span>
              </span>
            ))}
          </div>
        </div>

        {/* Chart 3: Simulated Redistribution Trend */}
        <div className="lg:col-span-12 bg-white p-6 sm:p-8 rounded-3xl border border-sand/50 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-sand/30">
            <div>
              <h2 className="text-lg font-display font-bold text-forest">
                Illustrative Monthly Redistribution Curve
              </h2>
              <p className="text-xs text-charcoal/60">
                Simulated growth in community portions directed to local food-support hubs
              </p>
            </div>
            <TrendingUp className="w-5 h-5 text-terracotta" />
          </div>

          <div className="h-64 sm:h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData} margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={borderColor} opacity={0.7} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: textColor }} />
                <YAxis tick={{ fontSize: 12, fill: textColor }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, color: '#FFFFFF', borderRadius: '12px', border: 'none' }}
                  itemStyle={{ color: accentColor }}
                />
                <Line 
                  type="monotone" 
                  dataKey="portions" 
                  stroke={accentColor} 
                  strokeWidth={3} 
                  dot={{ r: 5, fill: accentColor }} 
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Assumptions & Integrity Disclosure */}
      <div className="p-6 rounded-2xl bg-forest/5 border border-forest/15 space-y-2 text-xs text-charcoal/70">
        <div className="flex items-center gap-2 font-bold text-forest">
          <Info className="w-4 h-4" />
          <span>Metric Calculation Transparency & Prototype Assumptions</span>
        </div>
        <p className="leading-relaxed">
          Meal equivalents are standardized at 350 grams cooked food per portion (standard Indian dietary guidelines for balanced lunch/dinner). Produce lots are calculated at 3 cooked meal equivalents per kilogram. These calculations are designed for illustrative social service modeling and do not claim to track real-world municipal logistics.
        </p>
      </div>
    </div>
  );
};
