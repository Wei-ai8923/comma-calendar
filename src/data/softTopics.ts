// 軟性主題資料 — 教育知識、家長需求、活動資訊、品牌內容、分校推廣
// ============================================================
 
export interface SoftTopic {
  id: string;
  title: string;
  category: 'education' | 'parent' | 'activity' | 'brand-content' | 'campus';
  month: number; // 1-12，建議發布月份
  description: string;
  contentIdeas: string[];
  targetAudience: string;
  suggestedFormat: string[];
}
 
export interface CampusInfo {
  name: string;
  description: string;
  features: string[];
  levels: ('elementary' | 'junior' | 'senior')[]; // 國小、國中、高中
}
 
// 每月分校推廣主題
export interface MonthlyPromoTheme {
  month: number;
  title: string;
  subtitle: string;
  description: string;
  featureHighlight: {
    title: string;
    description: string;
    highlights: string[];
  };
  campusFocus: {
    campusNames: string[]; // 本月重點推廣的校區名稱
    reason: string; // 為什麼這些校區是本月重點
  };
  contentSuggestions: string[]; // 本月推廣素材建議
}
 
// 軟性主題分類
export const softCategories = {
  education: {
    name: '教育知識',
    color: 'text-teal-700',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-200',
    icon: 'GraduationCap',
  },
  parent: {
    name: '家長需求',
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    icon: 'Heart',
  },
  activity: {
    name: '活動資訊',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    icon: 'CalendarCheck',
  },
  'brand-content': {
    name: '品牌內容',
    color: 'text-pink-700',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    icon: 'Sparkles',
  },
  campus: {
    name: '分校推廣',
    color: 'text-lime-700',
    bgColor: 'bg-lime-50',
    borderColor: 'border-lime-200',
    icon: 'MapPin',
  },
} as const;
 
export type SoftCategoryId = keyof typeof softCategories;
 
// 11 間校區資料（含學程屬性）
export const campuses: CampusInfo[] = [
  { name: '青埔翱翔校', description: '旗艦校區，完整學程涵蓋國小至高中', features: ['全學程課程', '大型活動場地', '科學實驗室'], levels: ['elementary', 'junior', 'senior'] },
  { name: '青園展翅校', description: '青埔地區第二校區，專注國小課程', features: ['國小全人課輔', '資優數學班', '閱思素養課'], levels: ['elementary'] },
  { name: '文化極光校', description: '文化路核心地段，交通便利', features: ['國中戰逗計劃', '高中贏戰計劃', '自習空間'], levels: ['junior', 'senior'] },
  { name: '大園晨光校', description: '大園地區深耕校區', features: ['國小闖關計劃', '科學實驗班', '寒暑假營隊'], levels: ['elementary'] },
  { name: '內壢森耀校', description: '內壢地區服務據點', features: ['國中課程', '會考衝刺班', '課後輔導'], levels: ['junior'] },
  { name: '竹北知行校', description: '新竹地區拓展校區', features: ['國小課程', '國中課程', '資優培訓'], levels: ['elementary', 'junior'] },
  { name: '大園參天校', description: '大園地區第二校區', features: ['國小課輔', '數學加強班', '閱讀寫作'], levels: ['elementary'] },
  { name: '園中方舟校', description: '園中學區服務據點', features: ['國中全科班', '段考衝刺', '自習空間'], levels: ['junior'] },
  { name: '青埔旭日校', description: '青埔新興校區', features: ['國小課程', '國中先修', '科學體驗'], levels: ['elementary', 'junior'] },
  { name: '中壢心夢想校', description: '中壢地區服務據點', features: ['國中課程', '高中課程', '學測準備'], levels: ['junior', 'senior'] },
  { name: '青埔升大校', description: '專注高中升大學課程', features: ['高中全科', '學測衝刺', '分科測驗準備'], levels: ['senior'] },
];
 
