import { useParams, Link } from "wouter";
import { useState, useMemo, useEffect } from "react";
import { getMonthData, themeLines, getThemeLine } from "@/data/calendarData";
import type { MarketingItem, ThemeCategory } from "@/data/calendarData";
import { getMonthSoftTopics, softCategories, holistic_features, campuses, getMonthPromoTheme, type SoftCategoryId } from "@/data/softTopics";
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, ArrowUpDown, MapPin, Clock, Lightbulb, School } from "lucide-react";
import * as LucideIcons from "lucide-react";
 
type SortBy = 'default' | 'urgency';
 
function ThemeIcon({ iconName, className }: { iconName: string; className?: string }) {
  const Icon = (LucideIcons as any)[iconName];
  if (!Icon) return null;
  return <Icon size={16} className={className} />;
}
 
const urgencyLabel: Record<string, { text: string; className: string }> = {
  high: { text: '重要', className: 'bg-red-50 text-red-600 border-red-100' },
  medium: { text: '中等', className: 'bg-amber-50 text-amber-600 border-amber-100' },
  low: { text: '一般', className: 'bg-gray-50 text-gray-500 border-gray-100' },
};
 
function MarketingItemCard({ item }: { item: MarketingItem }) {
  const [expanded, setExpanded] = useState(false);
  const badge = urgencyLabel[item.urgency];
 
  return (
    <div className={`border rounded-lg bg-white transition-shadow ${expanded ? 'border-gray-300 shadow-sm' : 'border-gray-100 hover:border-gray-200'}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-4 py-3 flex items-start justify-between gap-3"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-gray-900">{item.name}</span>
            <span className="text-[11px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded font-mono">{item.date}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${badge.className}`}>{badge.text}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">{item.description}</p>
        </div>
        {expanded ? <ChevronUp size={14} className="text-gray-400 mt-1 shrink-0" /> : <ChevronDown size={14} className="text-gray-400 mt-1 shrink-0" />}
      </button>
 
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-100 pt-3">
          {item.actions.length > 0 && (
            <div>
              <h5 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">行銷動作</h5>
              <div className="flex flex-wrap gap-1.5">
                {item.actions.map((a, i) => (
                  <span key={i} className="text-xs bg-gray-50 text-gray-700 px-2.5 py-1 rounded border border-gray-100">{a}</span>
                ))}
              </div>
            </div>
          )}
          {item.materials.length > 0 && (
            <div>
              <h5 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">素材需求</h5>
              <div className="flex flex-wrap gap-1.5">
                {item.materials.map((m, i) => (
                  <span key={i} className="text-xs bg-gray-50 text-gray-700 px-2.5 py-1 rounded border border-gray-100">{m}</span>
                ))}
              </div>
            </div>
          )}
          {item.contentDirection.length > 0 && (
            <div>
              <h5 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">內容方向</h5>
              <div className="flex flex-wrap gap-1.5">
                {item.contentDirection.map((c, i) => (
                  <span key={i} className="text-xs bg-gray-50 text-gray-700 px-2.5 py-1 rounded border border-gray-100">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
 
// 預設模式：按主題線分組顯示
function ThemeCategorySection({ categories }: { categories: ThemeCategory[] }) {
  return (
    <div className="space-y-4">
      {categories.map((cat, ci) => (
        <div key={ci}>
          <h4 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 pl-1">{cat.category}</h4>
          <div className="space-y-2">
            {cat.items.map((item, ii) => (
              <MarketingItemCard key={ii} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
 
const monthColors: Record<number, string> = {
  1: 'from-slate-800 to-slate-700',
  2: 'from-rose-800 to-rose-700',
  3: 'from-emerald-800 to-emerald-700',
  4: 'from-green-800 to-green-700',
  5: 'from-amber-800 to-amber-700',
  6: 'from-cyan-800 to-cyan-700',
  7: 'from-orange-800 to-orange-700',
  8: 'from-sky-800 to-sky-700',
  9: 'from-yellow-800 to-yellow-700',
  10: 'from-teal-800 to-teal-700',
  11: 'from-indigo-800 to-indigo-700',
  12: 'from-red-800 to-red-700',
};
 
export default function MonthPage() {
  const { id } = useParams<{ id: string }>();
  const monthId = parseInt(id || "1", 10);
  const month = getMonthData(monthId);
 
  const [expandedThemes, setExpandedThemes] = useState<Set<string>>(new Set(themeLines.map(t => t.id)));
  const [sortBy, setSortBy] = useState<SortBy>('default');
  const [filterTheme, setFilterTheme] = useState<string>('all');
  const [showSoftTopics, setShowSoftTopics] = useState(true);
  const [showCampus, setShowCampus] = useState(true);
 
  // 當月份切換時，重置所有狀態
  useEffect(() => {
    setExpandedThemes(new Set(themeLines.map(t => t.id)));
    setSortBy('default');
    setFilterTheme('all');
    setShowSoftTopics(true);
    setShowCampus(true);
  }, [monthId]);
 
  if (!month) {
    return (
      <div className="container py-12 text-center">
        <p className="text-gray-400">找不到此月份資料</p>
        <Link href="/" className="text-sm text-[#38b900] hover:underline mt-2 inline-block">返回首頁</Link>
      </div>
    );
  }
 
  const prevMonth = monthId === 1 ? 12 : monthId - 1;
  const nextMonth = monthId === 12 ? 1 : monthId + 1;
  const softTopics = getMonthSoftTopics(monthId);
  const promoTheme = getMonthPromoTheme(monthId);
  const totalItems = Object.values(month.themes).reduce((sum, cats) => sum + cats.reduce((s, c) => s + c.items.length, 0), 0);
  const gradientClass = monthColors[monthId] || 'from-gray-800 to-gray-700';
 
  const toggleTheme = (themeId: string) => {
    setExpandedThemes(prev => {
      const next = new Set(prev);
      if (next.has(themeId)) next.delete(themeId);
      else next.add(themeId);
      return next;
    });
  };
 
  // 按重要程度排序時：打平所有 items，跨 category/主題線排序
  const flatSortedItems = useMemo(() => {
    if (sortBy !== 'urgency') return null;
    const items: { item: MarketingItem; themeId: string }[] = [];
    themeLines.forEach(theme => {
      if (filterTheme !== 'all' && theme.id !== filterTheme) return;
      const categories = month.themes[theme.id] || [];
      categories.forEach(cat => {
        cat.items.forEach(item => {
          items.push({ item, themeId: theme.id });
        });
      });
    });
    const order = { high: 0, medium: 1, low: 2 };
    items.sort((a, b) => order[a.item.urgency] - order[b.item.urgency]);
    return items;
  }, [sortBy, filterTheme, month.themes]);
 
  // 計算各區塊的步驟編號
  let sectionNum = 0;
 
  return (
    <div>
      {/* ===== 月份頂部 Banner ===== */}
      <div className={`bg-gradient-to-r ${gradientClass} text-white`}>
        <div className="container py-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-white/60 hover:text-white transition-colors">首頁</Link>
              <span className="text-white/30">/</span>
              <span className="text-white font-medium">{month.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Link href={`/month/${prevMonth}`} className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors flex items-center gap-1 text-sm">
                <ChevronLeft size={16} />
                <span className="hidden sm:inline">{prevMonth}月</span>
              </Link>
              <Link href={`/month/${nextMonth}`} className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors flex items-center gap-1 text-sm">
                <span className="hidden sm:inline">{nextMonth}月</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">{month.name}</h1>
          <div className="flex items-center gap-4 text-white/70 text-sm">
            <span>{totalItems} 項行銷項目</span>
            {softTopics.length > 0 && (
              <>
                <span className="text-white/30">|</span>
                <span>{softTopics.length} 項內容靈感</span>
              </>
            )}
          </div>
        </div>
      </div>
 
      <div className="container py-8 space-y-10">
 
        {/* ===== 區塊 1：本月重點時程 ===== */}
        {month.reminders.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-sm font-bold shrink-0">
                {++sectionNum}
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Clock size={18} className="text-gray-400" />
                  本月重點時程
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">需要留意的重要日期與節點</p>
              </div>
            </div>
            <div className="relative pl-8 border-l-2 border-gray-200 space-y-4 ml-4">
              {month.reminders.map((r, i) => (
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
 
        {/* ===== 分隔線 ===== */}
        <hr className="border-gray-100" />
 
        {/* ===== 區塊 2：六大主題線 ===== */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-sm font-bold shrink-0">
              {++sectionNum}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900">六大主題線</h2>
              <p className="text-xs text-gray-400 mt-0.5">本月各主題線的行銷項目</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSortBy(sortBy === 'default' ? 'urgency' : 'default')}
                className={`flex items-center gap-1.5 text-xs border rounded-lg px-3 py-1.5 transition-colors ${
                  sortBy === 'urgency'
                    ? 'border-[#1a1a1a] bg-[#1a1a1a] text-white'
                    : 'border-gray-200 text-gray-600 bg-white hover:border-gray-400'
                }`}
              >
                <ArrowUpDown size={13} />
                {sortBy === 'urgency' ? '按重要程度' : '預設排序'}
              </button>
              {sortBy === 'default' && (
                <button
                  onClick={() => {
                    if (expandedThemes.size === themeLines.length) {
                      setExpandedThemes(new Set());
                    } else {
                      setExpandedThemes(new Set(themeLines.map(t => t.id)));
                    }
                  }}
                  className="text-xs text-gray-400 hover:text-gray-600 transition-colors whitespace-nowrap"
                >
                  {expandedThemes.size === themeLines.length ? '全部收合' : '全部展開'}
                </button>
              )}
            </div>
          </div>
 
          {/* Theme filter chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            <button
              onClick={() => setFilterTheme('all')}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors font-medium ${
                filterTheme === 'all'
                  ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
              }`}
            >
              全部
            </button>
            {themeLines.map((t) => {
              const categories = month.themes[t.id] || [];
              const count = categories.reduce((s, c) => s + c.items.length, 0);
              if (count === 0) return null;
              return (
                <button
                  key={t.id}
                  onClick={() => setFilterTheme(t.id)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors font-medium ${
                    filterTheme === t.id
                      ? `${t.bgColor} ${t.color} ${t.borderColor}`
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {t.name} ({count})
                </button>
              );
            })}
          </div>
 
          {/* 按重要程度排序模式：打平顯示 */}
          {sortBy === 'urgency' && flatSortedItems && (
            <div className="space-y-2">
              {flatSortedItems.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">此篩選條件下沒有行銷項目</p>
              ) : (
                flatSortedItems.map(({ item, themeId }, idx) => {
                  const theme = getThemeLine(themeId);
                  return (
                    <div key={idx} className="relative">
                      {/* 主題線標籤 */}
                      {theme && (
                        <div className="absolute -top-1 right-3 z-10">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded ${theme.bgColor} ${theme.color} font-medium`}>{theme.name}</span>
                        </div>
                      )}
                      <MarketingItemCard item={item} />
                    </div>
                  );
                })
              )}
            </div>
          )}
 
          {/* 預設排序模式：按主題線分組 */}
          {sortBy === 'default' && (
            <div className="space-y-3">
              {themeLines.filter(t => filterTheme === 'all' || t.id === filterTheme).map((theme) => {
                const categories = month.themes[theme.id] || [];
                const itemCount = categories.reduce((s, c) => s + c.items.length, 0);
                const isExpanded = expandedThemes.has(theme.id);
 
                if (itemCount === 0 && filterTheme === 'all') return null;
 
                return (
                  <div key={theme.id} className={`border rounded-lg overflow-hidden ${theme.borderColor}`}>
                    <button
                      onClick={() => toggleTheme(theme.id)}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between ${theme.bgColor} hover:opacity-90 transition-opacity`}
                    >
                      <div className="flex items-center gap-2.5">
                        <ThemeIcon iconName={theme.icon} className={theme.color} />
                        <span className={`font-semibold text-sm ${theme.color}`}>{theme.name}</span>
                        <span className="text-xs text-gray-400 bg-white/60 px-2 py-0.5 rounded-full">{itemCount} 項</span>
                      </div>
                      {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                    </button>
 
                    {isExpanded && (
                      <div className="p-4 bg-white">
                        <ThemeCategorySection categories={categories} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
 
        {/* ===== 分隔線 ===== */}
        {softTopics.length > 0 && <hr className="border-gray-100" />}
 
        {/* ===== 區塊 3：內容靈感 ===== */}
        {softTopics.length > 0 && (
          <section>
            <button
              onClick={() => setShowSoftTopics(!showSoftTopics)}
              className="flex items-center gap-3 mb-5 w-full text-left"
            >
              <div className="w-8 h-8 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-sm font-bold shrink-0">
                {++sectionNum}
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Lightbulb size={18} className="text-amber-400" />
                  內容靈感
                  <span className="text-sm font-normal text-gray-400">{softTopics.length} 項</span>
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">教育知識、家長需求、分校推廣、品牌內容</p>
              </div>
              {showSoftTopics ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
            </button>
            {showSoftTopics && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {softTopics.map((topic) => {
                  const cat = softCategories[topic.category as SoftCategoryId];
                  return (
                    <div key={topic.id} className={`border rounded-lg p-5 ${cat.borderColor} bg-white hover:shadow-sm transition-shadow`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${cat.bgColor} ${cat.color}`}>{cat.name}</span>
                        <span className="text-xs text-gray-400">{topic.targetAudience}</span>
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 mb-1.5">{topic.title}</h3>
                      <p className="text-xs text-gray-500 mb-3 leading-relaxed">{topic.description}</p>
                      <div className="space-y-1.5 mb-3">
                        {topic.contentIdeas.map((idea, idx) => (
                          <div key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                            <span className="text-gray-300 mt-0.5 shrink-0">-</span>
                            <span>{idea}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-50">
                        {topic.suggestedFormat.map((f, idx) => (
                          <span key={idx} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{f}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
 
        {/* ===== 分隔線 ===== */}
        <hr className="border-gray-100" />
 
        {/* ===== 區塊 4：分校推廣（每月不同主題） ===== */}
        <section>
          <button
            onClick={() => setShowCampus(!showCampus)}
            className="flex items-center gap-3 mb-5 w-full text-left"
          >
            <div className="w-8 h-8 rounded-full bg-[#38b900] text-white flex items-center justify-center text-sm font-bold shrink-0">
              {++sectionNum}
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <School size={18} className="text-[#38b900]" />
                分校推廣{promoTheme ? ` — ${promoTheme.title}` : ''}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">{promoTheme?.subtitle || '逗點教室的全人教育理念與各校區特色'}</p>
            </div>
            {showCampus ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
          </button>
          {showCampus && (
            <div className="space-y-6">
              {/* 本月推廣主題說明 */}
              {promoTheme && (
                <div className="bg-[#38b900]/[0.04] border border-[#38b900]/15 rounded-lg p-5">
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">{promoTheme.description}</p>
                  
                  {/* 本月特色亮點 */}
                  <div className="bg-white rounded-lg border border-[#38b900]/10 p-4 mb-4">
                    <h4 className="font-bold text-sm text-gray-900 mb-1.5">{promoTheme.featureHighlight.title}</h4>
                    <p className="text-xs text-gray-500 mb-3 leading-relaxed">{promoTheme.featureHighlight.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {promoTheme.featureHighlight.highlights.map((h, idx) => (
                        <span key={idx} className="text-[10px] bg-[#38b900]/[0.06] text-[#38b900] px-2.5 py-1 rounded border border-[#38b900]/15 font-medium">{h}</span>
                      ))}
                    </div>
                  </div>
 
                  {/* 本月素材建議 */}
                  <div className="mb-4">
                    <h4 className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">本月推廣素材建議</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {promoTheme.contentSuggestions.map((s, idx) => (
                        <span key={idx} className="text-xs bg-white text-gray-600 px-3 py-1.5 rounded-lg border border-gray-200">{s}</span>
                      ))}
                    </div>
                  </div>
 
                  {/* 本月重點推廣校區 */}
                  <div>
                    <h4 className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#38b900]" />
                      本月重點推廣校區
                    </h4>
                    <p className="text-[11px] text-gray-400 mb-3">{promoTheme.campusFocus.reason}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {promoTheme.campusFocus.campusNames.map((name, idx) => {
                        const campus = campuses.find(c => c.name === name);
                        return (
                          <div key={idx} className="border border-[#38b900]/15 rounded-lg p-3 bg-white">
                            <h5 className="font-semibold text-xs text-gray-900 mb-1">{name}</h5>
                            {campus && (
                              <>
                                <p className="text-[10px] text-gray-400 mb-2">{campus.description}</p>
                                <div className="flex flex-wrap gap-1">
                                  {campus.levels.map((lv, i) => (
                                    <span key={i} className="text-[9px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                                      {lv === 'elementary' ? '國小' : lv === 'junior' ? '國中' : '高中'}
                                    </span>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
 
              {/* 全人教育五大特色（常態展示） */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 mb-3">全人教育五大特色</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {holistic_features.map((feature, i) => (
                    <div key={i} className="border border-gray-200 rounded-lg p-4 bg-white hover:border-[#38b900]/30 transition-colors">
                      <h4 className="font-bold text-sm text-gray-900 mb-1.5">{feature.title}</h4>
                      <p className="text-xs text-gray-500 mb-3 leading-relaxed">{feature.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {feature.highlights.map((h, idx) => (
                          <span key={idx} className="text-[10px] bg-gray-50 text-gray-600 px-2 py-0.5 rounded border border-gray-100">{h}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* 全部校區總覽 */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#38b900]" />
                  全部校區
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {campuses.map((campus, i) => {
                    const isFocused = promoTheme?.campusFocus.campusNames.includes(campus.name);
                    return (
                      <div key={i} className={`border rounded-lg p-3 transition-colors ${
                        isFocused
                          ? 'border-[#38b900]/30 bg-[#38b900]/[0.02]'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}>
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <h4 className="font-semibold text-xs text-gray-900">{campus.name}</h4>
                          {isFocused && <span className="text-[8px] bg-[#38b900] text-white px-1.5 py-0.5 rounded font-medium">本月重點</span>}
                        </div>
                        <p className="text-[10px] text-gray-400 mb-2">{campus.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {campus.levels.map((lv, idx) => (
                            <span key={idx} className="text-[9px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded">
                              {lv === 'elementary' ? '國小' : lv === 'junior' ? '國中' : '高中'}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
 
        {/* ===== 底部月份導覽 ===== */}
        <div className="flex items-center justify-between pt-8 border-t border-gray-200">
          <Link href={`/month/${prevMonth}`} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors group">
            <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>{prevMonth} 月</span>
          </Link>
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50">
            回到總覽
          </Link>
          <Link href={`/month/${nextMonth}`} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors group">
            <span>{nextMonth} 月</span>
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
