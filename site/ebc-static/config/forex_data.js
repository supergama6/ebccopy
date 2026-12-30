const APT_PRE = window.location.origin;
const IMAGE_PRE = "https://ebc.com/upload/";
const API_SEARCH_SUGGESTIONS = APT_PRE + "/api/search/suggestions";
const API_SEARCH_RESULTS = APT_PRE + "/api/search/results";
const SEARCH_TYPES = [
  { id: "all", name: "全部", parent_id: 0, children: [] },
  { id: 142, name: "交易词典", parent_id: 0, children: [] },
  { id: 4, name: "金融知识", parent_id: 0, children: [] },
  { id: 143, name: "市场传奇", parent_id: 0, children: [] },
  { id: 8, name: "金融焦点", parent_id: 0, children: [] },
  { id: 7, name: "数据报告", parent_id: 0, children: [] },
  { id: 146, name: "市场期刊", parent_id: 0, children: [] },
];

const SEARCH_TYPES_EN = [
  { id: "all", name: "All", parent_id: 0, children: [] },
  { id: 153, name: "Trading Dictionary", parent_id: 0, children: [] },
  { id: 12, name: "Learning Centre", parent_id: 0, children: [] },
  { id: 165, name: "Market Legends", parent_id: 0, children: [] },
  { id: 11, name: "Trading News", parent_id: 0, children: [] },
  { id: 6, name: "Market Analysis", parent_id: 0, children: [] },
  { id: 201, name: "Market Journal", parent_id: 0, children: [] },
];

const SEARCH_TYPES_ZH = [
  { id: "all", name: "全部", parent_id: 0, children: [] },
  { id: 147, name: "交易詞典", parent_id: 0, children: [] },
  { id: 18, name: "金融知識", parent_id: 0, children: [] },
  { id: 148, name: "市場傳奇", parent_id: 0, children: [] },
  { id: 17, name: "金融焦點", parent_id: 0, children: [] },
  { id: 16, name: "數據報告", parent_id: 0, children: [] },
  { id: 151, name: "市場期刊", parent_id: 0, children: [] },
];

const SEARCH_TYPES_JP = [
  { id: "all", name: "すべて", parent_id: 0, children: [] },
  { id: 156, name: "取引辞典", parent_id: 0, children: [] },
  { id: 33, name: "金融知識", parent_id: 0, children: [] },
  { id: 168, name: "マーケットレジェンド", parent_id: 0, children: [] },
  { id: 32, name: "グローバルフォーカス", parent_id: 0, children: [] },
  { id: 31, name: "データーレポート", parent_id: 0, children: [] },
  { id: 204, name: "マーケットジャーナル", parent_id: 0, children: [] },
];

const SEARCH_TYPES_KR = [
  { id: "all", name: "전체 메뉴", parent_id: 0, children: [] },
  { id: 157, name: "트레이딩 용어집", parent_id: 0, children: [] },
  { id: 43, name: "금융 지식", parent_id: 0, children: [] },
  { id: 169, name: "전설의 트레이더", parent_id: 0, children: [] },
  { id: 42, name: "글로벌 포커스", parent_id: 0, children: [] },
  { id: 41, name: "데이터 보고서", parent_id: 0, children: [] },
  { id: 205, name: "마켓 저널", parent_id: 0, children: [] },
];

const SEARCH_TYPES_TH = [
  { id: "all", name: "ทั้งหมด", parent_id: 0, children: [] },
  { id: 161, name: "พจนานุกรมการเทรด", parent_id: 0, children: [] },
  { id: 38, name: "ความรู้ทางการเงิน", parent_id: 0, children: [] },
  { id: 174, name: "ตำนานแห่งตลาด", parent_id: 0, children: [] },
  { id: 37, name: "โฟกัสทั่วโลก", parent_id: 0, children: [] },
  { id: 36, name: "รายงานข้อมูล", parent_id: 0, children: [] },
  { id: 210, name: "วารสารตลาด", parent_id: 0, children: [] },
];

const SEARCH_TYPES_ID = [
  { id: "all", name: "Semua", parent_id: 0, children: [] },
  { id: 155, name: "Kamus Trading", parent_id: 0, children: [] },
  { id: 48, name: "Info Finansial", parent_id: 0, children: [] },
  { id: 167, name: "Legenda Pasar", parent_id: 0, children: [] },
  { id: 47, name: "Fokus Global", parent_id: 0, children: [] },
  { id: 46, name: "Laporan Riset", parent_id: 0, children: [] },
  { id: 203, name: "Jurnal Pasar", parent_id: 0, children: [] },
];


const SEARCH_TYPES_VI = [
  { id: "all", name: "Tất cả", parent_id: 0, children: [] },
  { id: 162, name: "Từ điển Giao dịch", parent_id: 0, children: [] },
  { id: 53, name: "Trung tâm Học tập", parent_id: 0, children: [] },
  { id: 175, name: "Huyền thoại Giao dịch", parent_id: 0, children: [] },
  { id: 52, name: "Tin tức Giao dịch", parent_id: 0, children: [] },
  { id: 51, name: "Phân tích Thị trường", parent_id: 0, children: [] },
  { id: 211, name: "Nhận định Thị trường", parent_id: 0, children: [] },
];


