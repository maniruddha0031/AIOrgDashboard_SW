import React, { useState, useRef, useEffect } from 'react';
import { 
  Calendar, Store, ChevronDown, ChevronLeft, ChevronRight, ChevronUp,
  Bell, Heart, Activity, TrendingUp, Users, DollarSign, 
  ClipboardCheck, PieChart, ShoppingBag, Truck, BarChart2,
  X, ArrowUp, ArrowDown, Lightbulb, GripHorizontal, Search,
  Zap, AlertCircle, CheckCircle2, MoreHorizontal, FileText,
  Clock, Wallet, Target, Info, ArrowUpDown, Download, PanelLeftClose, PanelLeftOpen, Settings
} from 'lucide-react';

// --- Data Constants ---

// 1. KPI Superset for Left Panel
const KPI_SUPERSET = {
  payroll: [
    { label: "Total Hours", metricKey: "totalHrs", value: "2,450", secondaryLabel: "Total $", secondaryValue: "$45.2k", aiSuggestion: "High overtime hours detected in evening shifts." },
    { label: "Labor %", metricKey: "laborPercent", value: "29.4%", secondaryLabel: "Count", secondaryValue: "34", aiSuggestion: "Labor % is 1.2% above regional average." },
    { label: "Labor $", metricKey: "laborCost", value: "$45.2k", secondaryLabel: "Hrs", secondaryValue: "2,450", aiSuggestion: "Cost per hour is rising due to OT." },
    { label: "OT $", metricKey: "otCost", value: "$1.2k", secondaryLabel: "Hrs", secondaryValue: "42", aiSuggestion: "Overtime is concentrated in the kitchen." }
  ],
  schedule: [
    { label: "Scheduled $", metricKey: "schedCost", value: "$44.8k", secondaryLabel: "Hrs", secondaryValue: "2,400", aiSuggestion: "Schedule aligns with forecast variance." },
    { label: "Labor %", metricKey: "schedLaborPct", value: "28.8%", secondaryLabel: "Count", secondaryValue: "32", aiSuggestion: "Scheduled labor is optimal for projected sales." },
    { label: "Ideal %", metricKey: "idealPct", value: "28.5%", secondaryLabel: "Var", secondaryValue: "+0.3%", aiSuggestion: "Near ideal efficiency." },
    { label: "Act vs Ideal", metricKey: "actVsIdealHrs", value: "-12", secondaryLabel: "Hrs", secondaryValue: "Var", aiSuggestion: "Actual hours are running under ideal." }
  ],
  time_loss: [
    { label: "Time Loss $", metricKey: "timeLossCost", value: "$450", secondaryLabel: "Hrs", secondaryValue: "25", aiSuggestion: "Missed breaks contributing to loss." },
    { label: "Time Loss %", metricKey: "timeLossPct", value: "1.2%", secondaryLabel: "Target", secondaryValue: "0.5%", aiSuggestion: "Time loss exceeding threshold in Westside." }
  ],
  inventory: [
    { label: "Actual $", metricKey: "actualInv", value: "$12.5k", secondaryLabel: "%", secondaryValue: "28.1%", aiSuggestion: "Inventory levels healthy." },
    { label: "Theo $", metricKey: "theoInv", value: "$12.1k", secondaryLabel: "%", secondaryValue: "27.5%", aiSuggestion: "Theoretical usage aligns with sales." },
    { label: "Variance $", metricKey: "invVar", value: "-$400", secondaryLabel: "%", secondaryValue: "-0.6%", aiSuggestion: "Variance detected in proteins." },
    { label: "Waste $", metricKey: "wasteVal", value: "$150", secondaryLabel: "%", secondaryValue: "1.4%", aiSuggestion: "Waste lower than avg." }
  ],
  compliance: [
     { label: "Meal Break", metricKey: "mealBreak", value: "98%", secondaryLabel: "Viol", secondaryValue: "2", aiSuggestion: "2 missed meal breaks this week." },
     { label: "Minor Laws", metricKey: "minorLaws", value: "100%", secondaryLabel: "Viol", secondaryValue: "0", aiSuggestion: "No minor violations." }
  ],
  forecasting: [
    { label: "Proj Sales", metricKey: "projSales", value: "$250k", secondaryLabel: "Trans", secondaryValue: "8.5k", aiSuggestion: "Forecast looks strong for weekend." },
    { label: "AI Forecast", metricKey: "aiForecast", value: "$248k", secondaryLabel: "Conf", secondaryValue: "92%", aiSuggestion: "AI confidence high." },
    { label: "Mgr Adj", metricKey: "mgrAdj", value: "+$2k", secondaryLabel: "Reason", secondaryValue: "Event", aiSuggestion: "Manager adjustment for local event." },
    { label: "Act vs Proj", metricKey: "actVsProj", value: "+1.2%", secondaryLabel: "Var", secondaryValue: "$3k", aiSuggestion: "Tracking ahead of projection." }
  ],
  workforce: [
    { label: "Active Emps", metricKey: "activeEmps", value: "34", secondaryLabel: "FT/PT", secondaryValue: "20/14", aiSuggestion: "Staffing levels are healthy. No immediate hiring needs." },
    { label: "On Leave", metricKey: "onLeave", value: "2", secondaryLabel: "Sick", secondaryValue: "1", aiSuggestion: "Ensure coverage for opening shifts." },
    { label: "Managers", metricKey: "managers", value: "3", secondaryLabel: "Train", secondaryValue: "1", aiSuggestion: "Manager-to-staff ratio is optimal." },
    { label: "Turnover %", metricKey: "turnover", value: "4.2%", secondaryLabel: "YTD", secondaryValue: "15%", aiSuggestion: "Turnover is slightly increasing." },
    { label: "New Hires", metricKey: "hires", value: "1", secondaryLabel: "Need", secondaryValue: "2", aiSuggestion: "Onboarding required for new line cook." }
  ],
  cash: [
    { label: "Over/Short", metricKey: "overShort", value: "-$12", secondaryLabel: "Trans", secondaryValue: "450", aiSuggestion: "Cash variance is negligible." },
    { label: "Avg Ticket", metricKey: "avgTicket", value: "$24.50", secondaryLabel: "LY", secondaryValue: "$22.10", aiSuggestion: "Average ticket is up $2." },
    { label: "Void %", metricKey: "voids", value: "1.1%", secondaryLabel: "Count", secondaryValue: "12", aiSuggestion: "voids within acceptable range." }
  ],
  sales: [
    { label: "Total Net Sales", metricKey: "netSales", value: "$245.8k", secondaryLabel: "Plan", secondaryValue: "$240k", aiSuggestion: "Strong monthly performance." },
    { label: "Comp Sales YoY", metricKey: "compSales", value: "+8.2%", secondaryLabel: "Traffic", secondaryValue: "+3.1%", aiSuggestion: "Growth driven by lunch traffic." },
    { label: "Sales vs Plan", metricKey: "salesVsPlan", value: "102.5%", secondaryLabel: "Diff", secondaryValue: "+$5.8k", aiSuggestion: "Exceeding plan." },
    { label: "Guest Count", metricKey: "guests", value: "8.4k", secondaryLabel: "LY", secondaryValue: "8.0k", aiSuggestion: "Traffic up 5% YoY." }
  ],
  cost: [
    { label: "Labor %", metricKey: "laborPercent", value: "29.4%", secondaryLabel: "LY", secondaryValue: "28.5%", aiSuggestion: "Labor cost is slightly high." },
    { label: "Food Cost %", metricKey: "foodCost", value: "28.4%", secondaryLabel: "LY", secondaryValue: "27.8%", aiSuggestion: "Food cost is stable." },
    { label: "Prime Cost %", metricKey: "primeCost", value: "61.2%", secondaryLabel: "Target", secondaryValue: "60%", aiSuggestion: "Prime cost nearing red zone." }
  ]
};

// 2. Initial Modules using KPI_SUPERSET
const INITIAL_MODULES = [
  {
    id: 'payroll',
    name: "Payroll",
    icon: FileText,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    kpis: KPI_SUPERSET['payroll'].slice(0, 4), 
    aiInsight: "OT cost is trending up in evening shifts."
  },
  {
    id: 'schedule',
    name: "Schedule",
    icon: Calendar,
    color: "text-orange-500",
    bg: "bg-orange-50",
    border: "border-orange-100",
    kpis: KPI_SUPERSET['schedule'].slice(0, 4),
    aiInsight: "Schedule efficiency is at 98%."
  },
  {
    id: 'time_loss',
    name: "Time Loss",
    icon: Clock,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-100",
    kpis: KPI_SUPERSET['time_loss'],
    aiInsight: "Break compliance needs attention."
  },
  {
    id: 'inventory',
    name: "Inventory",
    icon: Truck,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    kpis: KPI_SUPERSET['inventory'].slice(0, 4),
    aiInsight: "High waste recorded in prep station."
  },
  {
    id: 'compliance',
    name: "Compliance",
    icon: ClipboardCheck,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
    kpis: KPI_SUPERSET['compliance'],
    aiInsight: "Audit readiness score is high."
  },
  {
    id: 'forecasting',
    name: "Forecasting",
    icon: TrendingUp,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
    kpis: KPI_SUPERSET['forecasting'].slice(0, 4),
    aiInsight: "Rain predicted, adjust patio forecast."
  },
  {
    id: 'workforce',
    name: "Workforce",
    icon: Users,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-100",
    kpis: KPI_SUPERSET['workforce'].slice(0, 3),
    aiInsight: "2 employees returning from leave next week."
  },
  {
    id: 'cash',
    name: "Cash & Sales",
    icon: Wallet,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    kpis: KPI_SUPERSET['cash'].slice(0, 2),
    aiInsight: "Cash handling variance improved."
  },
  {
    id: 'sales',
    name: "Sales Performance",
    icon: DollarSign,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
    kpis: KPI_SUPERSET['sales'].slice(0, 3),
    aiInsight: "Dinner rush driving sales beat."
  },
  {
    id: 'cost',
    name: "Cost Control",
    icon: PieChart,
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
    kpis: KPI_SUPERSET['cost'].slice(0, 3),
    aiInsight: "Prime cost target missed by 0.5%."
  }
];

