'use client';

import React, { useState } from 'react';
import { X, Ruler, HelpCircle, Check, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGender?: 'men' | 'women' | 'kids';
}

interface SizeRow {
  ukIndia: string;
  cm: string;
  euro: string;
  us: string;
}

const menSizes: SizeRow[] = [
  { ukIndia: '6', cm: '24.5 - 25.0', euro: '40', us: '7' },
  { ukIndia: '7', cm: '25.1 - 25.7', euro: '41', us: '8' },
  { ukIndia: '8', cm: '25.8 - 26.5', euro: '42', us: '9' },
  { ukIndia: '9', cm: '26.6 - 27.3', euro: '43', us: '10' },
  { ukIndia: '10', cm: '27.4 - 28.0', euro: '44', us: '11' },
  { ukIndia: '11', cm: '28.1 - 28.8', euro: '45', us: '12' },
  { ukIndia: '12', cm: '28.9 - 29.6', euro: '46', us: '13' },
];

const womenSizes: SizeRow[] = [
  { ukIndia: '3', cm: '22.0 - 22.5', euro: '36', us: '5' },
  { ukIndia: '4', cm: '22.6 - 23.2', euro: '37', us: '6' },
  { ukIndia: '5', cm: '23.3 - 24.0', euro: '38', us: '7' },
  { ukIndia: '6', cm: '24.1 - 24.8', euro: '39', us: '8' },
  { ukIndia: '7', cm: '24.9 - 25.5', euro: '40', us: '9' },
  { ukIndia: '8', cm: '25.6 - 26.2', euro: '41', us: '10' },
];

const kidsSizes: SizeRow[] = [
  { ukIndia: '11 (Kids)', cm: '17.5 - 18.2', euro: '29', us: '11.5' },
  { ukIndia: '12 (Kids)', cm: '18.3 - 19.0', euro: '30', us: '12.5' },
  { ukIndia: '13 (Kids)', cm: '19.1 - 19.8', euro: '31', us: '13.5' },
  { ukIndia: '1 (Junior)', cm: '19.9 - 20.6', euro: '33', us: '1.5' },
  { ukIndia: '2 (Junior)', cm: '20.7 - 21.4', euro: '34', us: '2.5' },
  { ukIndia: '3 (Junior)', cm: '21.5 - 22.2', euro: '35', us: '3.5' },
  { ukIndia: '4 (Junior)', cm: '22.3 - 23.0', euro: '36', us: '4.5' },
  { ukIndia: '5 (Junior)', cm: '23.1 - 23.8', euro: '37', us: '5.5' },
];

