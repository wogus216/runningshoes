'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Shoe } from '@/types/shoe';

type EnhancedCompareTableProps = {
  shoes: Shoe[];
  onRemove?: (shoeId: string) => void;
};

type CompareRowProps = {
  label: string;
  values: (string | number | React.ReactNode)[];
  highlight?: 'min' | 'max' | 'none';
  format?: (value: string | number | React.ReactNode) => string | number | React.ReactNode;
};

function CompareRow({ label, values, highlight = 'none', format }: CompareRowProps) {
  if (values.every(value => value === undefined || value === null || value === '-')) return null;
  const numericValues = values.map(v => (typeof v === 'number' ? v : parseFloat(String(v)) || 0));
  const minVal = Math.min(...numericValues.filter(v => v > 0));
  const maxVal = Math.max(...numericValues);

  return (
    <tr className="border-b border-sky-100">
      <td className="whitespace-nowrap bg-sky-50 py-3 px-4 text-sm font-medium text-sky-800">
        {label}
      </td>
      {values.map((value, idx) => {
        const numVal = typeof value === 'number' ? value : parseFloat(String(value)) || 0;
        const isHighlighted =
          highlight !== 'none' &&
          numVal > 0 &&
          ((highlight === 'min' && numVal === minVal) || (highlight === 'max' && numVal === maxVal));

        return (
          <td
            key={idx}
            className={cn(
              "py-3 px-4 text-sm text-center",
              isHighlighted && "bg-sky-50 text-sky-700 font-semibold"
            )}
          >
            {format ? format(value) : value}
          </td>
        );
      })}
    </tr>
  );
}

export function EnhancedCompareTable({ shoes, onRemove }: EnhancedCompareTableProps) {
  if (shoes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">비교할 신발을 선택해주세요</p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b-2 border-sky-100">
              <th className="w-40 bg-sky-50 py-4 px-4 text-left text-sm font-semibold text-sky-950">
                항목
              </th>
              {shoes.map(shoe => (
                <th
                  key={shoe.id || shoe.slug}
                  className="py-4 px-4 text-center min-w-[180px]"
                >
                  <div className="relative">
                    {onRemove && (
                      <button
                        onClick={() => onRemove(shoe.id || shoe.slug || '')}
                        aria-label={`${shoe.name} 비교에서 제거`}
                        className="absolute -top-1 -right-1 p-2 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-full bg-sky-50 text-sky-800 hover:bg-red-100 hover:text-red-500"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {shoe.brand}
                    </p>
                    <Link
                      href={`/shoes/${shoe.slug}`}
                      className="text-base font-bold text-slate-900 hover:text-accent"
                    >
                      {shoe.name}
                    </Link>
                    <p className="text-xs text-slate-400 mt-1">{shoe.category}</p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* 기본 정보 */}
            <tr className="bg-slate-800">
              <td colSpan={shoes.length + 1} className="py-2 px-4 text-xs font-bold text-white uppercase tracking-wider">
                기본 정보
              </td>
            </tr>
            <CompareRow
              label="가격"
              values={shoes.map(s => s.priceAnalysis?.msrp || s.price || '-')}
              highlight="min"
              format={v => (typeof v === 'number' ? `₩${v.toLocaleString()}` : v)}
            />

            {/* 스펙 */}
            <tr className="bg-slate-800">
              <td colSpan={shoes.length + 1} className="py-2 px-4 text-xs font-bold text-white uppercase tracking-wider">
                스펙
              </td>
            </tr>
            <CompareRow
              label="무게"
              values={shoes.map(s => s.specs?.weight || '-')}
              highlight="min"
              format={v => (typeof v === 'number' ? `${v}g` : v)}
            />

            {/* 생체역학 */}
            <tr className="bg-slate-800">
              <td colSpan={shoes.length + 1} className="py-2 px-4 text-xs font-bold text-white uppercase tracking-wider">
                생체역학
              </td>
            </tr>
            <CompareRow
              label="힐 스택"
              values={shoes.map(s => s.biomechanics?.stackHeight?.heel || '-')}
              format={v => (typeof v === 'number' ? `${v}mm` : v)}
            />
            <CompareRow
              label="포어풋 스택"
              values={shoes.map(s => s.biomechanics?.stackHeight?.forefoot || '-')}
              format={v => (typeof v === 'number' ? `${v}mm` : v)}
            />
            <CompareRow
              label="드롭"
              values={shoes.map(s => s.biomechanics?.drop ?? s.specs?.drop ?? '-')}
              format={v => (typeof v === 'number' ? `${v}mm` : v)}
            />
            <CompareRow
              label="카본 보강 구조"
              values={shoes.map(s =>
                s.biomechanics?.carbonPlate === undefined
                  ? '-'
                  : s.biomechanics.carbonPlate
                  ? '있음'
                  : '없음'
              )}
            />
            <CompareRow
              label="미드솔"
              values={shoes.map(s => s.biomechanics?.midsoleType || '-')}
            />

            {shoes.some(shoe => shoe.koreanFootFit?.wideOptions === true) && <CompareRow
              label="와이드 옵션"
              values={shoes.map(s =>
                s.koreanFootFit?.wideOptions === undefined
                  ? '-'
                  : s.koreanFootFit.wideOptions
                  ? '있음'
                  : '미확인'
              )}
            />}

          </tbody>
        </table>
      </div>
    </>
  );
}