// 3. Initial Stores Data - Expanded to prevent undefined errors
const INITIAL_STORES = [
  { name: "Downtown Hub", performanceScore: 65, status: "Critical", aiInsight: "Flash promo needed.", metrics: { netSales: 28500, compSales: 5.2, salesVsPlan: 98, laborPercent: 24, splh: 58, otPercent: 5.2, actualVsIdeal: 2.1, forecastVar: 18, activeEmps: 35, onLeave: 3, managers: 3, accuracy: 88, variance: -4, foodCost: 29, primeCost: 53, compliance: 88, waste: 1.5, overShort: -10, avgTicket: 21, avgRate: 18.50, totalLabor: 6840, unfilled: 1, swaps: 2, turnover: 4.0, hires: 0, weather: 80, stockVal: 12000, voids: 0.5, guests: 8000, sos: 240, totalHrs: 320, laborCost: 6840, otCost: 350, schedCost: 6700, schedLaborPct: 23, idealPct: 22, actVsIdealHrs: -5, timeLossCost: 40, timeLossPct: 0.6, actualInv: 3500, theoInv: 3400, invVar: -100, wasteVal: 50, mealBreak: 95, minorLaws: 100, projSales: 28000, aiForecast: 28100, mgrAdj: 100, actVsProj: 1.5 }, sales: { actual: "$28,500", forecast: "$28,200", rawData: [2100, 2300, 2150, 2200] }, laborCost: { actual: "$6,840", scheduled: "$6,500", rawData: [1400, 1450, 1480, 1500] }, laborHrs: { actual: "121", scheduled: "122", rawData: [118, 119, 120, 121] }, crew: { actual: "98", forecast: "99", rawData: [95, 96, 97, 98] } },
  { name: "Westside Mall", performanceScore: 78, status: "Warning", aiInsight: "Check closing shift.", metrics: { netSales: 32000, compSales: 7.1, salesVsPlan: 101, laborPercent: 21, splh: 62, otPercent: 3.5, actualVsIdeal: 1.2, forecastVar: 10, activeEmps: 28, onLeave: 1, managers: 2, accuracy: 92, variance: -1.5, foodCost: 28, primeCost: 49, compliance: 92, waste: 1.1, overShort: -2, avgTicket: 23, avgRate: 17.50, totalLabor: 6720, unfilled: 0, swaps: 4, turnover: 5.2, hires: 1, weather: 65, stockVal: 15000, voids: 1.2, guests: 9200, sos: 220, totalHrs: 380, laborCost: 6720, otCost: 200, schedCost: 6600, schedLaborPct: 20.5, idealPct: 20, actVsIdealHrs: 2, timeLossCost: 20, timeLossPct: 0.3, actualInv: 4000, theoInv: 3950, invVar: -50, wasteVal: 40, mealBreak: 99, minorLaws: 100, projSales: 31500, aiForecast: 31800, mgrAdj: -200, actVsProj: 1.6 }, sales: { actual: "$32,000", forecast: "$31,000", rawData: [3000, 3100, 3200, 3450] }, laborCost: { actual: "$6,720", scheduled: "$6,500", rawData: [1000, 1050, 1100, 1100] }, laborHrs: { actual: "90", scheduled: "92", rawData: [88, 89, 90, 90] }, crew: { actual: "60", forecast: "60", rawData: [60, 60, 60, 60] } },
  { name: "Airport Term", performanceScore: 92, status: "Excellent", aiInsight: "Replicate roster model.", metrics: { netSales: 45000, compSales: 12.4, salesVsPlan: 108, laborPercent: 18, splh: 70, otPercent: 1.5, actualVsIdeal: 0.5, forecastVar: 5, activeEmps: 45, onLeave: 0, managers: 4, accuracy: 97, variance: -0.5, foodCost: 27, primeCost: 45, compliance: 98, waste: 0.8, overShort: 5, avgTicket: 28, avgRate: 19.00, totalLabor: 8100, unfilled: 0, swaps: 1, turnover: 2.1, hires: 0, weather: 70, stockVal: 18000, voids: 0.8, guests: 12000, sos: 180, totalHrs: 420, laborCost: 8100, otCost: 100, schedCost: 8200, schedLaborPct: 18.2, idealPct: 17.5, actVsIdealHrs: 5, timeLossCost: 10, timeLossPct: 0.1, actualInv: 6000, theoInv: 5980, invVar: -20, wasteVal: 45, mealBreak: 100, minorLaws: 100, projSales: 44000, aiForecast: 44500, mgrAdj: 0, actVsProj: 2.3 }, sales: { actual: "$45,000", forecast: "$41,000", rawData: [5000, 5200, 5600, 5800] }, laborCost: { actual: "$8,100", scheduled: "$8,500", rawData: [1700, 1750, 1800, 1800] }, laborHrs: { actual: "140", scheduled: "145", rawData: [135, 138, 140, 140] }, crew: { actual: "110", forecast: "110", rawData: [108, 109, 110, 110] } },
  { name: "North Hills", performanceScore: 85, status: "Good", aiInsight: "Cross-train staff.", metrics: { netSales: 38500, compSales: 8.5, salesVsPlan: 103, laborPercent: 20, splh: 65, otPercent: 2.8, actualVsIdeal: 1.0, forecastVar: 8, activeEmps: 30, onLeave: 2, managers: 3, accuracy: 94, variance: -1.2, foodCost: 28, primeCost: 48, compliance: 95, waste: 1.0, overShort: 0, avgTicket: 25, avgRate: 18.00, totalLabor: 7700, unfilled: 1, swaps: 3, turnover: 3.5, hires: 1, weather: 72, stockVal: 13500, voids: 1.0, guests: 8500, sos: 230, totalHrs: 400, laborCost: 7700, otCost: 150, schedCost: 7600, schedLaborPct: 19.8, idealPct: 19.5, actVsIdealHrs: 2, timeLossCost: 30, timeLossPct: 0.4, actualInv: 5000, theoInv: 4900, invVar: -100, wasteVal: 60, mealBreak: 98, minorLaws: 100, projSales: 37500, aiForecast: 38000, mgrAdj: -100, actVsProj: 2.6 }, sales: { actual: "$38,500", forecast: "$37,000", rawData: [3800, 3900, 4000, 4100] }, laborCost: { actual: "$7,700", scheduled: "$7,500", rawData: [1200, 1220, 1280, 1300] }, laborHrs: { actual: "100", scheduled: "98", rawData: [95, 96, 98, 100] }, crew: { actual: "75", forecast: "72", rawData: [70, 72, 74, 75] } },
  { name: "Eastside Plaza", performanceScore: 72, status: "Warning", aiInsight: "Inventory variance high.", metrics: { netSales: 29000, compSales: 4.5, salesVsPlan: 99, laborPercent: 23, splh: 60, otPercent: 4.0, actualVsIdeal: 1.8, forecastVar: 14, activeEmps: 25, onLeave: 4, managers: 2, accuracy: 90, variance: -3.0, foodCost: 30, primeCost: 53, compliance: 89, waste: 1.8, overShort: -8, avgTicket: 22, avgRate: 17.00, totalLabor: 6670, unfilled: 2, swaps: 5, turnover: 6.0, hires: 2, weather: 68, stockVal: 11000, voids: 1.5, guests: 7500, sos: 250, totalHrs: 350, laborCost: 6670, otCost: 400, schedCost: 6500, schedLaborPct: 22.5, idealPct: 22, actVsIdealHrs: 4, timeLossCost: 50, timeLossPct: 0.8, actualInv: 3200, theoInv: 3000, invVar: -200, wasteVal: 80, mealBreak: 90, minorLaws: 100, projSales: 29500, aiForecast: 29000, mgrAdj: 200, actVsProj: -1.7 }, sales: { actual: "$29,000", forecast: "$29,200", rawData: [3100, 3150, 3100, 3000] }, laborCost: { actual: "$1,200", scheduled: "$1,150", rawData: [1100, 1120, 1180, 1200] }, laborHrs: { actual: "95", scheduled: "92", rawData: [90, 91, 94, 95] }, crew: { actual: "65", forecast: "63", rawData: [62, 63, 64, 65] } },
  { name: "South Beach", performanceScore: 88, status: "Good", aiInsight: "Optimize patio seating.", metrics: { netSales: 41000, compSales: 9.2, salesVsPlan: 105, laborPercent: 19, splh: 68, otPercent: 2.0, actualVsIdeal: 0.8, forecastVar: 6, activeEmps: 32, onLeave: 1, managers: 3, accuracy: 95, variance: -1.0, foodCost: 27.5, primeCost: 46.5, compliance: 96, waste: 0.9, overShort: 2, avgTicket: 26, avgRate: 18.25, totalLabor: 7790, unfilled: 0, swaps: 2, turnover: 3.0, hires: 0, weather: 85, stockVal: 16000, voids: 0.7, guests: 9500, sos: 200, totalHrs: 410, laborCost: 7790, otCost: 120, schedCost: 7800, schedLaborPct: 19.5, idealPct: 18.8, actVsIdealHrs: 1, timeLossCost: 20, timeLossPct: 0.2, actualInv: 5500, theoInv: 5400, invVar: -100, wasteVal: 40, mealBreak: 99, minorLaws: 100, projSales: 39500, aiForecast: 40000, mgrAdj: 0, actVsProj: 3.8 }, sales: { actual: "$41,000", forecast: "$39,000", rawData: [4500, 4600, 4700, 4800] }, laborCost: { actual: "$7,790", scheduled: "$8,000", rawData: [1450, 1480, 1500, 1500] }, laborHrs: { actual: "110", scheduled: "110", rawData: [108, 109, 110, 110] }, crew: { actual: "80", forecast: "80", rawData: [78, 79, 80, 80] } },
  { name: "Uptown Bistro", performanceScore: 55, status: "Critical", aiInsight: "Manager training req.", metrics: { netSales: 18000, compSales: -2.1, salesVsPlan: 88, laborPercent: 26, splh: 52, otPercent: 6.5, actualVsIdeal: 3.0, forecastVar: 25, activeEmps: 20, onLeave: 5, managers: 1, accuracy: 80, variance: -5.5, foodCost: 32, primeCost: 58, compliance: 75, waste: 2.5, overShort: -15, avgTicket: 19, avgRate: 16.50, totalLabor: 4680, unfilled: 3, swaps: 6, turnover: 8.5, hires: 2, weather: 60, stockVal: 8000, voids: 2.0, guests: 5000, sos: 300, totalHrs: 280, laborCost: 4680, otCost: 600, schedCost: 4200, schedLaborPct: 24, idealPct: 23, actVsIdealHrs: -8, timeLossCost: 100, timeLossPct: 1.5, actualInv: 2500, theoInv: 2300, invVar: -200, wasteVal: 120, mealBreak: 85, minorLaws: 98, projSales: 20000, aiForecast: 20200, mgrAdj: -100, actVsProj: -10.0 }, sales: { actual: "$18,000", forecast: "$20,500", rawData: [2000, 2050, 1900, 1800] }, laborCost: { actual: "$4,680", scheduled: "$4,200", rawData: [850, 880, 950, 1000] }, laborHrs: { actual: "85", scheduled: "75", rawData: [74, 76, 80, 85] }, crew: { actual: "50", forecast: "45", rawData: [45, 46, 48, 50] } },
  { name: "Suburban Grill", performanceScore: 81, status: "Good", aiInsight: "Stable performance.", metrics: { netSales: 33800, compSales: 6.5, salesVsPlan: 100, laborPercent: 20.5, splh: 63, otPercent: 3.0, actualVsIdeal: 1.1, forecastVar: 9, activeEmps: 29, onLeave: 2, managers: 2, accuracy: 93, variance: -1.8, foodCost: 28.5, primeCost: 49, compliance: 93, waste: 1.3, overShort: -1, avgTicket: 24, avgRate: 17.80, totalLabor: 6929, unfilled: 1, swaps: 2, turnover: 3.8, hires: 1, weather: 75, stockVal: 12500, voids: 0.9, guests: 8200, sos: 215, totalHrs: 390, laborCost: 6929, otCost: 250, schedCost: 6800, schedLaborPct: 20, idealPct: 19.8, actVsIdealHrs: 0, timeLossCost: 35, timeLossPct: 0.5, actualInv: 4200, theoInv: 4150, invVar: -50, wasteVal: 55, mealBreak: 97, minorLaws: 100, projSales: 34000, aiForecast: 34200, mgrAdj: 50, actVsProj: -0.6 }, sales: { actual: "$33,800", forecast: "$33,800", rawData: [3600, 3650, 3700, 3800] }, laborCost: { actual: "$1,250", scheduled: "$1,200", rawData: [1180, 1190, 1220, 1250] }, laborHrs: { actual: "98", scheduled: "96", rawData: [94, 95, 96, 98] }, crew: { actual: "70", forecast: "68", rawData: [68, 68, 69, 70] } }
];

