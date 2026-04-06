import { Link } from "wouter";
import { monthsData, themeLines, annualOverview, getThemeLine } from "@/data/calendarData";
import { getMonthSoftTopics, softCategories, type SoftCategoryId } from "@/data/softTopics";
import { ChevronRight, CalendarDays, ArrowRight } from "lucide-react";
import { useState } from "react";
 
const currentMonth = new Date().getMonth() + 1;
const currentMonthData = monthsData.find(m => m.id === currentMonth)!;
const nextMonthId = currentMonth === 12 ? 1 : currentMonth + 1;
const nextMonthData = monthsData.find(m => m.id === nextMonthId)!;
 
function collectAllItems(monthData: typeof currentMonthData) {
  const items: Array<{
    name: string;
    date: string;
    urgency: 'high' | 'medium' | 'low';
    description: string;
    themeLineId: string;
    category: string;
  }> = [];
  Object.entries(monthData.themes).forEach(([themeLineId, categories]) => {
    categories.forEach(cat => {
      cat.items.forEach(item => {
        items.push({
          name: item.name,
          date: item.date,
          urgency: item.urgency,
          description: item.description,
          themeLineId,
          category: cat.category,
        });
      });
    });
  });
  return items;
}
 
const currentItems = collectAllItems(currentMonthData);
const nextMonthItems = collectAllItems(nextMonthData);
const currentSoftTopics = getMonthSoftTopics(currentMonth);
const nextSoftTopics = getMonthSoftTopics(nextMonthId);
 
