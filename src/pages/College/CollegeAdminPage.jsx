import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building, Users, BookOpen, Clock, TrendingUp, AlertTriangle, CheckCircle, Download, FileText, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { buildCampusReportCSV, downloadTextFile } from '../../utils/exporters';

export const CollegeAdminPage = () => {
  const { currentUser, showToast } = useApp();
  const [selectedSemester, setSelectedSemester] = useState('Fall 2026 Semester');

  const demandSupplyData = [
    { skill: 'Python', demand: 480, supply: 210, gap: 'High Deficit' },
    { skill: 'Blender 3D', demand: 390, supply: 88, gap: 'Severe Deficit' },
    { skill: 'React / Next', demand: 342, supply: 128, gap: 'Deficit' },
    { skill: 'Public Speaking', demand: 260, supply: 75, gap: 'Severe Deficit' },
    { skill: 'Graphic Design', demand: 180, supply: 310, gap: 'Surplus' },
    { skill: 'CAD SolidWorks', demand: 220, supply: 82, gap: 'Deficit' }
  ];

  const departmentData = [
    { name: 'Computer Science', value: 540, color: '#FF5733' },
    { name: 'Mechanical / CAD', value: 320, color: '#F59E0B' },
    { name: 'Design / Media', value: 290, color: '#10B981' },
    { name: 'Commerce / Econ', value: 230, color: '#121826' }
  ];

  const handleExportReport = () => {
    const csv = buildCampusReportCSV(demandSupplyData, currentUser.college, selectedSemester);
    const slug = selectedSemester.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(`skillswap-campus-report-${slug}.csv`, csv, 'text/csv;charset=utf-8');
    showToast(`Campus Skill Gap Report (${selectedSemester}) exported as CSV!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      {/* 1. Header Banner */}
      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-24 h-24 text-sun-400 opacity-25 pointer-events-none" points={16} />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase font-extrabold bg-charcoal-900 text-cream-50 px-2 py-0.5 border border-charcoal-900 shadow-editorial-sm">
                B2B UNIVERSITY SAAS PORTAL
              </span>
              <span className="font-mono text-xs text-charcoal-600 font-bold">
                Dean of Academic Affairs & Placement Oversight
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
              {currentUser.college} Institutional Dashboard
            </h1>

            <p className="font-sans text-sm text-charcoal-700 max-w-2xl">
              Track university-wide student skill health, identify curriculum gaps, verify peer teaching hours, and generate NAAC/ABET accreditation data.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Select academic semester"
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-2 bg-cream-100 border-2 border-charcoal-900 font-mono text-xs font-bold outline-none"
            >
              <option value="Fall 2026 Semester">Fall 2026 Semester</option>
              <option value="Spring 2026 Semester">Spring 2026 Semester</option>
              <option value="Annual 2025-2026">Annual 2025-2026</option>
            </select>
            <Button variant="primary" size="md" onClick={handleExportReport} icon={Download}>
              Export Report 📊
            </Button>
          </div>
        </div>

        {/* Top 4 Institutional KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t-2 border-charcoal-900 font-mono text-xs">
          <div className="p-4 bg-cream-100 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex justify-between text-charcoal-600 mb-1">
              <span>TOTAL STUDENTS</span>
              <Users className="w-4 h-4 text-coral-600" />
            </div>
            <div className="text-3xl font-black text-charcoal-900">1,480</div>
            <div className="text-[10px] text-emerald-800 font-bold mt-1">✓ 84% Active Participation</div>
          </div>

          <div className="p-4 bg-cream-100 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex justify-between text-charcoal-600 mb-1">
              <span>EXCHANGES LOGGED</span>
              <BookOpen className="w-4 h-4 text-sun-600" />
            </div>
            <div className="text-3xl font-black text-charcoal-900">3,420</div>
            <div className="text-[10px] text-charcoal-600 mt-1">Reciprocal & Credit Swaps</div>
          </div>

          <div className="p-4 bg-cream-100 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex justify-between text-charcoal-600 mb-1">
              <span>PEER TEACHING HOURS</span>
              <Clock className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-black text-emerald-800">4,890 hrs</div>
            <div className="text-[10px] text-charcoal-600 mt-1">Verified via Consensus</div>
          </div>

          <div className="p-4 bg-sun-100 border-2 border-charcoal-900 shadow-editorial-sm">
            <div className="flex justify-between text-charcoal-800 mb-1">
              <span>SKILL CREDITS CIRCULATION</span>
              <Sparkles className="w-4 h-4 text-coral-600" />
            </div>
            <div className="text-3xl font-black text-charcoal-900">48,900 CR</div>
            <div className="text-[10px] text-charcoal-700 font-bold mt-1">Internal Campus Currency</div>
          </div>
        </div>
      </div>

      {/* 2. Charts Row: Skill Supply vs Demand Gap & Departmental Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left (7 cols): Supply vs Demand Gap Bar Chart */}
        <div className="lg:col-span-7 border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
          <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-3">
            <div>
              <h3 className="font-display font-black text-xl text-charcoal-900">
                Campus Skill Supply vs Demand Gap
              </h3>
              <p className="font-mono text-xs text-charcoal-500">
                What students want to learn vs what students are equipped to teach
              </p>
            </div>
            <span className="font-mono text-[10px] bg-red-100 text-red-900 border border-red-300 px-2 py-0.5 font-bold">
              3 CRITICAL DEFICITS
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demandSupplyData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <XAxis dataKey="skill" stroke="#121826" fontSize={11} fontFamily="JetBrains Mono" />
                <YAxis stroke="#121826" fontSize={11} fontFamily="JetBrains Mono" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FAF7F2', borderColor: '#121826', borderWidth: 2, fontFamily: 'JetBrains Mono', fontSize: 11 }}
                />
                <Bar dataKey="demand" name="Learner Demand" fill="#FF5733" />
                <Bar dataKey="supply" name="Teacher Supply" fill="#121826" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="p-3 bg-cream-100 border border-charcoal-900 font-mono text-xs text-charcoal-800 flex justify-between items-center">
            <span>🔴 <strong>Most Demanded Skill:</strong> Python & Blender 3D</span>
            <span>🟢 <strong>Surplus:</strong> Graphic Design</span>
          </div>
        </div>

        {/* Right (5 cols): Department Breakdown */}
        <div className="lg:col-span-5 border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
          <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-3">
            <div>
              <h3 className="font-display font-black text-xl text-charcoal-900">
                Department Activity
              </h3>
              <p className="font-mono text-xs text-charcoal-500">Cross-departmental skill velocity</p>
            </div>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {departmentData.map((d, i) => (
              <div key={i} className="p-3 bg-cream-50 border border-charcoal-900 flex justify-between items-center">
                <span className="font-bold text-charcoal-900">{d.name}</span>
                <span className="font-bold px-2 py-0.5 text-white" style={{ backgroundColor: d.color }}>
                  {d.value} Active Swaps
                </span>
              </div>
            ))}
          </div>

          <div className="p-3 bg-sun-50 border border-sun-300 font-mono text-xs text-charcoal-800">
            💡 <strong>AI Institutional Recommendation:</strong> Schedule 2 guest workshops on <em>Public Speaking</em> and <em>Blender 3D</em> to alleviate severe campus skill deficits.
          </div>
        </div>
      </div>
    </div>
  );
};