// 4. Superset for Store KPIs (Right Panel Configuration)
const STORE_METRICS_BY_SECTION = {
    'Payroll': [
        { label: "Labor %", key: "laborPercent" },
        { label: "SPLH", key: "splh" },
        { label: "OT %", key: "otPercent" },
        { label: "Actual vs Ideal", key: "actualVsIdeal" },
        { label: "Trending Actual Hrs", key: "laborHrs" },
        { label: "Trending Ideal", key: "trendingIdeal" }
    ],
    'Sales': [
        { label: "Net Sales", key: "netSales" },
        { label: "Comp Sales %", key: "compSales" },
        { label: "Sales vs Plan", key: "salesVsPlan" },
        { label: "Avg Ticket", key: "avgTicket" }
    ],
    'Inventory & Cost': [
        { label: "Food Cost %", key: "foodCost" },
        { label: "Prime Cost %", key: "primeCost" },
        { label: "Waste %", key: "waste" }
    ],
    'Operations': [
        { label: "Forecast Var", key: "forecastVar" },
        { label: "Compliance", key: "compliance" },
        { label: "Accuracy", key: "accuracy" }
    ]
};

// 5. Config for Store KPIs (Labels, Icons, Colors, Defs)
const STORE_KPI_CONFIG = {
  laborPercent: { 
    label: "Labor %", 
    icon: Users, 
    color: "text-blue-500",
    def: "Total labor cost expressed as a percentage of gross sales." 
  },
  foodCost: { 
    label: "Food Cost %", 
    icon: ShoppingBag, 
    color: "text-rose-500",
    def: "Cost of food inventory used divided by food sales." 
  },
  actualVsIdeal: { 
    label: "Act vs Ideal", 
    icon: Activity, 
    color: "text-amber-500",
    def: "Variance between actual labor/food usage vs theoretical ideal." 
  },
  forecastVar: { 
    label: "Sch vs Ideal", // Renamed per request
    icon: Calendar, 
    color: "text-indigo-500",
    def: "Variance between scheduled hours and AI forecasted demand." 
  },
  primeCost: { 
    label: "Prime Cost %", 
    icon: DollarSign, 
    color: "text-emerald-500",
    def: "Sum of total COGS and total labor cost as % of sales." 
  },
  otPercent: {
    label: "OT %",
    icon: AlertCircle,
    color: "text-orange-500",
    def: "Overtime hours as a percentage of total labor hours."
  },
  netSales: { 
    label: "Actual Sales", // Updated label
    icon: DollarSign, 
    color: "text-green-600",
    def: "Total revenue from sales minus returns, allowances, and discounts." 
  },
  compliance: {
    label: "Compliance %",
    icon: ClipboardCheck,
    color: "text-cyan-600",
    def: "Operational compliance score."
  },
  laborHrs: { 
    label: "trending Actual Hrs", 
    icon: Clock, 
    color: "text-cyan-500",
    def: "Total actual labor hours worked compared to trend." 
  },
  trendingIdeal: { 
    label: "Trend Ideal Hrs", 
    icon: Target, 
    color: "text-purple-500",
    def: "Projected ideal hours based on real-time sales volume." 
  },
  // Extra metrics available in config but not currently in main list
  compSales: { 
    label: "Comp Sales %", 
    icon: TrendingUp, 
    color: "text-teal-600",
    def: "Comparable sales growth year-over-year." 
  },
  waste: {
    label: "Waste %",
    icon: Truck,
    color: "text-red-500",
    def: "Cost of waste relative to sales."
  },
  accuracy: {
    label: "Fcst Accuracy",
    icon: Target,
    color: "text-indigo-400",
    def: "Accuracy of the AI demand forecast."
  },
  avgTicket: {
    label: "Avg Ticket",
    icon: Wallet,
    color: "text-emerald-600",
    def: "Average value of a single transaction."
  },
  splh: {
    label: "SPLH",
    icon: Users,
    color: "text-blue-400",
    def: "Sales Per Labor Hour."
  }
};

// 6. Flat list of available Store KPIs for configuration
const STORE_KPI_SUPERSET_LIST = [
    { label: "Labor %", key: "laborPercent" },
    { label: "Food Cost %", key: "foodCost" },
    { label: "Act vs Ideal", key: "actualVsIdeal" },
    { label: "Sch vs Ideal", key: "forecastVar" },
    { label: "Prime Cost %", key: "primeCost" },
    { label: "OT %", key: "otPercent" },
    { label: "Total Net Sales", key: "netSales" },
    { label: "Compliance %", key: "compliance" },
    { label: "trending Actual Hrs", key: "laborHrs" },
    { label: "Trend Ideal Hrs", key: "trendingIdeal" }
];

// --- Helper for Value Scaling ---
const scaleValue = (valStr, key, viewMode) => {
    // If 'Today' view, return original
    if (viewMode === 'Day') return valStr;

    // Metrics to SCALE (Aggregates)
    const SCALABLE_METRICS = [
        'totalHrs', 'laborCost', 'totalLabor', 'otCost', 'schedCost', 'actVsIdealHrs',
        'timeLossCost', 'actualInv', 'theoInv', 'invVar', 'wasteVal', 'projSales',
        'aiForecast', 'mgrAdj', 'netSales', 'cash', 'overShort', 'laborHrs',
        'trendingIdeal', 'forecastVar', 'unfilled', 'swaps', 'hires', 'guests'
    ];

    if (!SCALABLE_METRICS.includes(key)) {
        return valStr; // Return rates/percentages as is
    }

    // Logic to parse, multiply by ~5.7, and format back
    // 1. Check if currency
    const isCurrency = String(valStr).includes('$');
    // 2. Remove non-numeric (except dot and minus)
    const numericVal = parseFloat(String(valStr).replace(/[^0-9.-]+/g, ""));
    
    if (isNaN(numericVal)) return valStr;

    const scaledVal = numericVal * 5.7; // Approx week multiplier

    // 3. Format back
    if (isCurrency) {
        // Handle k suffix if needed (simple logic here)
        if (String(valStr).includes('k')) {
            return `$${(scaledVal).toFixed(1)}k`; 
        }
        return `$${Math.round(scaledVal).toLocaleString()}`;
    }
    
    // Check if it had 'k' suffix without $ (e.g. guests)
    if (String(valStr).includes('k')) {
         return `${(scaledVal).toFixed(1)}k`;
    }

    return Math.round(scaledVal).toLocaleString();
};


// --- Sub-components for Charts ---