// 全人教育特色（固定素材）
export const holistic_features = [
  {
    id: 'animal',
    title: '環境生態教育 — 校園動物夥伴',
    description: '逗點教室在校園內飼養小動物，讓孩子在學習之餘培養愛心與責任感。透過照顧動物的過程，實踐生命教育的核心理念。',
    highlights: ['校園生態角', '動物照護體驗', '生命教育融入課程', '培養同理心與責任感'],
  },
  {
    id: 'tea',
    title: '茶道課程 — 讓孩子靜下心',
    description: '小六茶道課是逗點的特色課程之一，透過泡茶的儀式感，讓即將升國中的孩子學會靜心、專注與禮儀，為國中生活做好心理準備。',
    highlights: ['小六茶道體驗', '靜心與專注訓練', '禮儀與文化素養', '升國中心理準備'],
  },
  {
    id: 'science',
    title: '專業科學教室 — 一人一器材',
    description: '逗點配備專業科學實驗教室，堅持一人一器材的教學原則，讓每位孩子都能親手操作、實際體驗科學的樂趣。',
    highlights: ['專業實驗設備', '一人一器材', '動手做科學', '培養探究精神'],
  },
  {
    id: 'environment',
    title: '境教理念 — 正向學習環境',
    description: '「境教重於身教，身教重於言教」是逗點的教育核心。打造正向的學習環境與熱血向上的學習文化，讓孩子在潛移默化中積極向學。',
    highlights: ['正向學習氛圍', '熱血向上文化', '環境潛移默化', '師生教學相長'],
  },
  {
    id: 'activities',
    title: '多元活動 — 教育走出教室',
    description: '逗點不定期舉辦各式特色活動，包含高中參訪、遊學團、大型模考、畢業典禮等，讓教育走出教室，將課本上看不見的價值傳達給孩子。',
    highlights: ['高中校園參訪', '海外遊學團', '千人聯合模考', '畢業典禮與成果展'],
  },
];
 