const SEARCH_TYPES_PT = [
  { id: "all", name: "Todos", parent_id: 0, children: [] },
  { id: 158, name: "Dicionário de Negociação", parent_id: 0, children: [] },
  { id: 58, name: "Centro de Aprendizado", parent_id: 0, children: [] },
  { id: 171, name: "Lendas do Mercado", parent_id: 0, children: [] },
  { id: 57, name: "Notícias de trading", parent_id: 0, children: [] },
  { id: 56, name: "Análise de mercado", parent_id: 0, children: [] },
  { id: 207, name: "Diário de mercado", parent_id: 0, children: [] },
];

const SEARCH_TYPES_ES = [
  { id: "all", name: "Todo", parent_id: 0, children: [] },
  { id: 160, name: "Diccionario de Trading", parent_id: 0, children: [] },
  { id: 63, name: "Educación Financiera", parent_id: 0, children: [] },
  { id: 173, name: "Leyendas del Mercado", parent_id: 0, children: [] },
  { id: 62, name: "Enfoque Global", parent_id: 0, children: [] },
  { id: 61, name: "Informes de datos", parent_id: 0, children: [] },
  { id: 209, name: "Publicaciones del Mercado", parent_id: 0, children: [] },
];

const SEARCH_TYPES_RU = [
  { id: "all", name: "Все", parent_id: 0, children: [] },
  { id: 159, name: "Торговый словарь", parent_id: 0, children: [] },
  { id: 68, name: "Учебный центр", parent_id: 0, children: [] },
  { id: 172, name: "Легенды рынка", parent_id: 0, children: [] },
  { id: 67, name: "Финансовые Тренды", parent_id: 0, children: [] },
  { id: 66, name: "Отчёты Данных", parent_id: 0, children: [] },
  { id: 208, name: "Рыночный Журнал", parent_id: 0, children: [] },
];

const SEARCH_TYPES_HI = [
  { id: "all", name: "सभी", parent_id: 0, children: [] },
  { id: 154, name: "ट्रेडिंग शब्दकोश", parent_id: 0, children: [] },
  { id: 73, name: "वित्तीय साक्षरता", parent_id: 0, children: [] },
  { id: 166, name: "मार्केट लीजेंड्स", parent_id: 0, children: [] },
  { id: 72, name: "फाइनेंस फोकस", parent_id: 0, children: [] },
  { id: 71, name: "डेटा रिपोर्ट्स", parent_id: 0, children: [] },
  { id: 202, name: "मार्केट जर्नल", parent_id: 0, children: [] },
];

const SEARCH_TYPES_AR = [
  { id: "all", name: "الجميع", parent_id: 0, children: [] },
  { id: 152, name: "معجم التداول", parent_id: 0, children: [] },
  { id: 78, name: "الثقافة المالية", parent_id: 0, children: [] },
  { id: 164, name: "أساطير السوق", parent_id: 0, children: [] },
  { id: 77, name: "بؤرة مالية", parent_id: 0, children: [] },
  { id: 76, name: "تقارير البيانات", parent_id: 0, children: [] },
  { id: 200, name: "مجلة السوق", parent_id: 0, children: [] },
];

const SEARCH_TYPES_MN = [
  { id: "all", name: "Бүгд", parent_id: 0, children: [] },
  { id: 163, name: "Арилжааны Толь бичиг", parent_id: 0, children: [] },
  { id: 137, name: "Сургалтын Төв", parent_id: 0, children: [] },
  { id: 170, name: "Зах зээлийн Домгууд", parent_id: 0, children: [] },
  { id: 136, name: "Глобал Фокус", parent_id: 0, children: [] },
  { id: 135, name: "Судалгааны Тайлан", parent_id: 0, children: [] },
  { id: 206, name: "Зах зээлийн Тэмдэглэл", parent_id: 0, children: [] },
];

const SEARCH_TYPES_UZ = [
  { id: "all", name: "Barchasi", parent_id: 0, children: [] },
  { id: 810, name: "Treyding lugʻati", parent_id: 0, children: [] },
  { id: 799, name: "Oʻquv markazi", parent_id: 0, children: [] },
  { id: 811, name: "Bozor afsonalari", parent_id: 0, children: [] },
  { id: 781, name: "Treyding yangiliklari", parent_id: 0, children: [] },
  { id: 789, name: "Bozor tahlili", parent_id: 0, children: [] },
  { id: 814, name: "Bozor jurnali", parent_id: 0, children: [] },
];

const SEARCH_TYPES_KK = [
  { id: "all", name: "Барлығы", parent_id: 0, children: [] },
  { id: 841, name: "Трейдинг сөздігі", parent_id: 0, children: [] },
  { id: 830, name: "Оқу орталығы", parent_id: 0, children: [] },
  { id: 842, name: "Нарық аңыздары", parent_id: 0, children: [] },
  { id: 821, name: "Трейдинг жаңалықтары", parent_id: 0, children: [] },
  { id: 829, name: "Нарық талдауы", parent_id: 0, children: [] },
  { id: 845, name: "Нарық журналы", parent_id: 0, children: [] },
];