export default function Home() {
  const [showAllMonths, setShowAllMonths] = useState(false);
 
  return (
    <div>
      {/* ===== 首頁 Hero 區塊 — 白底大標題，與月份頁的深色 Banner 形成對比 ===== */}
      <div className="bg-white border-b border-gray-100">
        <div className="container py-10">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-2">逗點教室品牌行銷處</p>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {currentMonthData.name}
                <span className="text-lg font-normal text-gray-400 ml-3">行銷話題行事曆</span>
              </h1>
              <p className="text-sm text-gray-500">
                本月共 {currentItems.length} 項行銷項目
                {currentSoftTopics.length > 0 && ` / ${currentSoftTopics.length} 項內容靈感`}
              </p>
            </div>
            <Link href={`/month/${currentMonth}`} className="hidden sm:flex items-center gap-2 bg-[#1a1a1a] text-white text-sm px-5 py-2.5 rounded-lg hover:bg-[#333] transition-colors shrink-0">
              進入本月詳情
              <ArrowRight size={14} />
            </Link>
          </div>
          {/* 手機版按鈕 */}
          <Link href={`/month/${currentMonth}`} className="sm:hidden flex items-center justify-center gap-2 bg-[#1a1a1a] text-white text-sm px-5 py-2.5 rounded-lg hover:bg-[#333] transition-colors mt-4">
            進入本月詳情
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
 
      <div className="container py-8 space-y-10">
 
        {/* ===== 本月重點時程 ===== */}
        {currentMonthData.reminders.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#1a1a1a] rounded-full" />
              本月重點時程
            </h2>
            <div className="relative pl-8 border-l-2 border-gray-200 space-y-4 ml-1">
              {currentMonthData.reminders.map((r, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[29px] top-2 w-3.5 h-3.5 rounded-full border-2 border-white bg-[#1a1a1a] shadow-sm" />
                  <div className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 hover:shadow-sm transition-all">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs font-semibold text-gray-900 bg-gray-100 px-2.5 py-0.5 rounded font-mono">{r.date}</span>
                      {r.relatedThemes.map(tid => {
                        const t = getThemeLine(tid);
                        return t ? (
                          <span key={tid} className={`text-[10px] px-1.5 py-0.5 rounded ${t.bgColor} ${t.color}`}>{t.name}</span>
                        ) : null;
                      })}
                    </div>
                    <h3 className="font-semibold text-sm text-gray-900 mb-1">{r.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{r.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
 
        {/* ===== 本月主題線分佈 ===== */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
            <span className="w-1.5 h-6 bg-[#1a1a1a] rounded-full" />
            本月主題線
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {themeLines.map((theme) => {
              const categories = currentMonthData.themes[theme.id] || [];
              const count = categories.reduce((s, c) => s + c.items.length, 0);
              return (
                <Link key={theme.id} href={`/month/${currentMonth}`}>
                  <div className={`border rounded-lg p-4 hover:shadow-sm transition-all hover:-translate-y-0.5 ${theme.borderColor} bg-white`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-bold ${theme.color}`}>{theme.name}</span>
                      <span className="text-2xl font-bold text-gray-900">{count}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 line-clamp-1">{theme.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
 
        {/* ===== 本月內容靈感 ===== */}
        {currentSoftTopics.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#1a1a1a] rounded-full" />
              本月內容靈感
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentSoftTopics.map((topic) => {
                const cat = softCategories[topic.category as SoftCategoryId];
                return (
                  <div key={topic.id} className={`border rounded-lg p-5 ${cat.borderColor} bg-white hover:shadow-sm transition-shadow`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${cat.bgColor} ${cat.color}`}>{cat.name}</span>
                      <span className="text-xs text-gray-400">{topic.targetAudience}</span>
                    </div>
                    <h3 className="font-bold text-sm text-gray-900 mb-1.5">{topic.title}</h3>
                    <p className="text-xs text-gray-500 mb-3 leading-relaxed">{topic.description}</p>
                    <div className="space-y-1.5">
                      {topic.contentIdeas.map((idea, idx) => (
                        <div key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                          <span className="text-gray-300 mt-0.5 shrink-0">-</span>
                          <span>{idea}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-gray-50">
                      {topic.suggestedFormat.map((f, idx) => (
                        <span key={idx} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{f}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
 
        {/* ===== 下個月預備 ===== */}
        <section className="border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <CalendarDays size={18} className="text-gray-400" />
              下個月預備 — {nextMonthData.name}
            </h2>
            <Link href={`/month/${nextMonthId}`} className="text-xs text-[#38b900] hover:underline flex items-center gap-1 font-medium">
              查看詳情 <ChevronRight size={12} />
            </Link>
          </div>
          {nextMonthItems.length > 0 ? (
            <div className="space-y-2.5 mb-4">
              {nextMonthItems.slice(0, 6).map((item, i) => {
                const theme = getThemeLine(item.themeLineId);
                return (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-gray-300" />
                    <span className="font-medium text-gray-800">{item.name}</span>
                    <span className="text-xs text-gray-400 font-mono">{item.date}</span>
                    {theme && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${theme.bgColor} ${theme.color}`}>{theme.name}</span>
                    )}
                  </div>
                );
              })}
              {nextMonthItems.length > 6 && (
                <p className="text-xs text-gray-400 ml-5">...還有 {nextMonthItems.length - 6} 項</p>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-400 mb-4">下個月暫無項目</p>
          )}
          {nextSoftTopics.length > 0 && (
            <div className="pt-3 border-t border-gray-200">
              <p className="text-xs font-medium text-gray-500 mb-2">內容靈感可提前準備：</p>
              <div className="flex flex-wrap gap-2">
                {nextSoftTopics.slice(0, 4).map((t) => {
                  const cat = softCategories[t.category as SoftCategoryId];
                  return (
                    <span key={t.id} className={`text-xs px-2.5 py-1 rounded ${cat.bgColor} ${cat.color}`}>
                      {t.title}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </section>
 
        {/* ===== 12 個月份快速導覽 ===== */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#1a1a1a] rounded-full" />
              全年月份導覽
            </h2>
            <button
              onClick={() => setShowAllMonths(!showAllMonths)}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showAllMonths ? '收合' : '展開全部'}
            </button>
          </div>
          <div className={`grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 pt-3 ${!showAllMonths ? 'max-h-[230px] overflow-hidden relative' : ''}`}>
            {monthsData.map((month) => {
              const isCurrent = month.id === currentMonth;
              const totalItems = Object.values(month.themes).reduce(
                (sum, cats) => sum + cats.reduce((s, c) => s + c.items.length, 0), 0
              );
 
              return (
                <Link key={month.id} href={`/month/${month.id}`}>
                  <div className={`group relative border rounded-lg p-3.5 text-center transition-all hover:shadow-sm hover:-translate-y-0.5 overflow-visible ${
                    isCurrent ? 'border-[#38b900] bg-[#38b900]/[0.04] ring-1 ring-[#38b900]/20' : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}>
                    {isCurrent && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[9px] font-bold bg-[#38b900] text-white px-2 py-0.5 rounded-full whitespace-nowrap z-10">
                        本月
                      </span>
                    )}
                    <div className="text-2xl font-bold text-gray-900">{month.id}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{month.name}</div>
                    <div className="text-[10px] text-gray-500 mt-1.5">{totalItems} 項</div>
                  </div>
                </Link>
              );
            })}
            {!showAllMonths && (
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
            )}
          </div>
        </section>
 
        {/* ===== 年度重大時程總覽 ===== */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-3">
            <span className="w-1.5 h-6 bg-[#1a1a1a] rounded-full" />
            年度重大時程總覽
          </h2>
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1a1a1a] text-white">
                  <th className="text-left px-4 py-3 font-medium text-xs whitespace-nowrap">月份</th>
                  <th className="text-left px-4 py-3 font-medium text-xs whitespace-nowrap">
                    <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1.5 align-middle" />
                    招生
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-xs whitespace-nowrap">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-400 mr-1.5 align-middle" />
                    競賽考試
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-xs whitespace-nowrap">
                    <span className="inline-block w-2 h-2 rounded-full bg-amber-400 mr-1.5 align-middle" />
                    營隊/活動
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-xs whitespace-nowrap">
                    <span className="inline-block w-2 h-2 rounded-full bg-rose-400 mr-1.5 align-middle" />
                    節慶
                  </th>
                </tr>
              </thead>
              <tbody>
                {annualOverview.map((row) => (
                  <tr key={row.month} className={`border-t border-gray-100 ${row.month === currentMonth ? 'bg-[#38b900]/[0.04] font-medium' : 'hover:bg-gray-50'}`}>
                    <td className="px-4 py-2.5 font-semibold text-gray-900 whitespace-nowrap">
                      {row.month === currentMonth && <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#38b900] mr-1.5 align-middle" />}
                      <Link href={`/month/${row.month}`} className="hover:text-[#38b900] transition-colors">
                        {row.month} 月
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-gray-600 text-xs">{row.enrollment}</td>
                    <td className="px-4 py-2.5 text-gray-600 text-xs">{row.exams}</td>
                    <td className="px-4 py-2.5 text-gray-600 text-xs">{row.camps}</td>
                    <td className="px-4 py-2.5 text-gray-600 text-xs">{row.festivals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