// ===== 每月分校推廣主題（12 個月各不同角度）=====
export const monthlyPromoThemes: MonthlyPromoTheme[] = [
  {
    month: 1,
    title: '寒假營隊校區巡禮',
    subtitle: '哪些校區有開設寒假營隊？',
    description: '寒假營隊正在進行中，帶家長認識各校區的營隊環境與設備，展示孩子在營隊中的學習空間。',
    featureHighlight: {
      title: '多元活動 — 教育走出教室',
      description: '寒假營隊是逗點多元教育的重要一環，讓孩子在假期中持續學習、探索新領域。',
      highlights: ['寒假主題營隊', '跨領域學習', '動手做體驗', '團隊合作培養'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '大園晨光校', '竹北知行校'],
      reason: '這些校區設有完整的營隊場地與設備，是寒假營隊的主要據點',
    },
    contentSuggestions: ['營隊教室環境拍攝', '營隊課表與亮點介紹', '往年營隊花絮回顧', '家長接送動線說明'],
  },
  {
    month: 2,
    title: '開學季校區環境介紹',
    subtitle: '新學期，新開始',
    description: '開學季是家長選擇補習班的關鍵時期，展示各校區舒適的學習環境、完善的設備，讓家長安心。',
    featureHighlight: {
      title: '境教理念 — 正向學習環境',
      description: '「境教重於身教，身教重於言教」，逗點打造正向的學習環境，讓孩子在開學後快速進入學習狀態。',
      highlights: ['明亮教室空間', '舒適自習環境', '完善教學設備', '溫馨校區氛圍'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '文化極光校', '內壢森耀校', '園中方舟校'],
      reason: '開學季重點推廣國中學程校區，迎接新學期的國中生',
    },
    contentSuggestions: ['校區環境 360 度導覽', '自習室使用規則與時段', '新學期課程表預覽', '老師團隊介紹'],
  },
  {
    month: 3,
    title: '校園動物日記',
    subtitle: '逗點的生命教育現場',
    description: '配合世界野生動物日（3/3），分享校園小動物的日常，展現逗點獨特的生命教育特色，吸引重視全人教育的家長。',
    featureHighlight: {
      title: '環境生態教育 — 校園動物夥伴',
      description: '逗點教室在校園內飼養小動物，讓孩子在學習之餘培養愛心與責任感，實踐生命教育的核心理念。',
      highlights: ['校園生態角', '動物照護體驗', '生命教育融入課程', '培養同理心與責任感'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '青園展翅校', '大園晨光校'],
      reason: '這些校區設有校園生態角，飼養小動物，是生命教育的實踐場域',
    },
    contentSuggestions: ['動物照護日記系列', '孩子與動物互動花絮', '生命教育課堂紀錄', '動物認養活動介紹'],
  },
  {
    month: 4,
    title: '茶道課體驗分享',
    subtitle: '讓即將升國中的孩子靜下心',
    description: '四月是升國一招生的主打期，透過茶道課的特色體驗分享，展現逗點在品格教育上的用心，吸引小六家長。',
    featureHighlight: {
      title: '茶道課程 — 讓孩子靜下心',
      description: '小六茶道課是逗點的特色課程之一，透過泡茶的儀式感，讓即將升國中的孩子學會靜心、專注與禮儀。',
      highlights: ['小六茶道體驗', '靜心與專注訓練', '禮儀與文化素養', '升國中心理準備'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '青園展翅校', '大園晨光校', '竹北知行校'],
      reason: '這些校區有國小課程，小六學生即將面臨升國中，茶道課是重要的招生亮點',
    },
    contentSuggestions: ['茶道課堂紀錄影片', '孩子泡茶的專注時刻', '茶道老師訪談', '家長對茶道課的回饋'],
  },
  {
    month: 5,
    title: '會考應援 — 各校區自習空間',
    subtitle: '陪伴國三生的最後衝刺',
    description: '會考在即（5/16-17），展示各校區為國三生準備的自習空間與衝刺資源，讓家長感受逗點的陪伴。',
    featureHighlight: {
      title: '境教理念 — 正向學習環境',
      description: '會考前的衝刺階段，安靜舒適的自習環境格外重要。逗點各校區提供專屬自習空間，陪伴考生全力以赴。',
      highlights: ['專屬自習空間', '延長開放時段', '老師隨時解惑', '考前心理支持'],
    },
    campusFocus: {
      campusNames: ['文化極光校', '內壢森耀校', '園中方舟校', '中壢心夢想校', '竹北知行校'],
      reason: '這些校區設有國中課程，國三會考生是本月重點關注對象',
    },
    contentSuggestions: ['自習室環境實拍', '老師陪讀花絮', '考前加油打氣影片', '會考當天注意事項提醒'],
  },
  {
    month: 6,
    title: '畢業季 — 學員成長故事',
    subtitle: '在逗點的日子',
    description: '畢業季是品牌溫度最高的時刻，分享畢業學員的成長故事與師生情誼，展現逗點不只是補習班，更是孩子成長的夥伴。',
    featureHighlight: {
      title: '多元活動 — 教育走出教室',
      description: '畢業典禮是逗點年度重要活動，透過精心策劃的典禮，讓每位畢業生帶著滿滿的回憶與祝福邁向下一階段。',
      highlights: ['畢業典禮策劃', '成長影片回顧', '師生感恩時刻', '學長姐經驗傳承'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '文化極光校', '中壢心夢想校', '青埔升大校'],
      reason: '這些校區有國三與高三畢業生，是畢業季內容的主要來源',
    },
    contentSuggestions: ['畢業典禮花絮影片', '畢業生感言集錦', '老師給畢業生的一封信', '學員在逗點的成長對比'],
  },
  {
    month: 7,
    title: '暑期營隊實況直擊',
    subtitle: '看看孩子在營隊裡的精彩時刻',
    description: '暑假營隊全面啟動，即時分享各校區營隊的精彩花絮，讓未報名的家長看到孩子的學習成果，為下次營隊種草。',
    featureHighlight: {
      title: '專業科學教室 — 一人一器材',
      description: '暑假營隊中的科學實驗課是最受歡迎的項目之一，逗點堅持一人一器材，讓每個孩子都能親手操作。',
      highlights: ['科學實驗營', '一人一器材體驗', '動手做成果展', '跨領域探索課程'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '大園晨光校', '竹北知行校', '青埔旭日校'],
      reason: '這些校區是暑假營隊的主要執行據點，有完整的營隊場地與設備',
    },
    contentSuggestions: ['每日營隊花絮 Reels', '學員作品成果展', '營隊老師幕後故事', '家長接送時的驚喜反應'],
  },
  {
    month: 8,
    title: '新學期準備 — 校區設備升級',
    subtitle: '為新學期做好最佳準備',
    description: '暑假尾聲，各校區為新學期進行環境整備與設備升級，展示逗點對教學品質的重視，吸引新學期的潛在家長。',
    featureHighlight: {
      title: '境教理念 — 正向學習環境',
      description: '每個新學期前，逗點都會檢視並優化各校區的教學環境，確保孩子在最好的空間中學習。',
      highlights: ['教室環境優化', '教學設備更新', '學習空間升級', '新學期課程規劃'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '青園展翅校', '文化極光校', '大園晨光校'],
      reason: '新學期招生重點校區，展示環境升級吸引新生',
    },
    contentSuggestions: ['校區整修前後對比', '新設備開箱介紹', '新學期課程亮點預告', '老師備課幕後花絮'],
  },
  {
    month: 9,
    title: '校區周邊美食地圖',
    subtitle: '下課後的小確幸',
    description: '開學後用輕鬆有趣的角度，分享各校區周邊的美食與生活圈，拉近與學生及家長的距離，展現校區的地理優勢。',
    featureHighlight: {
      title: '境教理念 — 正向學習環境',
      description: '逗點的校區選址都經過精心考量，不只是學習環境好，周邊生活機能也很便利，讓家長接送安心。',
      highlights: ['交通便利位置', '周邊生活機能', '安全的學習環境', '家長接送方便'],
    },
    campusFocus: {
      campusNames: ['文化極光校', '內壢森耀校', '中壢心夢想校', '園中方舟校'],
      reason: '這些校區位於生活機能豐富的地段，周邊美食與便利設施多',
    },
    contentSuggestions: ['校區周邊美食 Reels', '學員的私房口袋名單', '家長等待區附近好去處', '校區交通指南'],
  },
  {
    month: 10,
    title: '全人教育成果展',
    subtitle: '不只是成績，更是全面成長',
    description: '配合 AMC10、IMC 初賽等數學競賽，展示逗點學員在學科之外的多元發展成果，強調全人教育的價值。',
    featureHighlight: {
      title: '多元活動 — 教育走出教室',
      description: '逗點的全人教育不只看成績，更重視孩子的品格、創造力與社會參與。十月是展示這些成果的好時機。',
      highlights: ['學員多元發展', '品格教育成果', '競賽優異表現', '社區服務參與'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '竹北知行校', '青園展翅校', '大園晨光校'],
      reason: '這些校區有參加數學競賽的學員，可展示競賽準備與全人教育並重的特色',
    },
    contentSuggestions: ['競賽學員備戰紀錄', '學員多元才藝展示', '品格教育實踐故事', '家長見證分享'],
  },
  {
    month: 11,
    title: '學測倒數 — 高中校區全力支援',
    subtitle: '陪伴高三生的最後一哩路',
    description: '學測倒數兩個月，展示高中學程校區為考生提供的完整支援系統，同時推廣寒假營隊報名。',
    featureHighlight: {
      title: '境教理念 — 正向學習環境',
      description: '學測倒數階段，逗點高中校區提供完整的衝刺支援：延長自習時段、老師隨時解惑、定期模擬考練習。',
      highlights: ['學測衝刺計劃', '延長自習時段', '模擬考練習', '心理輔導支持'],
    },
    campusFocus: {
      campusNames: ['文化極光校', '中壢心夢想校', '青埔升大校', '青埔翱翔校'],
      reason: '這些校區設有高中課程，高三學測生是本月重點關注對象',
    },
    contentSuggestions: ['自習室深夜燈火實拍', '老師課後輔導花絮', '學長姐應考經驗分享', '考前倒數加油影片'],
  },
  {
    month: 12,
    title: '週年慶 — 年度回顧與師生故事',
    subtitle: '感謝這一年的陪伴',
    description: '逗點週年慶（12/20），回顧這一年的精彩時刻，分享各校區的師生故事，展現品牌溫度與教育初心。',
    featureHighlight: {
      title: '多元活動 — 教育走出教室',
      description: '週年慶是逗點年度最盛大的活動，結合名人堂頒獎、成果展、聖誕活動，讓每個校區都充滿歡樂與感動。',
      highlights: ['名人堂頒獎典禮', '年度成果展覽', '聖誕主題活動', '師生感恩時刻'],
    },
    campusFocus: {
      campusNames: ['青埔翱翔校', '青園展翅校', '文化極光校', '大園晨光校', '竹北知行校'],
      reason: '週年慶活動遍及各主要校區，展示品牌規模與凝聚力',
    },
    contentSuggestions: ['週年慶活動花絮', '年度大事記回顧', '各校區聖誕佈置', '師生感恩影片'],
  },
];
 
