// 逗點教室行銷話題行事曆 — 完整 12 個月資料
// ============================================
 
// 主題線定義
export interface ThemeLine {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  description: string;
  color: string; // tailwind color class
  bgColor: string;
  borderColor: string;
}
 
export interface MarketingItem {
  name: string;
  date: string;
  urgency: 'high' | 'medium' | 'low';
  description: string;
  actions: string[];
  materials: string[];
  contentDirection: string[];
}
 
export interface ThemeCategory {
  category: string;
  items: MarketingItem[];
}
 
export interface Reminder {
  title: string;
  date: string;
  urgency: 'high' | 'medium' | 'low';
  description: string;
  relatedThemes: string[];
}
 
export interface MonthData {
  id: number;
  name: string;
  shortName: string;
  reminders: Reminder[];
  themes: {
    [themeLineId: string]: ThemeCategory[];
  };
}
 
// 六大主題線
export const themeLines: ThemeLine[] = [
  {
    id: 'enrollment',
    name: '招生行銷',
    icon: 'Megaphone',
    description: '各學程招生時程、家說會、體驗課',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  },
  {
    id: 'exams',
    name: '競賽考試',
    icon: 'FileText',
    description: '學測、會考、AMC、IMC、私校入學考等',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    id: 'camps',
    name: '營隊活動',
    icon: 'Tent',
    description: '寒暑假營隊、先修班、戰逗營',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  {
    id: 'festivals',
    name: '節慶行銷',
    icon: 'CalendarHeart',
    description: '傳統節慶、有趣節日',
    color: 'text-rose-700',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
  },
  {
    id: 'brand',
    name: '品牌活動',
    icon: 'Award',
    description: '逗爸逗媽逗陣學、名人堂、週年慶、遊學團',
    color: 'text-violet-700',
    bgColor: 'bg-violet-50',
    borderColor: 'border-violet-200',
  },
  {
    id: 'content',
    name: '內容行銷',
    icon: 'BookOpen',
    description: '教育觀點文章、升學資訊、家長知識',
    color: 'text-cyan-700',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
  },
];
 
// 緊急程度標籤
export const urgencyConfig = {
  high: { label: '急', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200', dotColor: 'bg-red-500' },
  medium: { label: '中', color: 'text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-200', dotColor: 'bg-amber-500' },
  low: { label: '一般', color: 'text-gray-500', bgColor: 'bg-gray-50', borderColor: 'border-gray-200', dotColor: 'bg-gray-400' },
};
 
// 年度重大時程總覽
export const annualOverview = [
  { month: 1, enrollment: '寒營招生收尾', exams: 'AMC8、學測 1/17-19', camps: '寒假營隊執行 (1/24起)', festivals: '國際感謝日 1/11' },
  { month: 2, enrollment: '開學季招生 (2/23開學)', exams: '學測成績 2/25、會考倒數100天', camps: '寒營收尾、逗爸逗媽逗陣學 2/1', festivals: '春節 2/15-22' },
  { month: 3, enrollment: '升國一預熱、暑營曝光啟動', exams: '會考報名 3/5-7、私校入學考 3/14、繁星放榜 3/18', camps: '暑假營隊企劃', festivals: '世界野生動物日 3/3、婦女節' },
  { month: 4, enrollment: '升國一主打、暑營主力推廣', exams: 'IMC複賽 4/12、資優鑑定複試', camps: '暑假營隊公告、浮島發表會', festivals: '兒童節' },
  { month: 5, enrollment: '升國一持續、暑營招生高峰', exams: '會考 5/16-17', camps: '暑假營隊報名、逗爸逗媽逗陣學 5/24', festivals: '母親節 5/10' },
  { month: 6, enrollment: '升國一延燒、暑營收尾', exams: '會考成績 6/5、志願選填 6/18、申請入學放榜 6/11', camps: '遊學團 6/14-27、畢業典禮', festivals: '端午節 6/19、世界環境日 6/5' },
  { month: 7, enrollment: '暑營全面執行', exams: '會考放榜 7/7、分科測驗 7/11-12、IMC決賽', camps: '火星計劃 7/1、戰逗營', festivals: '世界蛇日 7/16' },
  { month: 8, enrollment: '新學期預熱', exams: '大學分發放榜 8/13', camps: '暑營收尾、大出遊', festivals: '父親節、世界人道日 8/19' },
  { month: 9, enrollment: '穩定招生、寒營預告', exams: 'TRML數學競賽', camps: '寒假營隊企劃', festivals: '中秋節 9/25、教師節 9/28' },
  { month: 10, enrollment: '寒營設計啟動、寒營曝光開始', exams: 'AMC10、IMC初賽', camps: '寒假營隊規劃', festivals: '雙十節、世界動物日 10/4' },
  { month: 11, enrollment: '寒營招生主力推廣', exams: '卓越盃、超越盃', camps: '寒假營隊報名高峰', festivals: '世界兒童日 11/20' },
  { month: 12, enrollment: '寒營招生收尾', exams: '學測倒數', camps: '寒營最後招生', festivals: '聖誕節、逗點週年慶 12/20' },
];
 
// 完整 12 個月資料
export const monthsData: MonthData[] = [
  // ===== 一月 =====
  {
    id: 1,
    name: '一月',
    shortName: '1月',
    reminders: [
      { title: '寒假營隊正式執行', date: '1/24 起', urgency: 'high', description: '國小、國中、高中寒假營隊全面啟動，確保所有營隊物資與人力到位', relatedThemes: ['camps'] },
      { title: 'AMC8 數學競賽', date: '1月', urgency: 'high', description: 'AMC8 競賽執行，需提前準備考前衝刺班宣傳與成績追蹤', relatedThemes: ['exams'] },
      { title: '高三學測', date: '1/17-19', urgency: 'high', description: '高三學科能力測驗，需準備祈福活動、考前叮囑與陪考相關內容', relatedThemes: ['exams'] },
      { title: '國際感謝日行銷', date: '1/11', urgency: 'medium', description: '結合品牌溫度，製作感謝日相關社群內容', relatedThemes: ['festivals'] },
    ],
    themes: {
      enrollment: [
        {
          category: '寒假營隊招生衝刺',
          items: [
            { name: '寒假營隊最後招生', date: '1月初', urgency: 'high', description: '寒假營隊名額倒數，衝刺最後報名', actions: ['社群倒數貼文', '私訊提醒已諮詢家長', '限時優惠方案'], materials: ['倒數海報', '名額剩餘圖卡'], contentDirection: ['營隊亮點回顧', '往年學員心得'] },
            { name: '開學季預告', date: '1月中', urgency: 'low', description: '提前預告下學期課程與優惠', actions: ['官網更新課程資訊', '社群預告貼文'], materials: ['新學期課程 DM'], contentDirection: ['新學期課程特色介紹'] },
          ],
        },
      ],
      exams: [
        {
          category: '重要考試',
          items: [
            { name: 'AMC8 數學競賽', date: '1月', urgency: 'high', description: 'AMC8 數學競賽正式舉行', actions: ['考前衝刺班宣傳', '考試當日支援', '成績追蹤'], materials: ['考試資訊圖卡', 'AMC 介紹文'], contentDirection: ['AMC 競賽準備攻略', '歷屆成績分享'] },
            { name: '高三學測', date: '1/17-19', urgency: 'high', description: '高三學科能力測驗正式考試', actions: ['祈福活動', '考前叮嚀貼文', '陪考安排'], materials: ['祈福活動素材', '學測加油圖卡'], contentDirection: ['學測考前準備建議', '考場注意事項'] },
          ],
        },
      ],
      camps: [
        {
          category: '寒假營隊執行',
          items: [
            { name: '國小寒假營隊', date: '1/24-2/13', urgency: 'high', description: '國小寒假營隊正式執行', actions: ['每日活動紀錄', '家長群組即時更新', '社群花絮發布'], materials: ['活動紀錄照片', '每日花絮圖卡'], contentDirection: ['營隊活動側記', '學員成長故事'] },
            { name: '國中寒假營隊', date: '1/24-2/13', urgency: 'high', description: '國中寒假營隊正式執行', actions: ['每日活動紀錄', '學習成果追蹤'], materials: ['活動紀錄照片'], contentDirection: ['營隊學習成果分享'] },
            { name: '高中寒假營隊', date: '1/24-2/13', urgency: 'high', description: '高中寒假營隊正式執行', actions: ['課程進度追蹤', '成果展示準備'], materials: ['課程紀錄素材'], contentDirection: ['高中營隊特色介紹'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '國際感謝日', date: '1/11', urgency: 'medium', description: '結合品牌溫度，感謝家長與學員的支持', actions: ['社群感謝貼文', '感謝卡發送'], materials: ['感謝日圖卡', '品牌溫度文案'], contentDirection: ['感謝家長信任的故事', '師生互動溫馨時刻'] },
            { name: '春節前置準備', date: '1月下旬', urgency: 'medium', description: '春節賀卡、紅包設計與發送', actions: ['設計春節賀卡', '安排寒假休業公告'], materials: ['春節賀卡', '休業公告圖'], contentDirection: ['新年祝福文案', '寒假學習建議'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '年度回顧與展望', date: '1月初', urgency: 'low', description: '發布上一年度成果回顧與新年度展望', actions: ['製作年度回顧影片/圖文', '社群發布'], materials: ['年度數據整理', '回顧影片'], contentDirection: ['年度成果數據', '新年度目標分享'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '寒假學習規劃指南', date: '1月初', urgency: 'medium', description: '提供家長寒假期間的學習規劃建議', actions: ['撰寫官網文章', '社群圖文分享'], materials: ['學習規劃懶人包'], contentDirection: ['寒假時間管理', '親子共學建議'] },
            { name: '升學資訊整理', date: '1月', urgency: 'low', description: '整理新年度各項升學考試時程', actions: ['官網資訊更新', '懶人包製作'], materials: ['升學時程表'], contentDirection: ['115年度升學重要日期', '各考試準備時程建議'] },
          ],
        },
      ],
    },
  },
  // ===== 二月 =====
  {
    id: 2,
    name: '二月',
    shortName: '2月',
    reminders: [
      { title: '開學季招生啟動', date: '2/23 開學', urgency: 'high', description: '新學期開學，全力衝刺開學季招生', relatedThemes: ['enrollment'] },
      { title: '學測成績公告', date: '2/25', urgency: 'high', description: '高三學測成績公告，需即時製作成績相關內容', relatedThemes: ['exams'] },
      { title: '會考倒數 100 天', date: '2/5', urgency: 'high', description: '國三會考倒數 100 天，啟動倒數行銷', relatedThemes: ['exams'] },
      { title: '逗爸逗媽逗陣學', date: '2/1', urgency: 'medium', description: '品牌親子活動，需提前準備活動企劃與宣傳', relatedThemes: ['brand'] },
    ],
    themes: {
      enrollment: [
        {
          category: '開學季招生',
          items: [
            { name: '新學期課程招生', date: '2月下旬', urgency: 'high', description: '開學季全學程招生啟動', actions: ['開學季優惠方案發布', '家說會安排', '體驗課開放報名'], materials: ['開學季 DM', '課程介紹簡報'], contentDirection: ['新學期課程亮點', '學習規劃建議'] },
            { name: '寒假營隊轉正式生', date: '2月', urgency: 'medium', description: '寒假營隊學員轉為正式班學員', actions: ['個別聯繫營隊家長', '提供續讀優惠'], materials: ['續讀優惠方案'], contentDirection: ['營隊學員成長見證'] },
          ],
        },
      ],
      exams: [
        {
          category: '重要考試',
          items: [
            { name: '高三學測成績公告', date: '2/25', urgency: 'high', description: '學測成績公告，需即時追蹤與發布', actions: ['成績追蹤', '榜單製作', '社群祝賀貼文'], materials: ['成績榜單', '祝賀圖卡'], contentDirection: ['學測成績分析', '下一步升學建議'] },
            { name: '會考倒數 100 天', date: '2/5', urgency: 'high', description: '國三會考倒數 100 天啟動', actions: ['倒數活動啟動', '衝刺班宣傳', '社群倒數貼文'], materials: ['倒數 100 天海報', '衝刺班 DM'], contentDirection: ['會考準備策略', '倒數讀書計畫'] },
          ],
        },
      ],
      camps: [
        {
          category: '寒假營隊收尾',
          items: [
            { name: '寒假營隊結業', date: '2/13 前', urgency: 'high', description: '寒假營隊進入尾聲，準備結業活動', actions: ['結業典禮安排', '成果發表', '滿意度調查'], materials: ['結業證書', '成果展示素材'], contentDirection: ['營隊成果回顧', '學員心得分享'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '春節', date: '2/15-2/22', urgency: 'high', description: '農曆新年期間的品牌行銷', actions: ['春節賀卡發送', '開工貼文', '紅包活動'], materials: ['春節賀卡', '開工圖卡', '紅包封面'], contentDirection: ['新年祝福', '開學收心建議'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '逗爸逗媽逗陣學', date: '2/1', urgency: 'medium', description: '品牌親子教育講座活動', actions: ['活動企劃與宣傳', '講師邀約', '場地準備'], materials: ['活動海報', '報名表單', '講座簡報'], contentDirection: ['親子教育主題', '活動預告與回顧'] },
            { name: '春酒', date: '2/28', urgency: 'low', description: '內部春酒活動', actions: ['活動籌備', '內部宣傳'], materials: ['活動通知'], contentDirection: ['團隊文化分享'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '開學收心文章', date: '2月中', urgency: 'medium', description: '幫助學生從寒假模式切換回學習模式', actions: ['撰寫收心攻略', '社群分享'], materials: ['收心懶人包'], contentDirection: ['收心技巧', '新學期目標設定'] },
            { name: '會考準備系列', date: '2月起', urgency: 'medium', description: '啟動會考倒數系列內容', actions: ['規劃系列文章', '每週發布'], materials: ['會考資訊圖表'], contentDirection: ['各科準備策略', '讀書計畫範本'] },
          ],
        },
      ],
    },
  },
  // ===== 三月 =====
  {
    id: 3,
    name: '三月',
    shortName: '3月',
    reminders: [
      { title: '私校入學考', date: '3/14', urgency: 'high', description: '桃園地區私校入學考試，3/15 查榜', relatedThemes: ['exams'] },
      { title: '繁星放榜', date: '3/18', urgency: 'high', description: '高三學測繁星推薦放榜', relatedThemes: ['exams'] },
      { title: '升國一招生預熱', date: '3月起', urgency: 'high', description: '小六升國一招生開始預熱', relatedThemes: ['enrollment'] },
      { title: '暑營企劃與曝光啟動', date: '3月', urgency: 'medium', description: '開始規劃暑假營隊內容並啟動曝光（Google Trends 顯示家長 3 月開始搜尋暑令營）', relatedThemes: ['camps'] },
      { title: '會考報名', date: '3/5-7', urgency: 'high', description: '國中教育會考報名期間', relatedThemes: ['exams'] },
    ],
    themes: {
      enrollment: [
        {
          category: '升國一預熱',
          items: [
            { name: '升國一招生預熱', date: '3月起', urgency: 'high', description: '小六升國一招生開始預熱階段', actions: ['國一先修班宣傳', '家說會安排', '體驗課開放'], materials: ['升國一 DM', '國一先修班簡介'], contentDirection: ['國中學習銜接建議', '國一課程特色'] },
            { name: '復旦入學考造勢', date: '3/14', urgency: 'high', description: '配合私校入學考進行招生造勢', actions: ['考前衝刺班宣傳', '模擬考安排', '成績追蹤'], materials: ['私中模考班 DM', '造勢活動素材'], contentDirection: ['私校入學考準備攻略', '歷屆錄取分析'] },
          ],
        },
      ],
      exams: [
        {
          category: '重要考試',
          items: [
            { name: '私校入學考', date: '3/14', urgency: 'high', description: '桃園地區私校入學考試（復旦、振聲、新興等）', actions: ['考前最後衝刺', '考試當日支援', '3/15 查榜追蹤'], materials: ['考試資訊圖卡', '榜單素材'], contentDirection: ['私校入學考攻略', '各校錄取標準分析'] },
            { name: '繁星放榜', date: '3/18', urgency: 'high', description: '高三學測繁星推薦放榜', actions: ['榜單追蹤', '祝賀貼文', '成果展示'], materials: ['榜單海報', '祝賀圖卡'], contentDirection: ['繁星錄取分享', '申請入學準備建議'] },
            { name: '資優鑑定初試', date: '3月', urgency: 'medium', description: '公立國中資優鑑定初試', actions: ['考試資訊發布', '準備班宣傳'], materials: ['資優鑑定資訊圖'], contentDirection: ['資優鑑定準備方向'] },
          ],
        },
      ],
      camps: [
        {
          category: '暑假營隊企劃',
          items: [
            { name: '暑假營隊企劃啟動', date: '3月', urgency: 'medium', description: '開始規劃暑假營隊主題、內容與行銷方案', actions: ['營隊主題規劃', '師資安排', '行銷方案擬定'], materials: ['企劃書'], contentDirection: ['營隊主題預告'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '婦女節', date: '3/8', urgency: 'low', description: '國際婦女節行銷', actions: ['社群祝福貼文', '媽媽主題內容'], materials: ['婦女節圖卡'], contentDirection: ['致敬媽媽的教育付出'] },
            { name: '世界野生動物日', date: '3/3', urgency: 'low', description: '結合逗點生命教育特色', actions: ['社群貼文'], materials: ['動物日圖卡'], contentDirection: ['生命教育理念分享'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '高中參訪', date: '3/1', urgency: 'medium', description: '安排學生參訪高中校園', actions: ['活動規劃', '學校聯繫', '活動紀錄'], materials: ['參訪活動素材'], contentDirection: ['高中校園介紹', '升學選校建議'] },
            { name: '千人實境聯合大模考', date: '3月', urgency: 'medium', description: '年度大型模擬考試活動', actions: ['活動宣傳', '場地安排', '成績分析'], materials: ['模考活動海報', '成績報告'], contentDirection: ['模考成績分析', '弱點補強建議'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '私校入學考攻略', date: '3月初', urgency: 'high', description: '發布私校入學考準備攻略文章', actions: ['撰寫攻略文', '社群推廣'], materials: ['攻略懶人包'], contentDirection: ['各私校考試重點', '準備時程建議'] },
            { name: '國一銜接學習指南', date: '3月', urgency: 'medium', description: '為即將升國一的家長提供學習銜接建議', actions: ['撰寫指南文章', '家長講座'], materials: ['銜接學習指南'], contentDirection: ['國中與國小差異', '提前準備建議'] },
          ],
        },
      ],
    },
  },
  // ===== 四月 =====
  {
    id: 4,
    name: '四月',
    shortName: '4月',
    reminders: [
      { title: '升國一主打期', date: '4月', urgency: 'high', description: '升國一招生進入主打階段', relatedThemes: ['enrollment'] },
      { title: 'IMC 複賽', date: '4/12', urgency: 'high', description: 'IMC 國際數學競賽複賽', relatedThemes: ['exams'] },
      { title: '資優鑑定複試', date: '4月', urgency: 'high', description: '公立國中資優鑑定複試', relatedThemes: ['exams'] },
      { title: '暑營公告與主力推廣', date: '4月', urgency: 'high', description: '暑假營隊正式對外公告並進入主力推廣期（Google Trends 顯示 4-5 月為暑令營搜尋高峰）', relatedThemes: ['camps'] },
    ],
    themes: {
      enrollment: [
        {
          category: '升國一主打',
          items: [
            { name: '升國一主打招生', date: '4月', urgency: 'high', description: '升國一招生進入主力推廣階段', actions: ['密集社群投放', '家說會加場', '體驗課持續開放'], materials: ['升國一主視覺', '家說會簡報', '體驗課 DM'], contentDirection: ['國一先修課程優勢', '學長姐成功案例'] },
            { name: '小一新生報到', date: '4月', urgency: 'medium', description: '國小一年級新生報到', actions: ['新生歡迎活動', '課程說明'], materials: ['新生歡迎包'], contentDirection: ['小一學習適應建議'] },
          ],
        },
      ],
      exams: [
        {
          category: '重要考試',
          items: [
            { name: 'IMC 複賽', date: '4/12', urgency: 'high', description: 'IMC 國際數學競賽複賽', actions: ['考前準備', '成績追蹤', '成果發布'], materials: ['IMC 資訊圖卡', '成績榜單'], contentDirection: ['IMC 競賽介紹', '準備策略分享'] },
            { name: '資優鑑定複試', date: '4月', urgency: 'high', description: '公立國中資優鑑定複試', actions: ['複試準備指導', '成績追蹤'], materials: ['資優鑑定資訊'], contentDirection: ['資優鑑定複試準備'] },
          ],
        },
      ],
      camps: [
        {
          category: '暑假營隊公告',
          items: [
            { name: '暑假營隊正式公告', date: '4月', urgency: 'medium', description: '暑假營隊主題、時間、費用正式對外公告', actions: ['官網上架營隊資訊', '社群公告', '早鳥優惠啟動'], materials: ['營隊海報', '課程表', '報名表單'], contentDirection: ['營隊主題介紹', '往年營隊精彩回顧'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '兒童節', date: '4/4', urgency: 'medium', description: '兒童節行銷活動', actions: ['社群祝福貼文', '兒童節特別活動'], materials: ['兒童節圖卡'], contentDirection: ['快樂學習理念', '兒童成長故事'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '浮島發表會', date: '4月', urgency: 'medium', description: '逗點特色活動發表會', actions: ['活動企劃', '宣傳推廣', '活動執行'], materials: ['發表會主視覺', '活動流程'], contentDirection: ['活動理念介紹', '活動花絮'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '會考衝刺系列', date: '4月', urgency: 'high', description: '會考倒數衝刺系列內容', actions: ['每週發布衝刺文章', '社群互動'], materials: ['會考衝刺圖表'], contentDirection: ['各科最後衝刺重點', '考試心態調適'] },
            { name: '升學選校指南', date: '4月', urgency: 'medium', description: '提供升學選校相關資訊', actions: ['撰寫選校指南', '資訊整理'], materials: ['選校比較表'], contentDirection: ['公私立國中比較', '選校考量因素'] },
          ],
        },
      ],
    },
  },
  // ===== 五月 =====
  {
    id: 5,
    name: '五月',
    shortName: '5月',
    reminders: [
      { title: '國三會考', date: '5/16-17', urgency: 'high', description: '國三會考正式考試，5/3 祈福活動', relatedThemes: ['exams'] },
      { title: '暑營報名高峰', date: '5月', urgency: 'high', description: '暑假營隊進入報名高峰期（Google Trends 顯示 4-5 月為搜尋高峰）', relatedThemes: ['camps'] },
      { title: '母親節行銷', date: '5/10', urgency: 'medium', description: '母親節品牌行銷活動', relatedThemes: ['festivals'] },
      { title: '逗爸逗媽逗陣學', date: '5/24', urgency: 'medium', description: '品牌親子活動第二場', relatedThemes: ['brand'] },
    ],
    themes: {
      enrollment: [
        {
          category: '升國一持續 + 暑營招生',
          items: [
            { name: '升國一持續招生', date: '5月', urgency: 'high', description: '升國一招生持續推進', actions: ['持續社群曝光', '家說會', '轉介紹方案'], materials: ['升國一素材更新'], contentDirection: ['國一先修成功案例', '家長見證'] },
            { name: '暑假營隊招生', date: '5月', urgency: 'high', description: '暑假營隊進入報名高峰', actions: ['報名優惠倒數', '社群密集推廣'], materials: ['營隊報名倒數海報'], contentDirection: ['營隊課程詳細介紹', '報名 QA'] },
          ],
        },
      ],
      exams: [
        {
          category: '國三會考',
          items: [
            { name: '會考祈福活動', date: '5/3', urgency: 'high', description: '國三會考祈福活動', actions: ['祈福活動執行', '社群直播/紀錄', '加油打氣貼文'], materials: ['祈福活動素材', '加油圖卡'], contentDirection: ['祈福活動紀錄', '考前鼓勵'] },
            { name: '國三會考', date: '5/16-17', urgency: 'high', description: '國三會考正式考試', actions: ['考前最後叮嚀', '考試當日支援', '考後分析準備'], materials: ['考前叮嚀圖卡', '考後分析模板'], contentDirection: ['會考各科重點提醒', '考後志願選填預告'] },
          ],
        },
      ],
      camps: [
        {
          category: '暑假營隊報名',
          items: [
            { name: '暑假營隊報名衝刺', date: '5月', urgency: 'high', description: '暑假營隊報名進入衝刺期', actions: ['限時優惠', '名額倒數', '家長說明會'], materials: ['報名衝刺海報', '營隊時程表'], contentDirection: ['營隊師資介紹', '往年成果展示'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '母親節', date: '5/10', urgency: 'medium', description: '母親節品牌行銷', actions: ['社群祝福貼文', '母親節特別企劃'], materials: ['母親節圖卡', '感恩影片'], contentDirection: ['感謝媽媽的教育付出', '親子互動故事'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '逗爸逗媽逗陣學', date: '5/24', urgency: 'medium', description: '品牌親子教育講座第二場', actions: ['活動宣傳', '報名管理', '活動執行'], materials: ['活動海報', '講座簡報'], contentDirection: ['親子教育主題', '活動回顧'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '會考考後分析預備', date: '5月下旬', urgency: 'high', description: '準備會考考後分析內容', actions: ['各科解析準備', '志願選填指南撰寫'], materials: ['考後分析模板'], contentDirection: ['會考各科解析', '志願選填策略'] },
            { name: '暑假規劃建議', date: '5月', urgency: 'medium', description: '提供家長暑假規劃建議', actions: ['撰寫暑假規劃文', '社群分享'], materials: ['暑假規劃懶人包'], contentDirection: ['暑假學習與休閒平衡', '營隊選擇建議'] },
          ],
        },
      ],
    },
  },
  // ===== 六月 =====
  {
    id: 6,
    name: '六月',
    shortName: '6月',
    reminders: [
      { title: '會考成績公布', date: '6/5', urgency: 'high', description: '國三會考成績公布，需即時製作成績相關內容', relatedThemes: ['exams'] },
      { title: '大學申請入學放榜', date: '6/11', urgency: 'high', description: '大學申請入學放榜', relatedThemes: ['exams'] },
      { title: '志願選填', date: '6/18', urgency: 'high', description: '國三志願選填開始', relatedThemes: ['exams'] },
      { title: '遊學團出發', date: '6/14-27', urgency: 'medium', description: '逗點遊學團出發', relatedThemes: ['brand'] },
    ],
    themes: {
      enrollment: [
        {
          category: '升國一延燒 + 暑營衝刺',
          items: [
            { name: '升國一延燒招生', date: '6月', urgency: 'high', description: '升國一招生延燒期，搭配畢業季氛圍', actions: ['畢業季主題行銷', '最後報名倒數'], materials: ['畢業季主題素材'], contentDirection: ['畢業後的下一步', '國一新生準備'] },
            { name: '暑假營隊最後衝刺', date: '6月', urgency: 'high', description: '暑假營隊報名最後衝刺', actions: ['名額倒數公告', '限時加碼優惠'], materials: ['衝刺海報'], contentDirection: ['營隊最後名額提醒'] },
          ],
        },
      ],
      exams: [
        {
          category: '重要考試成績',
          items: [
            { name: '會考成績公布', date: '6/5', urgency: 'high', description: '國三會考成績公布', actions: ['成績追蹤', '榜單製作', '志願選填輔導啟動'], materials: ['成績榜單', '祝賀圖卡'], contentDirection: ['會考成績分析', '志願選填攻略'] },
            { name: '大學申請入學放榜', date: '6/11', urgency: 'high', description: '大學申請入學放榜', actions: ['榜單追蹤', '祝賀貼文'], materials: ['大學榜單', '祝賀素材'], contentDirection: ['錄取分享', '大學生活預告'] },
            { name: '志願選填', date: '6/18', urgency: 'high', description: '國三志願選填', actions: ['志願選填說明會', '一對一輔導', '選填指南發布'], materials: ['志願選填指南', '學校比較表'], contentDirection: ['志願選填策略', '各校特色介紹'] },
            { name: '高中資優班公告', date: '6月', urgency: 'medium', description: '武陵、壢中等高中資優班公告', actions: ['資訊發布', '成果分享'], materials: ['資優班資訊圖'], contentDirection: ['資優班介紹'] },
          ],
        },
      ],
      camps: [
        {
          category: '營隊與畢業活動',
          items: [
            { name: '畢業典禮', date: '6月', urgency: 'medium', description: '國小、國三畢業典禮', actions: ['畢業典禮參與', '畢業祝福貼文', '畢業生轉銜'], materials: ['畢業祝福圖卡'], contentDirection: ['畢業祝福', '升學展望'] },
            { name: '國一先修正式開課', date: '6/29', urgency: 'high', description: '國一先修班正式開課', actions: ['開課通知', '課程紀錄'], materials: ['開課通知'], contentDirection: ['先修課程介紹'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '端午節', date: '6/19', urgency: 'medium', description: '端午節行銷', actions: ['社群祝福貼文', '端午主題活動'], materials: ['端午節圖卡'], contentDirection: ['端午節祝福', '傳統文化教育'] },
            { name: '世界環境日', date: '6/5', urgency: 'low', description: '結合逗點環境教育理念', actions: ['社群貼文'], materials: ['環境日圖卡'], contentDirection: ['環境教育理念分享'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '遊學團', date: '6/14-27', urgency: 'medium', description: '逗點遊學團出發', actions: ['行前準備', '每日花絮更新', '成果分享'], materials: ['遊學團紀錄素材', '每日花絮圖文'], contentDirection: ['遊學團日記', '國際視野拓展'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '志願選填完整攻略', date: '6月初', urgency: 'high', description: '發布志願選填完整攻略', actions: ['撰寫攻略文', '製作選填工具'], materials: ['志願選填懶人包', '學校比較表'], contentDirection: ['選填策略', '各區學校分析'] },
            { name: '暑假學習規劃', date: '6月', urgency: 'medium', description: '暑假學習規劃建議', actions: ['撰寫規劃指南'], materials: ['暑假規劃表'], contentDirection: ['暑假時間分配', '自主學習建議'] },
          ],
        },
      ],
    },
  },
  // ===== 七月 =====
  {
    id: 7,
    name: '七月',
    shortName: '7月',
    reminders: [
      { title: '會考放榜', date: '7/7', urgency: 'high', description: '國三會考放榜，需即時製作榜單與祝賀內容', relatedThemes: ['exams'] },
      { title: '分科測驗', date: '7/11-12', urgency: 'high', description: '高三分科測驗', relatedThemes: ['exams'] },
      { title: '火星計劃啟動', date: '7/1', urgency: 'high', description: '暑期火星計劃正式啟動', relatedThemes: ['camps'] },
      { title: 'IMC 決賽', date: '7月', urgency: 'medium', description: 'IMC 國際數學競賽決賽', relatedThemes: ['exams'] },
    ],
    themes: {
      enrollment: [
        {
          category: '暑營全面招生',
          items: [
            { name: '暑期課程全面招生', date: '7月', urgency: 'high', description: '暑期各學程課程全面招生', actions: ['全面推廣', '體驗課加開', '轉介紹獎勵'], materials: ['暑期課程總覽'], contentDirection: ['暑期課程特色', '學員見證'] },
          ],
        },
      ],
      exams: [
        {
          category: '重要考試',
          items: [
            { name: '會考放榜', date: '7/7', urgency: 'high', description: '國三會考正式放榜', actions: ['榜單製作', '祝賀活動', '成果展示'], materials: ['會考榜單', '祝賀海報'], contentDirection: ['會考成績分析', '錄取分享'] },
            { name: '分科測驗', date: '7/11-12', urgency: 'high', description: '高三分科測驗', actions: ['考前支援', '考後追蹤'], materials: ['分科測驗資訊'], contentDirection: ['分科測驗準備', '考後分析'] },
            { name: 'IMC 決賽', date: '7月', urgency: 'medium', description: 'IMC 國際數學競賽決賽', actions: ['賽前準備', '成績追蹤', '成果發布'], materials: ['IMC 決賽資訊'], contentDirection: ['IMC 決賽紀錄', '得獎分享'] },
          ],
        },
      ],
      camps: [
        {
          category: '暑期營隊執行',
          items: [
            { name: '火星計劃', date: '7/1 起', urgency: 'high', description: '暑期火星計劃正式啟動', actions: ['活動執行', '每日紀錄', '社群花絮'], materials: ['火星計劃素材', '每日花絮'], contentDirection: ['火星計劃紀錄', '學員成長故事'] },
            { name: '戰逗營', date: '7月', urgency: 'high', description: '態度翻轉戰逗營執行', actions: ['營隊執行', '成果紀錄'], materials: ['戰逗營素材'], contentDirection: ['戰逗營精彩回顧'] },
            { name: '國三誓師', date: '7月', urgency: 'medium', description: '新國三誓師大會', actions: ['誓師活動規劃', '活動執行'], materials: ['誓師活動素材'], contentDirection: ['誓師活動紀錄', '國三衝刺宣言'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '世界蛇日', date: '7/16', urgency: 'low', description: '結合逗點生命教育特色', actions: ['社群趣味貼文'], materials: ['蛇日圖卡'], contentDirection: ['生命教育趣味分享'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '產品發表會', date: '7月', urgency: 'medium', description: '新學期產品發表會（小一、國一）', actions: ['發表會企劃', '宣傳推廣', '活動執行'], materials: ['發表會主視覺', '產品簡報'], contentDirection: ['新課程特色介紹', '發表會紀錄'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '會考放榜分析', date: '7月初', urgency: 'high', description: '會考放榜後的成績分析與錄取資訊', actions: ['撰寫分析文', '製作錄取數據圖表'], materials: ['放榜分析報告'], contentDirection: ['各校錄取分數', '明年準備建議'] },
            { name: '暑假學習日記', date: '7月起', urgency: 'low', description: '分享暑期學習日常', actions: ['每週發布學習花絮'], materials: ['學習日記素材'], contentDirection: ['暑期學習紀錄', '學員日常分享'] },
          ],
        },
      ],
    },
  },
  // ===== 八月 =====
  {
    id: 8,
    name: '八月',
    shortName: '8月',
    reminders: [
      { title: '大學分發放榜', date: '8/13', urgency: 'high', description: '大學分發入學結果公佈', relatedThemes: ['exams'] },
      { title: '新學期預熱', date: '8月下旬', urgency: 'high', description: '新學期招生預熱啟動', relatedThemes: ['enrollment'] },
      { title: '暑期大出遊', date: '8/14', urgency: 'medium', description: '逗點暑期大出遊活動', relatedThemes: ['camps'] },
      { title: '父親節', date: '8/8', urgency: 'medium', description: '父親節品牌行銷', relatedThemes: ['festivals'] },
    ],
    themes: {
      enrollment: [
        {
          category: '新學期預熱',
          items: [
            { name: '新學期招生預熱', date: '8月下旬', urgency: 'high', description: '新學期即將開學，啟動招生預熱', actions: ['新學期課程預告', '早鳥優惠', '家說會安排'], materials: ['新學期 DM', '課程表'], contentDirection: ['新學期課程亮點', '開學準備建議'] },
          ],
        },
      ],
      exams: [
        {
          category: '大學放榜',
          items: [
            { name: '大學分發入學放榜', date: '8/13', urgency: 'high', description: '大學分發入學結果公佈', actions: ['榜單追蹤', '祝賀貼文', '成果展示'], materials: ['大學榜單', '祝賀素材'], contentDirection: ['錄取分享', '大學科系介紹'] },
          ],
        },
      ],
      camps: [
        {
          category: '暑營收尾',
          items: [
            { name: '暑期大出遊', date: '8/14', urgency: 'medium', description: '逗點暑期大出遊活動', actions: ['活動執行', '花絮紀錄', '社群分享'], materials: ['大出遊素材', '花絮照片'], contentDirection: ['大出遊紀錄', '師生互動故事'] },
            { name: '暑假營隊收尾', date: '8月', urgency: 'medium', description: '暑假營隊進入收尾階段', actions: ['結業活動', '成果展示', '滿意度調查'], materials: ['結業素材', '成果報告'], contentDirection: ['營隊成果回顧', '學員成長見證'] },
            { name: '升國一暑期大出遊', date: '8/14', urgency: 'medium', description: '升國一學員暑期大出遊', actions: ['活動執行', '紀錄分享'], materials: ['活動紀錄素材'], contentDirection: ['活動花絮'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '父親節', date: '8/8', urgency: 'medium', description: '父親節品牌行銷', actions: ['社群祝福貼文', '父親節特別企劃'], materials: ['父親節圖卡'], contentDirection: ['感謝爸爸的教育參與', '親子互動故事'] },
            { name: '世界人道日', date: '8/19', urgency: 'low', description: '結合品牌社會責任理念', actions: ['社群貼文'], materials: ['人道日圖卡'], contentDirection: ['社會責任理念分享'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '逗點員工旅遊', date: '8/16-20', urgency: 'low', description: '內部員工旅遊', actions: ['活動紀錄', '團隊文化分享'], materials: ['旅遊花絮'], contentDirection: ['團隊文化', '幕後花絮'] },
            { name: '家長滿意度調查', date: '8月', urgency: 'medium', description: '學期末家長滿意度調查', actions: ['問卷發放', '數據分析', '改善方案'], materials: ['問卷表單', '分析報告'], contentDirection: ['服務品質提升', '家長回饋分享'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '開學準備指南', date: '8月下旬', urgency: 'medium', description: '新學期開學準備建議', actions: ['撰寫開學準備文', '社群分享'], materials: ['開學準備懶人包'], contentDirection: ['開學用品清單', '收心技巧'] },
            { name: '暑假成果回顧', date: '8月底', urgency: 'low', description: '暑假各項活動成果總回顧', actions: ['製作回顧影片/圖文'], materials: ['暑假回顧素材'], contentDirection: ['暑假精彩時刻', '學員成長數據'] },
          ],
        },
      ],
    },
  },
  // ===== 九月 =====
  {
    id: 9,
    name: '九月',
    shortName: '9月',
    reminders: [
      { title: '新學期穩定招生', date: '9月', urgency: 'high', description: '新學期開學，穩定招生節奏', relatedThemes: ['enrollment'] },
      { title: 'TRML 數學競賽', date: '9月', urgency: 'medium', description: 'TRML 數學競賽', relatedThemes: ['exams'] },
      { title: '寒營企劃啟動', date: '9月', urgency: 'medium', description: '開始規劃寒假營隊主題與內容，為 10 月曝光做準備', relatedThemes: ['camps'] },
      { title: '中秋節', date: '9/25', urgency: 'medium', description: '中秋節品牌行銷', relatedThemes: ['festivals'] },
      { title: '教師節', date: '9/28', urgency: 'medium', description: '教師節品牌行銷', relatedThemes: ['festivals'] },
    ],
    themes: {
      enrollment: [
        {
          category: '穩定招生',
          items: [
            { name: '新學期穩定招生', date: '9月', urgency: 'high', description: '新學期開學後的穩定招生期', actions: ['課程體驗持續開放', '口碑行銷', '社群經營'], materials: ['課程介紹素材'], contentDirection: ['學期課程進度分享', '學員學習成果'] },
          ],
        },
      ],
      exams: [
        {
          category: '數學競賽',
          items: [
            { name: 'TRML 數學競賽', date: '9月', urgency: 'medium', description: 'TRML 數學競賽', actions: ['賽前準備', '報名管理', '成績追蹤'], materials: ['TRML 資訊圖卡'], contentDirection: ['TRML 競賽介紹', '準備建議'] },
          ],
        },
      ],
      camps: [
        {
          category: '寒假營隊企劃',
          items: [
            { name: '寒假營隊企劃啟動', date: '9月', urgency: 'medium', description: '開始規劃寒假營隊主題與內容', actions: ['營隊主題規劃', '師資安排', '預算編列'], materials: ['企劃書'], contentDirection: ['營隊主題預告'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '中秋節', date: '9/25', urgency: 'medium', description: '中秋節品牌行銷', actions: ['社群祝福貼文', '中秋賀卡發送', '確認行政是否要中秋賀卡'], materials: ['中秋節圖卡', '實體賀卡'], contentDirection: ['中秋祝福', '團圓主題'] },
            { name: '教師節', date: '9/28', urgency: 'medium', description: '教師節品牌行銷', actions: ['社群感恩貼文', '教師節特別企劃'], materials: ['教師節圖卡'], contentDirection: ['感謝老師', '師生故事分享'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '遊學團預約家說會', date: '9月起', urgency: 'low', description: '下一期遊學團開始預約家說會', actions: ['家說會安排', '遊學團資訊發布'], materials: ['遊學團簡介'], contentDirection: ['遊學團介紹', '往期成果分享'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '新學期學習方法', date: '9月', urgency: 'medium', description: '分享新學期學習方法與技巧', actions: ['撰寫學習方法文', '社群分享'], materials: ['學習方法懶人包'], contentDirection: ['各科學習技巧', '時間管理建議'] },
            { name: '家長滿意度調查結果', date: '9月', urgency: 'low', description: '分享家長滿意度調查結果與改善措施', actions: ['數據整理', '報告發布'], materials: ['滿意度報告'], contentDirection: ['服務品質提升', '家長回饋'] },
          ],
        },
      ],
    },
  },
  // ===== 十月 =====
  {
    id: 10,
    name: '十月',
    shortName: '10月',
    reminders: [
      { title: 'AMC10 數學競賽', date: '10月', urgency: 'high', description: 'AMC10 數學競賽', relatedThemes: ['exams'] },
      { title: 'IMC 初賽', date: '10月', urgency: 'high', description: 'IMC 國際數學競賽初賽', relatedThemes: ['exams'] },
      { title: '寒營曝光開始', date: '10月', urgency: 'high', description: '寒假營隊開始曝光推廣（Google Trends 顯示家長 10-11 月開始搜尋冬令營）', relatedThemes: ['camps'] },
      { title: '雙十節', date: '10/10', urgency: 'low', description: '雙十節行銷', relatedThemes: ['festivals'] },
    ],
    themes: {
      enrollment: [
        {
          category: '寒營設計啟動',
          items: [
            { name: '寒假營隊招生準備', date: '10月', urgency: 'medium', description: '開始準備寒假營隊招生素材', actions: ['營隊主視覺設計', '招生方案擬定', '素材製作'], materials: ['寒營主視覺', '招生 DM'], contentDirection: ['寒假營隊預告'] },
          ],
        },
      ],
      exams: [
        {
          category: '數學競賽',
          items: [
            { name: 'AMC10 數學競賽', date: '10月', urgency: 'high', description: 'AMC10 數學競賽', actions: ['考前準備班', '報名管理', '成績追蹤'], materials: ['AMC10 資訊圖卡'], contentDirection: ['AMC10 準備攻略', '歷屆成績分享'] },
            { name: 'IMC 初賽', date: '10月', urgency: 'high', description: 'IMC 國際數學競賽初賽', actions: ['賽前準備', '報名管理', '成績追蹤'], materials: ['IMC 初賽資訊'], contentDirection: ['IMC 競賽介紹', '準備建議'] },
          ],
        },
      ],
      camps: [
        {
          category: '寒假營隊規劃',
          items: [
            { name: '寒假營隊規劃', date: '10月', urgency: 'medium', description: '寒假營隊內容規劃與設計', actions: ['課程設計', '師資確認', '場地安排'], materials: ['營隊企劃書'], contentDirection: ['營隊課程設計理念'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '雙十節', date: '10/10', urgency: 'low', description: '雙十節行銷', actions: ['社群貼文'], materials: ['雙十節圖卡'], contentDirection: ['國慶主題'] },
            { name: '世界動物日', date: '10/4', urgency: 'low', description: '結合逗點生命教育特色', actions: ['社群貼文'], materials: ['動物日圖卡'], contentDirection: ['生命教育分享'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '週年慶前置準備', date: '10月', urgency: 'low', description: '12月週年慶的前置規劃', actions: ['週年慶企劃啟動', '主題確認', '資源串接'], materials: ['週年慶企劃書'], contentDirection: ['週年慶預告'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '段考準備攻略', date: '10月', urgency: 'medium', description: '第一次段考準備攻略', actions: ['撰寫段考準備文', '各科重點整理'], materials: ['段考攻略懶人包'], contentDirection: ['各科段考重點', '讀書計畫建議'] },
            { name: '數學競賽介紹系列', date: '10月', urgency: 'medium', description: '介紹各項數學競賽', actions: ['撰寫競賽介紹文'], materials: ['競賽比較表'], contentDirection: ['AMC/IMC 競賽比較', '參賽建議'] },
          ],
        },
      ],
    },
  },
  // ===== 十一月 =====
  {
    id: 11,
    name: '十一月',
    shortName: '11月',
    reminders: [
      { title: '寒營招生主力推廣', date: '11月', urgency: 'high', description: '寒假營隊進入主力推廣期（Google Trends 顯示 10-11 月為冬令營搜尋高峰，11 月中至 12 月為報名高峰）', relatedThemes: ['enrollment', 'camps'] },
      { title: '卓越盃數學競賽', date: '11月', urgency: 'high', description: '康軒卓越盃數學競賽', relatedThemes: ['exams'] },
      { title: '超越盃數學競賽', date: '11月', urgency: 'high', description: '翰林超越盃數學競賽', relatedThemes: ['exams'] },
      { title: '世界兒童日', date: '11/20', urgency: 'medium', description: '世界兒童日行銷', relatedThemes: ['festivals'] },
    ],
    themes: {
      enrollment: [
        {
          category: '寒營招生啟動',
          items: [
            { name: '寒假營隊招生啟動', date: '11月', urgency: 'high', description: '寒假營隊正式對外招生', actions: ['招生資訊發布', '社群推廣', '早鳥優惠'], materials: ['寒營招生海報', '課程表', '報名表單'], contentDirection: ['寒假營隊亮點', '往年營隊回顧'] },
          ],
        },
      ],
      exams: [
        {
          category: '數學競賽',
          items: [
            { name: '康軒卓越盃數學競賽', date: '11月', urgency: 'high', description: '康軒卓越盃數學競賽', actions: ['考前準備', '報名管理', '成績追蹤'], materials: ['卓越盃資訊圖卡'], contentDirection: ['卓越盃準備攻略'] },
            { name: '翰林超越盃數學競賽', date: '11月', urgency: 'high', description: '翰林超越盃數學競賽', actions: ['考前準備', '報名管理', '成績追蹤'], materials: ['超越盃資訊圖卡'], contentDirection: ['超越盃準備攻略'] },
          ],
        },
      ],
      camps: [
        {
          category: '寒假營隊報名',
          items: [
            { name: '寒假營隊報名', date: '11月', urgency: 'high', description: '寒假營隊開放報名', actions: ['報名系統開放', '社群持續推廣', '家長說明會'], materials: ['報名資訊', '營隊詳細介紹'], contentDirection: ['營隊課程詳細介紹', '師資介紹'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '世界兒童日', date: '11/20', urgency: 'medium', description: '世界兒童日行銷', actions: ['社群貼文', '兒童權益主題'], materials: ['兒童日圖卡'], contentDirection: ['兒童教育理念', '快樂學習'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '週年慶籌備', date: '11月', urgency: 'medium', description: '12月週年慶持續籌備', actions: ['活動設計確認', '宣傳素材製作', '預熱行銷'], materials: ['週年慶預熱素材'], contentDirection: ['週年慶倒數預告'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '寒假學習規劃', date: '11月', urgency: 'medium', description: '提供寒假學習規劃建議', actions: ['撰寫規劃指南', '社群分享'], materials: ['寒假規劃懶人包'], contentDirection: ['寒假時間安排', '學習與休閒平衡'] },
            { name: '段考後檢討指南', date: '11月', urgency: 'medium', description: '段考後的檢討與調整建議', actions: ['撰寫檢討指南'], materials: ['檢討方法圖表'], contentDirection: ['錯題分析方法', '下次段考目標設定'] },
          ],
        },
      ],
    },
  },
  // ===== 十二月 =====
  {
    id: 12,
    name: '十二月',
    shortName: '12月',
    reminders: [
      { title: '寒營招生收尾', date: '12月', urgency: 'high', description: '寒假營隊招生收尾（熱門營隊 12 月前即滿額）', relatedThemes: ['enrollment', 'camps'] },
      { title: '學測倒數', date: '12月', urgency: 'high', description: '高三學測進入倒數階段', relatedThemes: ['exams'] },
      { title: '逗點週年慶', date: '12/20', urgency: 'high', description: '逗點教室週年慶暨名人堂活動', relatedThemes: ['brand'] },
      { title: '聖誕節', date: '12/25', urgency: 'medium', description: '聖誕節品牌行銷', relatedThemes: ['festivals'] },
    ],
    themes: {
      enrollment: [
        {
          category: '寒營招生衝刺',
          items: [
            { name: '寒假營隊最後招生', date: '12月', urgency: 'high', description: '寒假營隊招生最後衝刺', actions: ['名額倒數公告', '限時優惠', '私訊催報'], materials: ['倒數海報', '最後名額圖卡'], contentDirection: ['營隊名額提醒', '報名最後機會'] },
            { name: '新學期預報名', date: '12月', urgency: 'medium', description: '下學期課程預報名', actions: ['預報名優惠', '課程預告'], materials: ['預報名 DM'], contentDirection: ['下學期課程預告'] },
          ],
        },
      ],
      exams: [
        {
          category: '學測倒數',
          items: [
            { name: '學測倒數', date: '12月', urgency: 'high', description: '高三學測進入最後倒數', actions: ['倒數活動', '考前衝刺班', '祈福準備'], materials: ['學測倒數海報', '衝刺班 DM'], contentDirection: ['學測最後衝刺建議', '考前心態調適'] },
          ],
        },
      ],
      camps: [
        {
          category: '寒營最後招生',
          items: [
            { name: '寒假營隊最後招生', date: '12月', urgency: 'high', description: '寒假營隊最後招生期', actions: ['最後名額公告', '加碼優惠', '行前通知準備'], materials: ['最後招生海報'], contentDirection: ['營隊行前須知', '最後報名提醒'] },
          ],
        },
      ],
      festivals: [
        {
          category: '節慶行銷',
          items: [
            { name: '聖誕節', date: '12/25', urgency: 'medium', description: '聖誕節品牌行銷', actions: ['社群祝福貼文', '聖誕主題活動', '聖誕賀卡'], materials: ['聖誕節圖卡', '聖誕賀卡'], contentDirection: ['聖誕祝福', '年末感恩'] },
            { name: '年度回顧日', date: '12/31', urgency: 'medium', description: '年度回顧與展望', actions: ['年度回顧影片/圖文', '跨年祝福'], materials: ['年度回顧素材'], contentDirection: ['年度成果回顧', '新年展望'] },
          ],
        },
      ],
      brand: [
        {
          category: '品牌活動',
          items: [
            { name: '逗點週年慶', date: '12/20', urgency: 'high', description: '逗點教室週年慶活動', actions: ['活動執行', '名人堂頒獎', '成果展示', '社群直播'], materials: ['週年慶主視覺', '名人堂獎狀', '活動流程表'], contentDirection: ['週年慶紀錄', '名人堂得獎分享', '品牌故事回顧'] },
            { name: '名人堂', date: '12/20', urgency: 'high', description: '年度名人堂頒獎', actions: ['得獎名單確認', '獎狀製作', '頒獎典禮'], materials: ['名人堂獎狀', '得獎名單海報'], contentDirection: ['得獎學員故事', '年度優秀表現'] },
          ],
        },
      ],
      content: [
        {
          category: '內容行銷',
          items: [
            { name: '年度學習回顧', date: '12月', urgency: 'medium', description: '年度學習成果回顧', actions: ['製作年度回顧內容', '數據整理'], materials: ['年度回顧報告'], contentDirection: ['年度成果數據', '學員成長故事'] },
            { name: '寒假學習計畫', date: '12月', urgency: 'medium', description: '寒假學習計畫建議', actions: ['撰寫寒假計畫文'], materials: ['寒假計畫模板'], contentDirection: ['寒假時間規劃', '自主學習建議'] },
          ],
        },
      ],
    },
  },
];
 
// 取得主題線資訊
export function getThemeLine(id: string): ThemeLine | undefined {
  return themeLines.find(t => t.id === id);
}
 
// 取得月份資料
export function getMonthData(monthId: number): MonthData | undefined {
  return monthsData.find(m => m.id === monthId);
}
 
// 取得所有行銷項目（用於搜尋）
export function getAllItems(): Array<{ monthId: number; monthName: string; themeLineId: string; category: string; item: MarketingItem }> {
  const results: Array<{ monthId: number; monthName: string; themeLineId: string; category: string; item: MarketingItem }> = [];
  monthsData.forEach(month => {
    Object.entries(month.themes).forEach(([themeLineId, categories]) => {
      categories.forEach(cat => {
        cat.items.forEach(item => {
          results.push({
            monthId: month.id,
            monthName: month.name,
            themeLineId,
            category: cat.category,
            item,
          });
        });
      });
    });
  });
  return results;
}