const ModalLineChart = ({ data, labels }) => {
  // Guard clause for empty data
  if (!data || (Array.isArray(data) && data.length === 0)) {
     return <div className="flex items-center justify-center h-full text-slate-400">No data available</div>;
  }

  // Handle Combo Chart (Object Structure)
  if (data.type === 'combo') {
      const { bar1Data, bar2Data, lineData, bar1Label, bar2Label, lineLabel } = data;
      
      const height = 240; 
      const width = 700;
      const padding = 40;
      
      // Calculate Scales with defaults to prevent NaN
      const maxBarVal = Math.max(...bar1Data, ...bar2Data, 0) * 1.15 || 10;
      const maxLineVal = Math.max(...lineData, 0) * 1.15 || 10;
      const minLineVal = Math.min(...lineData, 0) * 0.9;
      const lineRange = (maxLineVal - minLineVal) || 1;

      const getX = (index) => (index / Math.max(labels.length - 1, 1)) * (width - 2 * padding) + padding;
      const getYBar = (val) => height - padding - (val / maxBarVal) * (height - 2 * padding);
      const getYLine = (val) => height - padding - ((val - minLineVal) / lineRange) * (height - 2 * padding);

      const barWidth = 12; // Narrow bars for combo
      const linePoints = lineData.map((d, i) => `${getX(i) + barWidth},${getYLine(d)}`).join(' ');

      return (
        <div className="w-full h-full flex flex-col bg-white rounded-lg p-2">
            <div className="flex justify-center items-center gap-6 mb-2 text-[10px] font-bold">
                 <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div> {bar1Label}</div>
                 {bar2Label && <div className="flex items-center gap-1"><div className="w-3 h-3 bg-purple-400 rounded-sm"></div> {bar2Label}</div>}
                 <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-green-500"></div> {lineLabel}</div>
            </div>
            <div className="relative flex-1 w-full overflow-visible">
                {/* Y-Axis Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-[40px] pt-[10px] px-[40px]">
                    {[1, 2, 3, 4, 5].map((line, i) => (
                        <div key={line} className="w-full h-px bg-slate-100 flex items-center justify-between relative z-0">
                             <span className="absolute -left-8 text-[9px] text-slate-400">{Math.round(maxBarVal - (i * (maxBarVal / 4)))}</span>
                             <span className="absolute -right-8 text-[9px] text-slate-400">${Math.round((maxLineVal - (i * (lineRange / 4)))/1000)}k</span>
                        </div>
                    ))}
                </div>

                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible z-10 relative">
                    {/* Render Bars */}
                    {labels.map((_, i) => {
                         const x = getX(i);
                         // Guard against potential undefined data points due to mismatch
                         const b1 = bar1Data[i] || 0;
                         const b2 = bar2Data[i] || 0;
                         
                         return (
                            <g key={i}>
                                {/* Bar 1 */}
                                <rect 
                                    x={x - barWidth/2} 
                                    y={getYBar(b1)} 
                                    width={barWidth} 
                                    height={Math.max(0, (height - padding) - getYBar(b1))} 
                                    fill="#3b82f6" 
                                    opacity="0.9"
                                    rx="2"
                                />
                                {/* Bar 2 - Only render if label exists (implying comparison) */}
                                {bar2Label && (
                                    <rect 
                                        x={x + barWidth/2 + 2} 
                                        y={getYBar(b2)} 
                                        width={barWidth} 
                                        height={Math.max(0, (height - padding) - getYBar(b2))} 
                                        fill="#c084fc" 
                                        opacity="0.9"
                                        rx="2"
                                    />
                                )}
                            </g>
                         )
                    })}
                    
                    {/* Render Line Overlay */}
                    <polyline points={linePoints} fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    {lineData.map((d, i) => (
                        <circle key={i} cx={getX(i) + barWidth} cy={getYLine(d)} r="3" fill="#fff" stroke="#22c55e" strokeWidth="2" />
                    ))}
                </svg>

                {/* X-Axis Labels */}
                <div className="absolute bottom-0 left-[40px] right-[40px] flex justify-between text-[10px] text-slate-400 mt-2">
                    {labels.map((lbl, i) => <span key={i}>{lbl}</span>)}
                </div>
            </div>
        </div>
      );
  }

  // STANDARD LINE CHART (Default Fallback)
  const height = 240; 
  const width = 700;
  const padding = 30; 
  
  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const range = (maxVal - minVal) || 1; 
  const yMin = minVal - (range * 0.1);
  const yMax = maxVal + (range * 0.1);
  const yRange = (yMax - yMin) || 1; // Prevent div by zero

  const getX = (index) => (index / Math.max(data.length - 1, 1)) * (width - 2 * padding) + padding;
  const getY = (value) => height - padding - ((value - yMin) / yRange) * (height - 2 * padding);

  const points = data.map((d, i) => `${getX(i)},${getY(d)}`).join(' ');

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-lg p-2">
      <div className="relative flex-1 w-full">
        {/* Y-Axis Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-[30px] pt-[30px] pl-[30px] pr-[30px]">
          {[1, 2, 3, 4, 5].map((line, i) => (
             <div key={line} className="w-full h-px bg-slate-100 flex items-center relative">
                 <span className="absolute -left-8 text-[10px] text-slate-400">
                    {Math.round(yMax - (i * (yRange / 4)))}
                 </span>
             </div>
          ))}
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={`M ${padding},${height-padding} L ${points} L ${width-padding},${height-padding} Z`} fill="url(#chartGradient)" stroke="none" />
          <polyline points={points} fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {data.map((d, i) => (
             <circle key={i} cx={getX(i)} cy={getY(d)} r="3" fill="#fff" stroke="#3b82f6" strokeWidth="2" />
          ))}
        </svg>

        {/* X-Axis Labels */}
        <div className="absolute bottom-0 left-[30px] right-[30px] flex justify-between text-[10px] text-slate-400 mt-2">
           {labels.map((lbl, i) => (
               <span key={i}>{lbl}</span>
           ))}
        </div>
      </div>
    </div>
  );
};