export default function SizeGuideModal({
  isOpen,
  onClose,
  initialGender = 'men',
}: SizeGuideModalProps) {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'men' | 'women' | 'kids'>(initialGender);
  const [footLengthCm, setFootLengthCm] = useState<number>(26.0);

  if (!isOpen) return null;

  // Calculate recommended UK size based on cm
  const calculateRecommendedSize = (cm: number, gender: 'men' | 'women' | 'kids'): string => {
    if (gender === 'men') {
      if (cm < 24.5) return 'UK 5 or Under';
      if (cm <= 25.0) return 'UK 6';
      if (cm <= 25.7) return 'UK 7';
      if (cm <= 26.5) return 'UK 8';
      if (cm <= 27.3) return 'UK 9';
      if (cm <= 28.0) return 'UK 10';
      if (cm <= 28.8) return 'UK 11';
      return 'UK 12+';
    } else if (gender === 'women') {
      if (cm < 22.0) return 'UK 2 or Under';
      if (cm <= 22.5) return 'UK 3';
      if (cm <= 23.2) return 'UK 4';
      if (cm <= 24.0) return 'UK 5';
      if (cm <= 24.8) return 'UK 6';
      if (cm <= 25.5) return 'UK 7';
      return 'UK 8+';
    } else {
      if (cm <= 18.2) return 'Kids 11';
      if (cm <= 19.0) return 'Kids 12';
      if (cm <= 19.8) return 'Kids 13';
      if (cm <= 20.6) return 'Junior 1';
      if (cm <= 21.4) return 'Junior 2';
      if (cm <= 22.2) return 'Junior 3';
      if (cm <= 23.0) return 'Junior 4';
      return 'Junior 5';
    }
  };

  const recommendedSize = calculateRecommendedSize(footLengthCm, activeTab);
  const tableData = activeTab === 'men' ? menSizes : activeTab === 'women' ? womenSizes : kidsSizes;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 text-[#c8102e] flex items-center justify-center font-bold">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-gray-900 leading-tight">
                {language === 'ta' ? 'காலணி அளவு வழிகாட்டி' : 'Footwear Size Guide & Calculator'}
              </h3>
              <p className="text-[11px] text-gray-500">
                {language === 'ta'
                  ? 'UK & இந்திய அளவீடு (Standard Indian Footwear Sizing)'
                  : 'Indian & UK Footwear Standard (Bata / Relaxo / Paragon scale)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gender Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-2xl">
          {(['men', 'women', 'kids'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-xs font-bold rounded-xl capitalize transition-all ${
                activeTab === tab
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab === 'men'
                ? language === 'ta'
                  ? 'ஆண்கள்'
                  : 'Men'
                : tab === 'women'
                ? language === 'ta'
                  ? 'பெண்கள்'
                  : 'Women'
                : language === 'ta'
                ? 'குழந்தைகள்'
                : 'Kids / Juniors'}
            </button>
          ))}
        </div>

        {/* Interactive CM Slider Calculator */}
        <div className="bg-red-50/60 border border-red-200/70 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <span>{language === 'ta' ? 'உங்கள் பாதத்தின் நீளம் (செ.மீ)' : 'Your Foot Length (in CM):'}</span>
            </label>
            <span className="text-sm font-black text-[#c8102e] bg-white px-2.5 py-0.5 rounded-lg border border-red-200 shadow-2xs">
              {footLengthCm.toFixed(1)} cm / {(footLengthCm / 2.54).toFixed(1)} inches
            </span>
          </div>

          <input
            type="range"
            min={activeTab === 'kids' ? 16 : activeTab === 'women' ? 21 : 23}
            max={activeTab === 'kids' ? 24 : activeTab === 'women' ? 27 : 30}
            step="0.1"
            value={footLengthCm}
            onChange={(e) => setFootLengthCm(parseFloat(e.target.value))}
            className="w-full accent-[#c8102e] cursor-pointer"
          />

          <div className="bg-white p-3 rounded-xl border border-red-100 flex items-center justify-between">
            <div className="text-left">
              <p className="text-[10px] uppercase font-bold text-gray-500">
                {language === 'ta' ? 'பரிந்துரைக்கப்படும் அளவு' : 'Recommended Size'}
              </p>
              <p className="text-lg font-black text-gray-900">{recommendedSize}</p>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold">
              <Check className="w-3.5 h-3.5" />
              <span>Perfect Fit</span>
            </div>
          </div>
        </div>

        {/* Size Chart Table */}
        <div className="overflow-x-auto border border-gray-200 rounded-2xl">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-700 border-b border-gray-200 font-bold">
              <tr>
                <th className="p-2.5">UK / India Size</th>
                <th className="p-2.5">Foot Length (CM)</th>
                <th className="p-2.5">Euro Size</th>
                <th className="p-2.5">US Size</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
              {tableData.map((row) => {
                const isSelected = recommendedSize.includes(row.ukIndia);
                return (
                  <tr
                    key={row.ukIndia}
                    className={isSelected ? 'bg-red-50/50 font-bold text-[#c8102e]' : 'hover:bg-gray-50'}
                  >
                    <td className="p-2.5 flex items-center gap-1">
                      {row.ukIndia}
                      {isSelected && <span className="text-[9px] bg-[#c8102e] text-white px-1.5 py-0.2 rounded font-bold">You</span>}
                    </td>
                    <td className="p-2.5">{row.cm} cm</td>
                    <td className="p-2.5">{row.euro}</td>
                    <td className="p-2.5">{row.us}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* How to measure tips */}
        <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 text-xs space-y-1.5 text-gray-600">
          <div className="flex items-center gap-1.5 font-bold text-gray-900">
            <Info className="w-4 h-4 text-[#c8102e]" />
            <span>{language === 'ta' ? 'பாதத்தை அளப்பது எப்படி?' : 'How to measure your foot with a ruler:'}</span>
          </div>
          <ol className="list-decimal pl-4 space-y-1 text-[11px] leading-relaxed">
            <li>Place a blank sheet of paper flat on the floor against a straight wall.</li>
            <li>Stand with your heel gently touching the wall and mark the tip of your longest toe with a pencil.</li>
            <li>Use a ruler to measure the distance in centimeters from the wall edge to the pencil mark.</li>
            <li>If you are between two sizes, choose the larger size for maximum comfort!</li>
          </ol>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 bg-gray-900 hover:bg-black text-white font-extrabold text-xs rounded-xl shadow-xs"
        >
          {language === 'ta' ? 'சரி, புரிந்துவிட்டது' : 'GOT IT, CLOSE'}
        </button>
      </div>
    </div>
  );
}