// 取得某月的分校推廣主題
export function getMonthPromoTheme(month: number): MonthlyPromoTheme | undefined {
  return monthlyPromoThemes.find(t => t.month === month);
}
 
// 根據學程篩選校區
export function getCampusesByLevel(level: 'elementary' | 'junior' | 'senior'): CampusInfo[] {
  return campuses.filter(c => c.levels.includes(level));
}
 
// 每月軟性主題建議
export const softTopics: SoftTopic[] = [
  // ===== 一月 =====
  { id: 's1-1', title: '寒假親子共學計畫', category: 'parent', month: 1, description: '提供家長寒假期間的親子互動與學習建議', contentIdeas: ['寒假時間管理術', '親子共讀書單推薦', '寒假不荒廢的秘訣'], targetAudience: '國小家長', suggestedFormat: ['圖文貼文', '懶人包'] },
  { id: 's1-2', title: '新年新目標：學習計畫設定', category: 'education', month: 1, description: '引導學生與家長設定新年度學習目標', contentIdeas: ['SMART 目標設定法', '學習計畫模板分享', '成功學員的目標管理'], targetAudience: '全學程', suggestedFormat: ['官網文章', '社群圖文'] },
  { id: 's1-3', title: '考試焦慮怎麼辦？', category: 'education', month: 1, description: '學測前的心理調適建議', contentIdeas: ['考前放鬆技巧', '正念呼吸練習', '家長如何陪伴考生'], targetAudience: '高中生與家長', suggestedFormat: ['圖文貼文', '短影片'] },
 
  // ===== 二月 =====
  { id: 's2-1', title: '開學收心術', category: 'parent', month: 2, description: '幫助家長協助孩子從假期模式切換回學習模式', contentIdeas: ['收心三步驟', '開學前一週準備清單', '建立規律作息的方法'], targetAudience: '全學程家長', suggestedFormat: ['懶人包', '圖文貼文'] },
  { id: 's2-2', title: '逗點教育理念分享', category: 'brand-content', month: 2, description: '分享逗點「全人教育」的核心理念', contentIdeas: ['什麼是全人教育', '逗點的教育初心', '境教重於身教的實踐'], targetAudience: '潛在家長', suggestedFormat: ['品牌影片', '官網文章'] },
  { id: 's2-3', title: '逗爸逗媽逗陣學活動回顧', category: 'activity', month: 2, description: '品牌親子教育講座活動紀錄', contentIdeas: ['活動精彩回顧', '講座重點摘要', '家長心得分享'], targetAudience: '現有家長', suggestedFormat: ['活動花絮影片', '圖文回顧'] },
 
  // ===== 三月 =====
  { id: 's3-1', title: '國中 vs 國小：學習大不同', category: 'education', month: 3, description: '為即將升國一的家長解析國中與國小的學習差異', contentIdeas: ['科目數量與難度變化', '考試制度差異', '自主學習能力培養'], targetAudience: '小六家長', suggestedFormat: ['官網文章', '比較圖表'] },
  { id: 's3-2', title: '如何選擇適合孩子的補習班', category: 'parent', month: 3, description: '提供家長選擇補習班的實用建議', contentIdeas: ['選班五大指標', '環境與師資的重要性', '試聽課該注意什麼'], targetAudience: '潛在家長', suggestedFormat: ['圖文貼文', '官網文章'] },
  { id: 's3-3', title: '私校入學考家長必讀', category: 'parent', month: 3, description: '私校入學考前家長需要知道的事', contentIdeas: ['考試當天注意事項', '放榜後的選擇建議', '如何陪伴孩子面對結果'], targetAudience: '小六家長', suggestedFormat: ['懶人包', '圖文貼文'] },
 
  // ===== 四月 =====
  { id: 's4-1', title: '兒童節特輯：快樂學習的秘密', category: 'brand-content', month: 4, description: '結合兒童節分享逗點的快樂學習理念', contentIdeas: ['學習也可以很有趣', '逗點課堂的歡笑時刻', '孩子眼中的逗點'], targetAudience: '國小家長', suggestedFormat: ['短影片', '學員訪談'] },
  { id: 's4-2', title: '會考倒數：家長陪考指南', category: 'parent', month: 4, description: '會考前家長如何有效陪伴孩子', contentIdeas: ['不要說的五句話', '營養飲食建議', '作息調整方法'], targetAudience: '國三家長', suggestedFormat: ['圖文貼文', '懶人包'] },
 
  // ===== 五月 =====
  { id: 's5-1', title: '母親節感恩特輯', category: 'brand-content', month: 5, description: '母親節品牌溫度內容', contentIdeas: ['媽媽的教育故事', '學員感恩卡片', '逗點媽媽老師的一天'], targetAudience: '全學程', suggestedFormat: ['影片', '圖文貼文'] },
  { id: 's5-2', title: '會考應試心理建設', category: 'education', month: 5, description: '會考前的心理準備與應試技巧', contentIdeas: ['考場時間分配', '遇到不會的題目怎麼辦', '考前一天的最佳安排'], targetAudience: '國三學生', suggestedFormat: ['圖文貼文', '短影片'] },
 
  // ===== 六月 =====
  { id: 's6-1', title: '畢業季：給畢業生的一封信', category: 'brand-content', month: 6, description: '畢業季品牌溫度內容', contentIdeas: ['老師給畢業生的話', '畢業學員的成長故事', '畢業典禮花絮'], targetAudience: '國三、高三', suggestedFormat: ['影片', '長文'] },
  { id: 's6-2', title: '暑假怎麼過才不浪費', category: 'parent', month: 6, description: '暑假規劃建議', contentIdeas: ['暑假時間分配建議', '推薦暑期活動', '避免暑假滑坡效應'], targetAudience: '全學程家長', suggestedFormat: ['懶人包', '圖文貼文'] },
  { id: 's6-3', title: '志願選填全攻略', category: 'education', month: 6, description: '會考後志願選填指南', contentIdeas: ['各高中錄取分數參考', '選校 vs 選系', '落點分析工具介紹'], targetAudience: '國三家長', suggestedFormat: ['官網文章', '懶人包'] },
 
  // ===== 七月 =====
  { id: 's7-1', title: '暑假營隊花絮直擊', category: 'activity', month: 7, description: '暑假營隊即時花絮分享', contentIdeas: ['每日營隊精彩瞬間', '學員成長紀錄', '營隊活動幕後'], targetAudience: '全學程家長', suggestedFormat: ['限時動態', 'Reels', '每日花絮'] },
  { id: 's7-2', title: '升學分流怎麼選', category: 'education', month: 7, description: '高中、高職、五專的選擇建議', contentIdeas: ['各升學管道比較', '適性發展的重要性', '家長如何協助孩子決定'], targetAudience: '國三家長', suggestedFormat: ['官網文章', '比較圖表'] },
 
  // ===== 八月 =====
  { id: 's8-1', title: '父親節特輯：爸爸的教育角色', category: 'brand-content', month: 8, description: '父親節品牌溫度內容', contentIdeas: ['爸爸參與教育的重要性', '逗點爸爸老師的故事', '父子/父女共學時光'], targetAudience: '全學程', suggestedFormat: ['影片', '圖文貼文'] },
  { id: 's8-2', title: '新學期準備清單', category: 'parent', month: 8, description: '開學前的準備建議', contentIdeas: ['文具與書籍準備', '心態調整建議', '新學期目標設定'], targetAudience: '全學程家長', suggestedFormat: ['懶人包', '圖文貼文'] },
  { id: 's8-3', title: '大出遊活動回顧', category: 'activity', month: 8, description: '暑假大出遊活動花絮', contentIdeas: ['活動精彩回顧', '師生互動花絮', '戶外教育的意義'], targetAudience: '現有家長', suggestedFormat: ['影片', '圖文回顧'] },
 
  // ===== 九月 =====
  { id: 's9-1', title: '教師節特輯：逗點老師的一天', category: 'brand-content', month: 9, description: '教師節品牌內容', contentIdeas: ['老師的日常紀錄', '為什麼選擇當老師', '學員給老師的感謝'], targetAudience: '全學程', suggestedFormat: ['影片', '圖文貼文'] },
  { id: 's9-2', title: '段考準備攻略', category: 'education', month: 9, description: '第一次段考準備建議', contentIdeas: ['各科讀書方法', '時間分配建議', '考前複習策略'], targetAudience: '國中生', suggestedFormat: ['圖文貼文', '懶人包'] },
 
  // ===== 十月 =====
  { id: 's10-1', title: '數學競賽準備指南', category: 'education', month: 10, description: 'AMC10、IMC 初賽準備建議', contentIdeas: ['競賽題型分析', '準備時程建議', '歷屆優秀學員分享'], targetAudience: '國中生', suggestedFormat: ['官網文章', '圖文貼文'] },
  { id: 's10-2', title: '親子溝通的藝術', category: 'parent', month: 10, description: '青春期親子溝通建議', contentIdeas: ['青春期孩子的心理變化', '有效溝通的五個技巧', '避免親子衝突的方法'], targetAudience: '國中家長', suggestedFormat: ['官網文章', '圖文貼文'] },
 
  // ===== 十一月 =====
  { id: 's11-1', title: '寒假營隊搶先看', category: 'activity', month: 11, description: '寒假營隊主題預告', contentIdeas: ['營隊主題介紹', '課程亮點搶先看', '早鳥優惠資訊'], targetAudience: '全學程家長', suggestedFormat: ['預告影片', '圖文貼文'] },
  { id: 's11-2', title: '期中考後的學習調整', category: 'education', month: 11, description: '期中考後的學習策略調整', contentIdeas: ['成績分析方法', '弱科補強策略', '下半學期衝刺計畫'], targetAudience: '國中生', suggestedFormat: ['圖文貼文', '懶人包'] },
  { id: 's11-3', title: '家長見證：選擇逗點的理由', category: 'brand-content', month: 11, description: '家長推薦與見證分享', contentIdeas: ['家長訪談影片', '學員成長前後對比', '為什麼推薦逗點'], targetAudience: '潛在家長', suggestedFormat: ['訪談影片', '圖文見證'] },
 
  // ===== 十二月 =====
  { id: 's12-1', title: '週年慶特輯', category: 'activity', month: 12, description: '逗點週年慶活動紀錄', contentIdeas: ['週年慶活動花絮', '名人堂頒獎紀錄', '年度回顧影片'], targetAudience: '全學程', suggestedFormat: ['影片', '圖文回顧'] },
  { id: 's12-2', title: '學測倒數：考生加油站', category: 'education', month: 12, description: '學測倒數期間的鼓勵與建議', contentIdeas: ['每日一句鼓勵', '學長姐經驗分享', '考前身心調適'], targetAudience: '高三學生', suggestedFormat: ['每日貼文', '短影片'] },
  { id: 's12-3', title: '年度感恩回顧', category: 'brand-content', month: 12, description: '年度品牌回顧與感恩', contentIdeas: ['年度大事記', '感謝家長與學員', '新年度展望'], targetAudience: '全學程', suggestedFormat: ['影片', '長文'] },
];
 
// 取得某月的軟性主題
export function getMonthSoftTopics(month: number): SoftTopic[] {
  return softTopics.filter(t => t.month === month);
}
 
// 取得某分類的軟性主題
export function getSoftTopicsByCategory(category: SoftCategoryId): SoftTopic[] {
  return softTopics.filter(t => t.category === category);
}