// IMPROVED: ComparisonBarChart with Y-axis grid and labels
// Added pb-12 to the main container and pointer-events-none div to create space for labels
const ComparisonBarChart = ({ labels, values }) => {
  const absoluteValues = values.map(v => typeof v === 'number' ? Math.abs(v) : 0);
  const max = Math.max(...absoluteValues, 1) * 1.1 || 10; // Add headroom and fallback for 0
  const min = 0; // Baseline at 0 for bar charts usually
  const range = max - min;
  
  return (
    <div className="w-full h-full flex flex-col p-4 pb-12 relative">
       {/* Y-Axis Grid & Labels */}
       <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-[56px] pt-[10px] px-[40px]">
          {[1, 2, 3, 4, 5].map((line, i) => (
             <div key={line} className="w-full h-px bg-slate-100 flex items-center relative z-0">
                 {/* Left Y-axis label */}
                 <span className="absolute -left-8 text-[10px] text-slate-400">
                    {Math.round(max - (i * (range / 4))) >= 1000 ? `${(Math.round(max - (i * (range / 4))) / 1000).toFixed(1)}k` : Math.round(max - (i * (range / 4)))}
                 </span>
             </div>
          ))}
       </div>

      <div className="flex-1 flex items-end justify-between gap-4 z-10 pl-6 relative h-full">
        {values.map((v, i) => {
            const safeV = typeof v === 'number' ? v : 0;
            const heightPerc = (Math.abs(safeV) / max) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                <div 
                  className={`w-full rounded-t-sm transition-all duration-500 ${safeV < 0 ? 'bg-red-400' : 'bg-blue-500'} group-hover:opacity-80`}
                  style={{ height: `${isNaN(heightPerc) ? 0 : heightPerc}%` }}
                ></div>
                
                {/* Tooltip on Hover */}
                <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-xs px-2 py-1 rounded shadow-lg transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {v}
                </div>
                
                {/* X-Axis Labels */}
                <div className="absolute top-full mt-2 text-[10px] text-slate-500 w-full text-center rotate-45 origin-left truncate">
                    {labels[i]}
                </div>
              </div>
            );
        })}
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  // --- State ---
  const [modules, setModules] = useState(INITIAL_MODULES);
  
  // Store Sorting and Data
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' = worst to best, 'desc' = best to worst
  const [stores, setStores] = useState(INITIAL_STORES); // Derived sorted state

  // KPI Drag & Drop Order (Initial 5 items)
  const [storeKpiOrder, setStoreKpiOrder] = useState([
    'laborPercent', 'foodCost', 'actualVsIdeal', 'forecastVar', 'primeCost'
  ]);
  const [draggedKPI, setDraggedKPI] = useState(null);

  // UI State
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [storeDropdownOpen, setStoreDropdownOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState("All Regions");
  const [isOrgHealthVisible, setIsOrgHealthVisible] = useState(true);
  const [expandedModuleIds, setExpandedModuleIds] = useState(new Set(INITIAL_MODULES.map(m => m.id)));
  const [viewMode, setViewMode] = useState('Day'); // 'Day' or 'WTD'
  
  // Drag & Drop (Modules)
  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  // Pagination - Updated initial state to 4
  const storeContainerRef = useRef(null);
  const [currentStorePage, setCurrentStorePage] = useState(4); // Start at 4 visible

  // Modals
  const [trendModal, setTrendModal] = useState({ open: false, store: null, metricKey: '', insight: '' });
  const [compModal, setCompModal] = useState({ open: false, title: '', metric: '', stores: [], insight: '', moduleId: '' });
  // Settings Modal State
  const [settingsModal, setSettingsModal] = useState({ open: false, moduleId: null, selectedKpis: [], message: '' });
  // Store Settings Modal State
  // Removed 'category' state as requested
  const [storeSettingsModal, setStoreSettingsModal] = useState({ open: false, selectedKpis: [], message: '' });

  const [compViewMode, setCompViewMode] = useState('chart'); 
  const [trendViewMode, setTrendViewMode] = useState('graph'); 
  const [trendRange, setTrendRange] = useState('weekly');
  
  // New: Calculate Total Sales for the Main Tile with Scaling
  const calculateTotalSales = () => {
    let rawSum = 0;
    stores.forEach(store => {
      const val = parseFloat(store.sales.actual.replace(/[^0-9.-]+/g,""));
      rawSum += (isNaN(val) ? 0 : val);
    });
    
    // Scale if WTD (approx 5.7x)
    if (viewMode === 'WTD') {
        rawSum = rawSum * 5.7;
    }
    
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(rawSum);
  };
  
  const totalSalesFormatted = calculateTotalSales();


  // --- Effects ---

  // Sort stores whenever sortOrder changes
  useEffect(() => {
    const sorted = [...INITIAL_STORES].sort((a, b) => {
        return sortOrder === 'asc' 
            ? a.performanceScore - b.performanceScore 
            : b.performanceScore - a.performanceScore;
    });
    setStores(sorted);
  }, [sortOrder]);

  // --- Helper Functions for Data Retrieval ---

  const getKPIValue = (store, key) => {
    let rawValue;
    if (store.metrics[key] !== undefined) {
        rawValue = store.metrics[key];
    } else if (key === 'laborHrs') {
        rawValue = store.laborHrs.actual;
    } else if (key === 'trendingIdeal') {
        rawValue = (parseInt(store.laborHrs.actual) * (1 - (store.metrics.actualVsIdeal/100))).toFixed(0);
    } else {
        return '-';
    }
    
    // Scale Value based on viewMode
    const displayValue = scaleValue(rawValue, key, viewMode);
    
    // Re-add formatting if lost or if it was a plain number
    if (['laborPercent', 'foodCost', 'actualVsIdeal', 'primeCost', 'otPercent', 'compSales', 'waste', 'accuracy', 'compliance'].includes(key)) {
         // Percentage usually stays as is, but scaleValue returns string. 
         // If scaleValue returns same string, it's fine.
         return String(displayValue).includes('%') ? displayValue : `${displayValue}%`;
    }
    if (key === 'netSales' && !String(displayValue).includes('$')) return `$${displayValue}`;
    if (key === 'avgTicket' && !String(displayValue).includes('$')) return `$${displayValue}`;
    
    return displayValue;
  };

  const getKPIGraphData = (store, key) => {
    // Special case for Net Sales to show simple line chart
    if (key === 'netSales') {
        return store.sales.rawData;
    }
    
    // 1. Existing complex combos
    if (key === 'actualVsIdeal') {
       return {
          type: 'combo',
          bar1Label: 'Actual Hrs',
          bar2Label: 'Ideal Hrs',
          lineLabel: 'Sales',
          bar1Data: store.laborHrs.rawData, // Actual
          bar2Data: store.laborHrs.rawData.map(v => v * (1 - (store.metrics.actualVsIdeal/100))), // Ideal calculated from var
          lineData: store.sales.rawData
       };
    }
    if (key === 'forecastVar') { 
       const schData = store.laborHrs.rawData.map(v => v * 1.02); 
       return {
          type: 'combo',
          bar1Label: 'Scheduled',
          bar2Label: 'Ideal',
          lineLabel: 'Sales',
          bar1Data: schData,
          bar2Data: schData.map(v => v * (1 + (store.metrics.forecastVar/100))), 
          lineData: store.sales.rawData
       };
    }

    // 2. Generic Single Metric -> Combo (Bar + Sales Line)
    // We construct a combo chart object where bar2 is empty (zeros)
    let bar1Data = [];
    
    if (key === 'laborPercent') bar1Data = store.sales.rawData.map(v => store.metrics.laborPercent + (Math.random() * 2 - 1));
    else if (key === 'foodCost') bar1Data = store.sales.rawData.map(v => store.metrics.foodCost + (Math.random() * 2 - 1));
    else if (key === 'primeCost') bar1Data = store.sales.rawData.map(v => store.metrics.primeCost + (Math.random() * 2 - 1));
    else if (key === 'laborHrs') bar1Data = store.laborHrs.rawData;
    else if (key === 'trendingIdeal') bar1Data = store.laborHrs.rawData.map(v => v * (1 - (store.metrics.actualVsIdeal/100)));
    else if (store.metrics[key]) {
        // Generic fallback for any other numeric metric
        const val = typeof store.metrics[key] === 'number' ? store.metrics[key] : parseFloat(String(store.metrics[key]).replace(/[^0-9.-]+/g,"")) || 10;
        bar1Data = [val * 0.9, val * 1.1, val * 0.95, val];
    } else {
        bar1Data = [10, 15, 12, 14]; // Fallback mock
    }

    return {
        type: 'combo',
        bar1Label: STORE_KPI_CONFIG[key]?.label || key, // Use label from config or key
        bar2Label: '', // No second bar for simple metrics
        lineLabel: 'Sales',
        bar1Data: bar1Data,
        bar2Data: new Array(bar1Data.length).fill(0), // Empty second bar
        lineData: store.sales.rawData
    };
  };

  const getKPIInsight = (key) => {
    if (key === 'laborPercent') return "Shift 20 hours from weekdays to weekend peak.";
    if (key === 'foodCost') return "Variance detected in cheese inventory. Check waste logs.";
    if (key === 'actualVsIdeal') return "Prep labor is 15% higher than ideal. Re-train on prep efficiency.";
    if (key === 'forecastVar') return "Schedule over-forecast by 12 hours. Adjust next week.";
    if (key === 'primeCost') return "Prime cost is 2% over target. Focus on reducing labor variance.";
    if (key === 'laborHrs') return "Actual hours exceeding plan in evenings.";
    if (key === 'trendingIdeal') return "Ideal hours suggest running with one less server on Tuesday.";
    return "Optimize based on current trends.";
  };

  // --- Handlers ---

  const toggleModule = (id) => {
    const newSet = new Set(expandedModuleIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setExpandedModuleIds(newSet);
  };

  // Module Drag & Drop
  const handleDragStart = (e, index) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData("text/html", e.target.parentNode);
    e.target.parentNode.style.opacity = '0.5';
  };
  const handleDragOver = (e, index) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; };
  const handleDrop = (e, index) => {
    e.preventDefault();
    const newModules = [...modules];
    const draggedItem = newModules[draggedItemIndex];
    newModules.splice(draggedItemIndex, 1);
    newModules.splice(index, 0, draggedItem);
    setModules(newModules);
    setDraggedItemIndex(null);
    document.querySelectorAll('.draggable-card').forEach(el => el.style.opacity = '1');
  };
  const handleDragEnd = (e) => { e.target.parentNode.style.opacity = '1'; setDraggedItemIndex(null); }

  // Store KPI Drag & Drop
  const handleKPIDragStart = (e, key) => {
    setDraggedKPI(key);
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleKPIDragOver = (e, key) => {
    e.preventDefault();
    if (draggedKPI === key) return;
    // Simple reorder for now
  };
  const handleKPIDrop = (e, targetKey) => {
    e.preventDefault();
    const newOrder = [...storeKpiOrder];
    const draggedIdx = newOrder.indexOf(draggedKPI);
    const targetIdx = newOrder.indexOf(targetKey);
    newOrder.splice(draggedIdx, 1);
    newOrder.splice(targetIdx, 0, draggedKPI);
    setStoreKpiOrder(newOrder);
    setDraggedKPI(null);
  };

  // Scrolling
  const scrollStores = (direction) => {
    if (storeContainerRef.current) {
      const amount = 366; // 340 (w) + 26 (gap) approximately
      storeContainerRef.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
      // Timeout to update page index after scroll animation
      setTimeout(() => {
        if (storeContainerRef.current) {
            const scrollLeft = storeContainerRef.current.scrollLeft;
            const index = Math.round(scrollLeft / 366) + 4; // Start at 4 visible
            const newPage = Math.min(Math.max(index, 4), stores.length);
            setCurrentStorePage(newPage);
        }
      }, 400);
    }
  };

  // --- Modal Functions ---

  const openComparisonModal = (label, metricKey, insight, moduleId) => {
    setCompModal({
      open: true,
      title: label,
      metric: metricKey,
      stores: stores.map(s => s.name),
      insight: insight || "Analyze comparison data to identify outliers and optimize performance.",
      moduleId: moduleId // Set the current module ID
    });
  };

  const openTrendModal = (store, metricKey) => {
    setTrendModal({
      open: true,
      store: store,
      metricKey: metricKey,
      insight: getKPIInsight(metricKey)
    });
    setTrendRange('weekly'); 
    setTrendViewMode('graph');
  };

  const switchTrendMetric = (newKey) => {
    if (!trendModal.store) return;
    setTrendModal({
        ...trendModal,
        metricKey: newKey,
        insight: getKPIInsight(newKey)
    });
  };

  const toggleStoreSelection = (storeName) => {
    const current = compModal.stores;
    const updated = current.includes(storeName) 
      ? current.filter(s => s !== storeName)
      : [...current, storeName];
    setCompModal({ ...compModal, stores: updated });
  };

  // --- Settings Modal Functions (Left Panel) ---

  const openSettingsModal = (moduleId) => {
    const module = modules.find(m => m.id === moduleId);
    setSettingsModal({
        open: true,
        moduleId: moduleId,
        selectedKpis: module.kpis.map(k => k.metricKey),
        message: ''
    });
  };

  const toggleKpiSelection = (kpi) => {
    const current = settingsModal.selectedKpis;
    if (current.includes(kpi.metricKey)) {
        setSettingsModal({
            ...settingsModal,
            selectedKpis: current.filter(k => k !== kpi.metricKey),
            message: ''
        });
    } else {
        if (current.length >= 4) {
            setSettingsModal({ ...settingsModal, message: 'You can only select up to 4 KPIs.' });
        } else {
            setSettingsModal({
                ...settingsModal,
                selectedKpis: [...current, kpi.metricKey],
                message: ''
            });
        }
    }
  };

  const saveSettings = () => {
    setModules(prev => prev.map(m => {
        if (m.id === settingsModal.moduleId) {
            const newKpis = KPI_SUPERSET[settingsModal.moduleId].filter(k => settingsModal.selectedKpis.includes(k.metricKey));
            return { ...m, kpis: newKpis };
        }
        return m;
    }));
    setSettingsModal({ open: false, moduleId: null, selectedKpis: [], message: '' });
  };

  // --- Store Settings Modal Functions (Right Panel) ---

  const openStoreSettingsModal = () => {
    setStoreSettingsModal({
        open: true,
        selectedKpis: [...storeKpiOrder],
        message: ''
    });
  };

  const toggleStoreKpiSelection = (kpiKey) => {
    const current = storeSettingsModal.selectedKpis;
    if (current.includes(kpiKey)) {
        setStoreSettingsModal({
            ...storeSettingsModal,
            selectedKpis: current.filter(k => k !== kpiKey),
            message: ''
        });
    } else {
        if (current.length >= 5) {
            setStoreSettingsModal({ ...storeSettingsModal, message: 'You can only select up to 5 KPIs for Store Tiles.' });
        } else {
            setStoreSettingsModal({
                ...storeSettingsModal,
                selectedKpis: [...current, kpiKey],
                message: ''
            });
        }
    }
  };

  const saveStoreSettings = () => {
    setStoreKpiOrder(storeSettingsModal.selectedKpis);
    setStoreSettingsModal({ open: false, selectedKpis: [], message: '' });
  };


  // Get Data for Trend Modal
  const getSimulatedTrendData = () => {
    if (!trendModal.store || !trendModal.metricKey) return { chartData: [], chartLabels: [] };
    
    const rawData = getKPIGraphData(trendModal.store, trendModal.metricKey);
    
    // Handle Combo Data Object
    if (rawData && rawData.type === 'combo') {
         let labels = [];
         // Clone to modify without affecting source
         let comboData = { ...rawData };

         if (trendRange === 'daily') {
            labels = ['8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm', '10pm'];
            comboData.bar1Data = rawData.bar1Data.slice(0, 8);
            comboData.bar2Data = rawData.bar2Data.slice(0, 8);
            comboData.lineData = rawData.lineData.slice(0, 8);
        } else if (trendRange === 'monthly') {
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            comboData.bar1Data = rawData.bar1Data.slice(0, 4);
            comboData.bar2Data = rawData.bar2Data.slice(0, 4);
            comboData.lineData = rawData.lineData.slice(0, 4);
        } else {
             // Weekly
             labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
             const targetLen = 7;
             const resize = (arr) => {
                 if (arr.length < targetLen) {
                     const diff = targetLen - arr.length;
                     const fillVal = arr[arr.length - 1] || 0;
                     return [...arr, ...Array(diff).fill(fillVal)];
                 }
                 return arr.slice(0, targetLen);
             };
             
             comboData.bar1Data = resize(rawData.bar1Data);
             comboData.bar2Data = resize(rawData.bar2Data);
             comboData.lineData = resize(rawData.lineData);
        }
        return { chartData: comboData, chartLabels: labels };
    }

    // Handle Array Data
    const baseData = Array.isArray(rawData) ? rawData : [];
    const baseValue = baseData[baseData.length - 1] || 50; 
    
    let chartData = [];
    let chartLabels = [];

    if (trendRange === 'daily') {
        chartLabels = ['8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm', '10pm'];
        chartData = chartLabels.map((_, i) => Math.max(0, baseValue + (Math.sin(i) * baseValue * 0.2) + (Math.random() * baseValue * 0.1)));
    } else if (trendRange === 'monthly') {
        chartLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        chartData = chartLabels.map((_, i) => Math.max(0, baseValue + (Math.random() * baseValue * 0.3) - (baseValue * 0.15)));
    } else {
        // Weekly (Default)
        chartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        if(baseData.length < 7) {
             const last = baseData[baseData.length-1] || 0;
             chartData = [...baseData, ...Array(7-baseData.length).fill(last).map(v => v + Math.random()*5)];
        } else {
             chartData = baseData.slice(0, 7);
        }
    }
    return { chartData, chartLabels };
  };

  const { chartData, chartLabels } = getSimulatedTrendData();

  const storeColors = [
    'border-t-blue-500', 'border-t-purple-500', 'border-t-pink-500', 'border-t-indigo-500',
    'border-t-teal-500', 'border-t-cyan-500', 'border-t-orange-500', 'border-t-rose-500'
  ];

  return (
    <div className="h-screen flex flex-col bg-slate-100 text-slate-900 font-sans overflow-hidden">
      
      {/* Top Header */}
      <header className="h-16 flex items-center justify-between px-6 z-30 bg-white shadow-sm border border-slate-200 rounded-xl mx-4 mt-3 mb-2 relative shrink-0">
        <div className="flex items-center space-x-4 w-1/3">
          <div className="relative">
            <button 
              onClick={() => setCalendarOpen(!calendarOpen)}
              className="flex items-center space-x-3 px-4 py-2 text-base text-slate-600 hover:text-blue-600 font-medium bg-white rounded-lg border border-transparent hover:border-slate-200 transition-all shadow-sm hover:shadow"
            >
              <Calendar className="text-blue-500 w-5 h-5" />
              <span>This Week (Oct 24 - 30)</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            {/* Calendar Dropdown Mockup */}
            {calendarOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white shadow-xl border border-slate-100 rounded-lg p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* ... existing calendar code ... */}
                <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between">
                    <button className="text-xs text-blue-600 font-medium">Last Week</button>
                    <button onClick={() => setCalendarOpen(false)} className="text-xs bg-blue-600 text-white px-3 py-1 rounded font-medium hover:bg-blue-700">Apply</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 text-center flex flex-col justify-center">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-2">
                Kevin's Organization
            </h1>
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-500">
                <span className="w-5 h-5 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 text-white flex items-center justify-center shadow-md">
                <Heart className="w-3 h-3" />
                </span>
                Org Health Dashboard
            </div>
        </div>

        <div className="w-1/3 flex justify-end items-center space-x-4">
             {/* View Toggle - Correctly Positioned */}
            <div className="bg-slate-100 p-1 rounded-full border border-slate-200 flex">
                <button 
                    onClick={() => setViewMode('Day')}
                    className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${viewMode === 'Day' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Today
                </button>
                <button 
                    onClick={() => setViewMode('WTD')}
                    className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${viewMode === 'WTD' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    WTD
                </button>
            </div>

          <div className="flex items-center space-x-2 text-sm font-medium text-slate-600 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-200">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Last Synced At: 26thDec2025 14:02:02</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-100 to-white border border-slate-200 shadow-sm flex items-center justify-center text-base font-bold text-slate-600">JD</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden px-4 pb-4 z-10 relative">
        
        {/* Left Panel: Organization Health */}
        <section className={`flex flex-col gap-2 h-full pr-2 transition-all duration-300 ease-in-out ${isOrgHealthVisible ? 'w-1/4' : 'w-12 items-center'}`}>
          <div className="flex items-center justify-between mb-1 pl-1 shrink-0 h-6">
            {isOrgHealthVisible && (
                <h2 className="text-xs uppercase tracking-wider text-slate-600 font-bold flex items-center whitespace-nowrap overflow-hidden">
                    <Heart className="mr-2 text-pink-500 w-4 h-4" /> Organization Health
                </h2>
            )}
            <button 
                onClick={() => setIsOrgHealthVisible(!isOrgHealthVisible)}
                className="p-1 hover:bg-slate-200 rounded text-slate-500 transition-colors"
                title={isOrgHealthVisible ? "Collapse Panel" : "Expand Panel"}
            >
                {isOrgHealthVisible ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
          
          {isOrgHealthVisible ? (
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white rounded-xl shadow-sm border border-slate-200 w-full">
                
                {/* Main Sales Tile */}
                <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium opacity-90 uppercase tracking-wider">Total Org Sales</p>
                        <h3 className="text-2xl font-extrabold mt-1">{totalSalesFormatted}</h3>
                    </div>
                    <div className="p-2 bg-white/20 rounded-lg">
                        <DollarSign className="w-6 h-6 text-white" />
                    </div>
                </div>

                {modules.map((module, index) => {
                    const isExpanded = expandedModuleIds.has(module.id);
                    return (
                        <div 
                            key={module.id}
                            className="draggable-card mb-4 flex flex-col h-auto cursor-grab transition-transform active:cursor-grabbing"
                            draggable
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDrop={(e) => handleDrop(e, index)}
                            onDragEnd={handleDragEnd}
                        >
                            {/* Module Header - Clickable for Collapse */}
                            <div 
                                onClick={() => toggleModule(module.id)}
                                className={`flex items-center gap-2 mb-1.5 p-2 rounded-lg ${module.bg} border ${module.border} shadow-sm select-none cursor-pointer hover:opacity-90 transition-opacity`}
                            >
                                <div className="w-6 h-6 rounded bg-white flex items-center justify-center shadow-sm">
                                    <module.icon className={`w-3 h-3 ${module.color}`} />
                                </div>
                                <h3 className={`font-bold text-xs tracking-wide uppercase ${module.color.replace('text-', 'text-opacity-80 text-')} flex-1`}>{module.name}</h3>
                                
                                <div className="flex items-center gap-1">
                                    {/* Settings Icon */}
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); openSettingsModal(module.id); }}
                                        className="p-1 hover:bg-white/50 rounded-full text-slate-500 hover:text-blue-600 transition-colors"
                                    >
                                        <Settings className="w-3 h-3" />
                                    </button>
                                    
                                    {isExpanded ? <ChevronUp className="text-slate-400 w-3 h-3" /> : <ChevronDown className="text-slate-400 w-3 h-3" />}
                                    <div className="w-px h-3 bg-slate-300 mx-1"></div>
                                    <GripHorizontal className="text-slate-300 w-3 h-3" />
                                </div>
                            </div>

                            {/* Collapsible Content */}
                            {isExpanded && (
                                <>
                                    {/* KPIs */}
                                    <div className="grid grid-cols-2 gap-2 flex-1 mb-1 animate-in slide-in-from-top-1 fade-in duration-200">
                                    {module.kpis.map((kpi, kIndex) => (
                                        <div key={kIndex} className="flex flex-col justify-between p-2 rounded-lg bg-slate-50 border border-transparent hover:bg-white hover:border-slate-200 hover:shadow-sm transition-all group">
                                        
                                        {/* Row 1: Label and Primary Value */}
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-1.5 overflow-hidden">
                                                <Target className="w-3 h-3 text-slate-400" />
                                                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-tight truncate">{kpi.label}</span>
                                            </div>
                                            <span className={`text-lg font-extrabold ${module.color} leading-none`}>{scaleValue(kpi.value, kpi.metricKey, viewMode)}</span>
                                        </div>
                                        
                                        {/* Row 2: Secondary Metric and Graph Button */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">{kpi.secondaryLabel}:</span>
                                                <span className={`text-xs font-extrabold ${module.color}`}>{scaleValue(kpi.secondaryValue, kpi.metricKey, viewMode)}</span>
                                            </div>
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); openComparisonModal(`${module.name} - ${kpi.label}`, kpi.metricKey, kpi.aiSuggestion, module.id); }}
                                                className={`w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center ${module.color} hover:bg-slate-50 transition shadow-sm`}
                                            >
                                                <BarChart2 className="w-4 h-4" />
                                            </button>
                                        </div>

                                        </div>
                                    ))}
                                    </div>

                                    {/* AI Insight */}
                                    <div className="relative background-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-indigo-500 p-2 rounded-r-md mt-auto shadow-sm bg-[#f5f3ff] animate-in slide-in-from-top-1 fade-in duration-200 delay-75">
                                    <div className="flex items-start gap-2">
                                        <div className="bg-white p-1 rounded-full shadow-sm text-purple-600 ring-1 ring-purple-100 shrink-0">
                                        <Lightbulb className="w-2.5 h-2.5" />
                                        </div>
                                        <p className="text-xs text-indigo-900 leading-tight font-bold">"{module.aiInsight}"</p>
                                    </div>
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
          ) : (
            // Collapsed Placeholder State
            <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 flex flex-col items-center py-4 gap-4 w-full">
                <div className="writing-vertical-rl transform rotate-180 text-xs font-bold text-slate-400 tracking-widest uppercase whitespace-nowrap h-full flex items-center justify-center">
                    Organization Health Summary
                </div>
            </div>
          )}
        </section>

        {/* Separator */}
        <div className="w-8 flex flex-col items-center justify-center h-full relative shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mb-2"></div>
          <div className="w-px h-[90%] bg-gradient-to-b from-transparent via-slate-300 to-transparent"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2"></div>
        </div>

        {/* Right Panel: Regional Performance */}
        <section className="flex-1 flex flex-col pl-2 h-full min-w-0">
          {/* Header */}
          <div className="flex justify-between items-center mb-2 pl-1 shrink-0 relative">
            <div className="flex items-center gap-4">
              <h2 className="text-xs uppercase tracking-wider text-slate-600 font-bold flex items-center">
                <BarChart2 className="mr-2 text-blue-600 w-4 h-4" /> Regional Performance
              </h2>
              {/* Store Config Button */}
              <button 
                onClick={openStoreSettingsModal}
                className="p-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition text-slate-600"
                title="Configure Store KPIs"
              >
                <Settings className="w-4 h-4" />
              </button>
              {/* Sorting Button */}
              <button 
                onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>{sortOrder === 'asc' ? 'Worst to Best' : 'Best to Worst'}</span>
              </button>
            </div>
            
            <div className="flex items-center gap-3">
               <span className="text-xs px-3 py-1 rounded border border-purple-200 bg-purple-50 text-purple-700 flex items-center shadow-sm font-medium">
                <Lightbulb className="mr-2 w-3 h-3" /> Sorted by AI Priority
              </span>
               {/* Store Pagination Tile (With Previous/Next) */}
               <div className="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm p-1 gap-1">
                  <button 
                    onClick={() => scrollStores('left')} 
                    className="p-1 hover:bg-slate-100 rounded text-slate-500 transition disabled:opacity-30 disabled:cursor-not-allowed"
                    disabled={currentStorePage <= 4} // Correct logic: can't go left if at start (4 stores visible)
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-bold text-slate-700 px-2 min-w-[3rem] text-center whitespace-nowrap">
                     Stores: ({currentStorePage}/{stores.length})
                  </span>
                  <button 
                    onClick={() => scrollStores('right')} 
                    className="p-1 hover:bg-slate-100 rounded text-slate-500 transition disabled:opacity-30 disabled:cursor-not-allowed"
                    // Simple check if we are near end
                    disabled={currentStorePage >= stores.length}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>

          {/* Store Container */}
          <div className="flex-1 relative overflow-hidden bg-slate-100/50 rounded-lg">
            {/* Scroll Shadows */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-100 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-100 to-transparent z-10 pointer-events-none"></div>

            <div 
              ref={storeContainerRef}
              // Added onScroll to update the "Store X of Y" counter
              onScroll={() => {
                  if (storeContainerRef.current) {
                      const scrollLeft = storeContainerRef.current.scrollLeft;
                      // Width of item + gap is roughly 366px (340 + 26)
                      // Adding 1 to make it 1-based index
                      const index = Math.round(scrollLeft / 366) + 4;
                      const newPage = Math.min(Math.max(index, 4), stores.length);
                      if (newPage !== currentStorePage) {
                          setCurrentStorePage(newPage);
                      }
                  }
              }}
              // Removed hide-scrollbar, added standard overflow
              className="flex h-full items-start overflow-x-auto gap-6 pb-4 pt-1 px-2 scroll-smooth"
            >
              {stores.map((store, index) => {
                 let badgeClass = '';
                 if(store.performanceScore < 70) badgeClass = 'bg-red-100 text-red-700 border-red-200';
                 else if(store.performanceScore < 85) badgeClass = 'bg-amber-100 text-amber-700 border-amber-200';
                 else badgeClass = 'bg-emerald-100 text-emerald-700 border-emerald-200';

                 return (
                  <div key={index} className={`flex-shrink-0 w-[340px] flex flex-col bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-t-[6px] border-l border-r border-b border-slate-200 ${storeColors[index % storeColors.length]} snap-center m-1`}>
                    
                    {/* Store Card Header */}
                    <div className="p-5 border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white rounded-t-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-slate-800 leading-tight truncate w-48">{store.name}</h3>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${badgeClass}`}>
                              {store.status}
                            </span>
                            <span className="text-xs font-medium text-slate-500">Score: <b className="text-slate-800">{store.performanceScore}</b></span>
                          </div>
                        </div>
                        <div className="h-9 w-9 rounded-lg bg-white flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm">
                          <Store className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Store Metrics Tiles - Dynamically Generated from storeKpiOrder state */}
                    <div className="p-4 flex flex-col gap-3">
                        {/* Actual Sales Tile (Fixed) */}
                        <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-100 mb-0 transition group shadow-sm hover:shadow-md">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
                                    <DollarSign className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[11px] uppercase font-extrabold text-emerald-700 tracking-wider">Actual Sales</div>
                                    <div className="text-xl font-extrabold text-emerald-900 mt-0.5">{scaleValue(store.sales.actual, 'netSales', viewMode)}</div>
                                </div>
                            </div>
                             {/* Reuse the trend button for Sales if available, or just static */}
                             <div className="flex flex-col items-end gap-1">
                                <button 
                                    onClick={() => openTrendModal(store, 'netSales')} 
                                    className="text-emerald-600 hover:scale-110 transition p-1 bg-white rounded-md border border-emerald-100"
                                >
                                    <TrendingUp className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {storeKpiOrder.map((key) => {
                            const config = STORE_KPI_CONFIG[key];
                            const Icon = config.icon;
                            
                            return (
                                <div 
                                    key={key} 
                                    draggable
                                    onDragStart={(e) => handleKPIDragStart(e, key)}
                                    onDragOver={(e) => handleKPIDragOver(e, key)}
                                    onDrop={(e) => handleKPIDrop(e, key)}
                                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white transition group shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing relative"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center ${config.color} group-hover:scale-110 transition shadow-sm`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div className="group/tooltip relative">
                                            <div className="flex items-center gap-1">
                                                <div className="text-[11px] uppercase font-extrabold text-slate-400 tracking-wider hover:text-blue-600 transition-colors cursor-help">
                                                    {config.label}
                                                </div>
                                            </div>
                                            <div className={`text-xl font-extrabold ${config.color.replace('text-', 'text-opacity-90 text-')} mt-0.5`}>
                                                {getKPIValue(store, key)}
                                            </div>
                                            
                                            {/* Tooltip */}
                                            <div className="absolute bottom-full left-0 mb-2 w-48 hidden group-hover/tooltip:block bg-slate-800 text-white text-xs font-bold p-2 rounded shadow-lg z-20 pointer-events-none">
                                                {config.def}
                                                <div className="absolute top-full left-4 -mt-1 border-4 border-transparent border-t-slate-800"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <button onClick={() => openTrendModal(store, key)} className={`${config.color} hover:scale-110 transition p-1 bg-slate-100 rounded-md`}>
                                            <TrendingUp className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* AI Insight Footer */}
                    <div className="bg-[#f5f3ff] border-t border-indigo-100 p-4 rounded-b-lg mt-auto border-l-[4px] border-l-indigo-500">
                        <div className="flex items-start gap-3">
                             <div className="bg-white p-1 rounded-full shadow-sm text-indigo-500 border border-indigo-100 shrink-0 mt-0.5">
                                <Lightbulb className="w-3 h-3" />
                             </div>
                             <div>
                                <h5 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-0.5">Optimization</h5>
                                <p className="text-sm text-indigo-900 leading-snug font-bold">"{store.aiInsight}"</p>
                             </div>
                        </div>
                    </div>

                  </div>
                 );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* --- Modals --- */}

      {/* Comparison Modal (Improved Graph) */}
      {compModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 bg-opacity-40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-5xl h-[85vh] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
             <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-white">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shadow-inner">
                        <BarChart2 className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                            KPI Comparison
                            {/* LEFT SIDE DROPDOWN: Specific Section KPIs */}
                            <div className="relative inline-block ml-2">
                                <select 
                                    onChange={(e) => {
                                        const key = e.target.value;
                                        const kpi = KPI_SUPERSET[compModal.moduleId]?.find(k => k.metricKey === key);
                                        if (kpi) {
                                            openComparisonModal(`${compModal.moduleId.charAt(0).toUpperCase() + compModal.moduleId.slice(1)} - ${kpi.label}`, kpi.metricKey, kpi.aiSuggestion, compModal.moduleId);
                                        }
                                    }}
                                    className="text-xs border border-slate-300 rounded-lg py-1.5 px-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[160px] truncate"
                                    defaultValue="" 
                                >
                                     <option value="" disabled>Select Metric...</option>
                                     {KPI_SUPERSET[compModal.moduleId]?.map(kpi => (
                                        <option key={kpi.metricKey} value={kpi.metricKey}>{kpi.label}</option>
                                     ))}
                                </select>
                            </div>
                        </h3>
                        <p className="text-sm text-slate-500">{compModal.title}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                        <button onClick={() => setCompViewMode('chart')} className={`px-3 py-1.5 rounded text-xs font-medium transition ${compViewMode === 'chart' ? 'bg-white text-slate-800 shadow-sm border border-slate-200' : 'text-slate-500'}`}>Chart</button>
                        <button onClick={() => setCompViewMode('table')} className={`px-3 py-1.5 rounded text-xs font-medium transition ${compViewMode === 'table' ? 'bg-white text-slate-800 shadow-sm border border-slate-200' : 'text-slate-500'}`}>Table</button>
                    </div>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition">
                        <Download className="w-4 h-4" />
                        Export
                    </button>
                    {/* RIGHT SIDE DROPDOWN: All KPIs (Reverted Position) */}
                    <div className="relative inline-block ml-2">
                        <select 
                            onChange={(e) => {
                                const [section, key] = e.target.value.split('|');
                                const kpi = KPI_SUPERSET[section].find(k => k.metricKey === key);
                                if (kpi) {
                                    openComparisonModal(`${section.charAt(0).toUpperCase() + section.slice(1)} - ${kpi.label}`, kpi.metricKey, kpi.aiSuggestion, section);
                                }
                            }}
                            className="text-xs border border-slate-300 rounded-lg py-1.5 px-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[160px] truncate"
                            defaultValue="" 
                        >
                             <option value="" disabled>Switch Global...</option>
                             {Object.keys(KPI_SUPERSET).map(section => (
                                <optgroup key={section} label={section.charAt(0).toUpperCase() + section.slice(1)}>
                                    {KPI_SUPERSET[section].map(kpi => (
                                        <option key={kpi.metricKey} value={`${section}|${kpi.metricKey}`}>{kpi.label}</option>
                                    ))}
                                </optgroup>
                             ))}
                        </select>
                    </div>

                    <button onClick={() => setCompModal({ ...compModal, open: false })} className="w-8 h-8 rounded-lg hover:bg-slate-100 hover:text-red-500 text-slate-400 transition flex items-center justify-center">
                      <X className="w-5 h-5" />
                    </button>
                </div>
             </div>
             
             <div className="flex-1 flex overflow-hidden">
                <div className="w-64 bg-slate-50 border-r border-slate-100 p-4 flex flex-col overflow-hidden">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Stores</h4>
                    <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                        {stores.map(store => (
                          <label key={store.name} className="flex items-center space-x-2 cursor-pointer hover:bg-slate-100 p-1 rounded transition select-none">
                              <input 
                                type="checkbox" 
                                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                checked={compModal.stores.includes(store.name)}
                                onChange={() => toggleStoreSelection(store.name)}
                              />
                              <span className="text-xs text-slate-600 font-medium">{store.name}</span>
                          </label>
                        ))}
                    </div>
                </div>
                
                <div className="flex-1 p-6 relative bg-white overflow-hidden flex flex-col">
                    <div className="flex-1 min-h-0 overflow-hidden relative">
                        {compViewMode === 'chart' ? (
                        <ComparisonBarChart 
                            labels={stores.filter(s => compModal.stores.includes(s.name)).map(s => s.name)} 
                            values={stores.filter(s => compModal.stores.includes(s.name)).map(s => {
                                const val = s.metrics[compModal.metric];
                                return typeof val === 'number' ? val : 0; 
                            })} 
                        />
                        ) : (
                        <div className="w-full h-full overflow-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase bg-slate-50 sticky top-0">
                                        <th className="py-3 px-4 font-semibold">Store</th>
                                        <th className="py-3 px-4 font-semibold text-right">Value</th>
                                        <th className="py-3 px-4 font-semibold text-right">Variance</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm text-slate-700 divide-y divide-slate-100">
                                    {stores.filter(s => compModal.stores.includes(s.name)).map((s, idx, arr) => {
                                    const val = typeof s.metrics[compModal.metric] === 'number' ? s.metrics[compModal.metric] : 0;
                                    const avg = arr.reduce((acc, curr) => acc + (typeof curr.metrics[compModal.metric] === 'number' ? curr.metrics[compModal.metric] : 0), 0) / arr.length;
                                    const diff = val - avg;
                                    return (
                                        <tr key={s.name}>
                                            <td className="py-3 px-4 font-medium text-slate-700">{s.name}</td>
                                            <td className="py-3 px-4 text-right font-mono text-slate-800">{val}</td>
                                            <td className={`py-3 px-4 text-right font-mono text-xs ${diff > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                                                {diff > 0 ? '+' : ''}{diff.toFixed(1)}
                                            </td>
                                        </tr>
                                    );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        )}
                    </div>

                    <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-4 shrink-0">
                        <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600 border border-indigo-50">
                            <Lightbulb className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-indigo-900 mb-1 flex items-center">
                                AI Performance Recommendation
                                <span className="ml-2 text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">BETA</span>
                            </h4>
                            <p className="text-lg text-indigo-900 leading-relaxed font-bold">
                                {compModal.insight}
                            </p>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Settings Modal (Left Panel) */}
      {settingsModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 bg-opacity-40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-slate-500" />
                    Configure Section KPIs
                </h3>
                <button onClick={() => setSettingsModal({ open: false, moduleId: null, selectedKpis: [], message: '' })} className="text-slate-400 hover:text-red-500 transition">
                  <X className="w-5 h-5" />
                </button>
             </div>
             
             <div className="p-6 bg-slate-50">
                <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Select Section</label>
                    <select 
                        value={settingsModal.moduleId}
                        onChange={(e) => openSettingsModal(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg text-slate-700 font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                        {INITIAL_MODULES.map(m => (
                            <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                         <label className="text-xs font-bold text-slate-500 uppercase">Available KPIs</label>
                         <span className={`text-xs font-bold ${settingsModal.selectedKpis.length >= 4 ? 'text-red-500' : 'text-blue-500'}`}>
                             {settingsModal.selectedKpis.length} / 4 Selected
                         </span>
                    </div>
                    
                    <div className="bg-white border border-slate-200 rounded-lg max-h-60 overflow-y-auto p-2 space-y-1">
                        {KPI_SUPERSET[settingsModal.moduleId]?.map(kpi => (
                            <label key={kpi.metricKey} className="flex items-center p-2 hover:bg-slate-50 rounded-md cursor-pointer transition-colors group">
                                <input 
                                    type="checkbox" 
                                    checked={settingsModal.selectedKpis.includes(kpi.metricKey)}
                                    onChange={() => toggleKpiSelection(kpi)}
                                    className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                />
                                <div className="ml-3 flex-1">
                                    <div className="text-sm font-bold text-slate-700 group-hover:text-blue-700">{kpi.label}</div>
                                    <div className="text-xs text-slate-400">{kpi.value} (Current)</div>
                                </div>
                            </label>
                        ))}
                    </div>
                    
                    {settingsModal.message && (
                        <div className="mt-2 text-xs font-bold text-red-500 flex items-center bg-red-50 p-2 rounded border border-red-100">
                             <AlertCircle className="w-3 h-3 mr-1" />
                             {settingsModal.message}
                        </div>
                    )}
                </div>
             </div>
             
             <div className="p-4 border-t border-slate-100 bg-white flex justify-end gap-3">
                <button 
                    onClick={() => setSettingsModal({ open: false, moduleId: null, selectedKpis: [], message: '' })}
                    className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition"
                >
                    Cancel
                </button>
                <button 
                    onClick={saveSettings}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition shadow-sm"
                >
                    Save Changes
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Store KPI Configuration Modal (Right Panel - UPDATED) */}
      {storeSettingsModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 bg-opacity-40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-slate-500" />
                    Configure Store KPIs
                </h3>
                <button onClick={() => setStoreSettingsModal({ open: false, selectedKpis: [], message: '' })} className="text-slate-400 hover:text-red-500 transition">
                  <X className="w-5 h-5" />
                </button>
             </div>
             
             <div className="p-6 bg-slate-50">
                {/* No Category Selection as per request */}
                
                <div>
                    <div className="flex justify-between items-center mb-2">
                         <label className="text-xs font-bold text-slate-500 uppercase">Available Metrics</label>
                         <span className={`text-xs font-bold ${storeSettingsModal.selectedKpis.length >= 5 ? 'text-red-500' : 'text-blue-500'}`}>
                             {storeSettingsModal.selectedKpis.length} / 5 Selected
                         </span>
                    </div>
                    
                    <div className="bg-white border border-slate-200 rounded-lg max-h-60 overflow-y-auto p-2 space-y-1">
                        {STORE_KPI_SUPERSET_LIST.map(kpi => (
                            <label key={kpi.key} className="flex items-center p-2 hover:bg-slate-50 rounded-md cursor-pointer transition-colors group">
                                <input 
                                    type="checkbox" 
                                    checked={storeSettingsModal.selectedKpis.includes(kpi.key)}
                                    onChange={() => toggleStoreKpiSelection(kpi.key)}
                                    className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                />
                                <div className="ml-3 flex-1">
                                    <div className="text-sm font-bold text-slate-700 group-hover:text-blue-700">{kpi.label}</div>
                                </div>
                            </label>
                        ))}
                    </div>
                    
                    {storeSettingsModal.message && (
                        <div className="mt-2 text-xs font-bold text-red-500 flex items-center bg-red-50 p-2 rounded border border-red-100">
                             <AlertCircle className="w-3 h-3 mr-1" />
                             {storeSettingsModal.message}
                        </div>
                    )}
                </div>
             </div>
             
             <div className="p-4 border-t border-slate-100 bg-white flex justify-end gap-3">
                <button 
                    onClick={() => setStoreSettingsModal({ open: false, selectedKpis: [], message: '' })}
                    className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition"
                >
                    Cancel
                </button>
                <button 
                    onClick={saveStoreSettings}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition shadow-sm"
                >
                    Save Changes
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Trend Modal */}
      {trendModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 bg-opacity-40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl rounded-2xl p-6 relative shadow-xl border border-slate-200 flex flex-col animate-in zoom-in-95 duration-200 max-h-[90vh]">
             <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                        KPI Trend Analysis
                        {/* Dropdown for metric switching */}
                        <div className="relative inline-block">
                            <select 
                                value={trendModal.metricKey}
                                onChange={(e) => switchTrendMetric(e.target.value)}
                                className="text-sm border border-slate-300 rounded-lg py-1 px-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 ml-2"
                            >
                                {Object.keys(STORE_KPI_CONFIG).map(key => (
                                    <option key={key} value={key}>{STORE_KPI_CONFIG[key].label}</option>
                                ))}
                            </select>
                        </div>
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">Analyzing: <span className="font-bold text-slate-700">{trendModal.store?.name}</span></p>
                </div>
                <div className="flex items-center gap-4">
                    {/* View Switcher */}
                    <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                        <button onClick={() => setTrendViewMode('graph')} className={`px-3 py-1 rounded text-xs font-medium transition ${trendViewMode === 'graph' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>Graph</button>
                        <button onClick={() => setTrendViewMode('table')} className={`px-3 py-1 rounded text-xs font-medium transition ${trendViewMode === 'table' ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>Table</button>
                    </div>

                    <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                        {['Daily', 'Weekly', 'Monthly'].map(range => (
                          <button 
                            key={range}
                            onClick={() => setTrendRange(range.toLowerCase())}
                            className={`px-3 py-1 rounded text-xs font-medium transition ${trendRange === range.toLowerCase() ? 'bg-white text-blue-600 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
                          >
                            {range}
                          </button>
                        ))}
                    </div>
                    <button onClick={() => setTrendModal({ ...trendModal, open: false })} className="text-slate-400 hover:text-red-500 transition">
                      <X className="w-6 h-6" />
                    </button>
                </div>
             </div>

             <div className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-100 min-h-[300px] overflow-hidden mb-4">
                {trendViewMode === 'graph' ? (
                   <ModalLineChart data={chartData} labels={chartLabels} />
                ) : (
                   <div className="w-full h-full overflow-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase bg-slate-100 sticky top-0">
                                    <th className="py-3 px-4 font-semibold">Timeframe</th>
                                    <th className="py-3 px-4 font-semibold text-right">Value</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-slate-700 divide-y divide-slate-200 bg-white">
                                {chartLabels.map((label, i) => (
                                    <tr key={label}>
                                        <td className="py-3 px-4 font-medium text-slate-700">{label}</td>
                                        <td className="py-3 px-4 text-right font-mono text-slate-800">{chartData.length ? (typeof chartData[i] === 'number' ? chartData[i]?.toFixed(2) : 'Complex') : '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                   </div>
                )}
             </div>

             {/* AI Suggestion Banner */}
             <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-4">
                <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-600 border border-indigo-50">
                    <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-indigo-900 mb-1 flex items-center">
                        AI Performance Recommendation
                        <span className="ml-2 text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">BETA</span>
                    </h4>
                    <p className="text-lg text-indigo-900 leading-relaxed font-bold">
                        {trendModal.insight}
                    </p>
                </div>
             </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
