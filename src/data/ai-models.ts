/**
 * AI 模型排行榜的資料（模板）。用到的頁面：
 *   /courses/ai/models/  先備知識頁（上課前自己看）
 *   /courses/ai/live/    現場投影，第 6–12 頁
 *
 * 更新步驟：
 *   1. aiLandscapeAsOf 改成查詢當天。
 *   2. aiIndex、aiCost：artificialanalysis.ai/leaderboards/models，每個模型取推理強度最高的那一檔。
 *   3. aiHealth：/indexes/healthcare-and-medical；aiWork：/indexes/strategy-and-ops；aiHalluc：/evaluations/omniscience。
 *      這三組和 aiIndex 要用同一批模型名稱，名稱對不上就會顯示 0。
 *   4. aiFamilies 的 lo／hi：同一個模型推理強度最低和最高的分數；free 對各家官方方案頁。
 *   5. 換了模型，live/index.astro 的 labelAt（標籤位置）和 pareto（橘色虛線）也要改。
 *   6. src/data/ai-script.md 和學習單第 4 頁（public/files/ai/handout）裡也有同一批數字。
 */

/**
 * 現在有哪些。這一段過時得最快：上課前一天到 arena.ai 與 artificialanalysis.ai 核對，並更新查詢日期。
 * 分數直接取自 artificialanalysis.ai 各頁的原始數值（2026-12-22），四捨五入到整數。
 * 指數版本從 v5.0.1 換成 v5.1，官網註明跨版本不能直接比，所以不要拿 11 月的分數來比漲跌。
 * [誰, 目前的旗艦, 何時, 常被提到的長處]
 */
export const aiLandscapeAsOf = "2026 年 12 月 22 日";

/**
 * 「現在有哪些」的長條圖，數字取自 artificialanalysis.ai（Intelligence Index v5.1，2026-12-22 查詢，各模型取推理強度最高的那一檔）。
 * 每列：[模型, 公司, 分數, 標記]。標記 open＝開放權重，noapi＝沒有公開 API。
 */
export const aiIndexSource = {
  name: "Artificial Analysis Intelligence Index v5.1",
  url: "https://artificialanalysis.ai/leaderboards/models",
};
export const aiIndex: [string, string, number, "" | "open" | "noapi"][] = [
  ["Claude Opus 5.6", "Anthropic", 65, ""],
  ["Claude Fable 5.2", "Anthropic", 62, ""],
  ["GPT-6.3 Astra", "OpenAI", 61, ""],
  ["Claude Sonnet 5.6", "Anthropic", 59, ""],
  ["Gemini 4 Neon", "Google", 59, ""],
  ["Gemini 4 Carbon", "Google", 55, ""],
  ["Gemini Helium", "Google", 55, ""],
  ["GPT-6.2 Sol", "OpenAI", 54, ""],
  ["Muse Wonder Full", "Meta", 46, "noapi"],
  ["Kimi K3.1 Pro", "Moonshot", 43, "open"],
  ["Muse Wonder", "Meta", 40, ""],
  ["Qwen4 Max", "阿里巴巴", 39, ""],
  ["DeepSeek V4.1 Flash", "DeepSeek", 38, "open"],
  ["GLM-5.4", "智譜", 37, ""],
  ["Grok 4.7", "xAI", 34, ""],
];
/** 做一題 Intelligence Index 題目的平均成本（美元），同一來源。由便宜到貴。 */
export const aiCost: [string, string, number][] = [
  ["DeepSeek V4.1 Flash", "DeepSeek", 0.97],
  ["GPT-6.2 Sol", "OpenAI", 1.14],
  ["Qwen4 Max", "阿里巴巴", 3.72],
  ["Gemini Helium", "Google", 3.8],
  ["Kimi K3.1 Pro", "Moonshot", 4.59],
  ["GLM-5.4", "智譜", 6.62],
  ["Gemini 4 Neon", "Google", 7.52],
  ["Muse Wonder", "Meta", 7.83],
  ["Claude Sonnet 5.6", "Anthropic", 7.89],
  ["GPT-6.3 Astra", "OpenAI", 8.06],
  ["Gemini 4 Carbon", "Google", 8.8],
  ["Claude Opus 5.6", "Anthropic", 11.56],
  ["Grok 4.7", "xAI", 14.89],
  ["Claude Fable 5.2", "Anthropic", 32.63],
];

/**
 * 各家的模型家族，一家一頁。分數：Intelligence Index v5.1（artificialanalysis.ai，2026-12-22）。
 * lo：推理強度最低的分數，hi：最高的分數。亂編率：AA-Omniscience v1.1。
 * role、free：Claude 看 anthropic.com 公告與 claude.com/pricing，ChatGPT 看官方更新紀錄，Gemini 看 gemini.google/subscriptions；
 * Gemini Helium 免費版可用來自 Google 官方公告註腳；Hydrogen 免費版可用是二手整理。課前請再看一次官方方案頁。
 */
export interface FamilyModel {
  name: string;
  role: string;
  lo: number;
  hi: number;
  free?: boolean;
}
export const aiFamilies: { who: string; family: string; models: FamilyModel[]; note: string }[] = [
  {
    who: "OpenAI",
    family: "GPT 家族（ChatGPT）",
    models: [
      { name: "GPT-6.3 Astra", role: "最強，12 月新出，付費版可用", lo: 39, hi: 61 },
      { name: "GPT-6.2 Sol", role: "主力，付費版的日常對話", lo: 36, hi: 54 },
      { name: "GPT-6 Luna", role: "輕量、快，免費版用這個", lo: 9, hi: 24, free: true },
    ],
    note: "免費版和付費版差最多。Luna 不會的題目，將近八成會硬給答案。",
  },
  {
    who: "Anthropic",
    family: "Claude 家族",
    models: [
      { name: "Claude Opus 5.6", role: "12 月 21 日新出，付費版可用", lo: 59, hi: 65 },
      { name: "Claude Fable 5.2", role: "最貴，付費版也有額度限制", lo: 51, hi: 62 },
      { name: "Claude Sonnet 5.6", role: "12 月 21 日新出，免費版預設", lo: 46, hi: 59, free: true },
      { name: "Claude Haiku 5.5", role: "最輕最快，免費版可用", lo: 17, hi: 34, free: true },
    ],
    note: "Opus 想最少也有 59 分；不會時，三題仍硬答一題。",
  },
  {
    who: "Google",
    family: "Gemini 家族",
    models: [
      { name: "Gemini 4 Neon", role: "中階以上方案可用", lo: 39, hi: 59 },
      { name: "Gemini 4 Carbon", role: "最高階方案用得最多", lo: 50, hi: 55 },
      { name: "Gemini Helium", role: "12 月 18 日新出，免費版自動選用", lo: 21, hi: 55, free: true },
      { name: "Gemini 4 Hydrogen", role: "輕量，免費版自動選用", lo: 22, hi: 50, free: true },
    ],
    note: "三家裡最會說「不知道」：不會時硬答的比例，四個模型都不到兩成。",
  },
];

/**
 * 三家最強模型的能力指數，隨時間變化。依 Artificial Analysis Progress Index v1 的圖描繪，數值是約略值。
 * 2026-12-22 更新：公開頁現在只給 2026 年 9 月以後的資料，所以 47–49 月是新讀的值，46 月以前沿用 11 月描的圖。
 * 每點：[距 2022 年 11 月的月數, 指數]
 */
export const aiProgress: { who: string; color: string; pts: [number, number][] }[] = [
  {
    who: "OpenAI",
    color: "#2a2420",
    pts: [[0, 125], [3, 140], [12, 160], [18, 163], [21, 170], [22, 227], [25, 229], [29, 258], [33, 270], [35, 276], [38, 276], [39, 295], [40, 301], [41, 313], [42, 321], [45, 332], [46, 350], [48, 355], [49, 369]],
  },
  {
    who: "Anthropic",
    color: "#c8664a",
    pts: [[4, 100], [8, 128], [15, 151], [19, 159], [23, 169], [28, 210], [30, 238], [33, 242], [35, 262], [36, 283], [39, 296], [42, 313], [43, 318], [44, 330], [45, 335], [46, 340], [47, 349], [48, 366], [49, 367]],
  },
  {
    who: "Google",
    color: "#2f8f6b",
    pts: [[13, 103], [18, 150], [22, 172], [25, 174], [27, 188], [28, 245], [36, 291], [39, 296], [42, 305], [45, 317], [46, 320], [47, 353], [48, 359]],
  },
];

/**
 * AA-Omniscience v1.1（artificialanalysis.ai，2026-12-22，各模型推理強度最高的那一檔）。
 * 答對率：全部題目答對的比例。亂編率（Hallucination Rate）：沒答對的題目裡，硬給錯答案、而不是說不知道的比例。
 * [家族, 模型, 答對率, 亂編率]
 */
export const aiHalluc: [string, string, number, number][] = [
  ["Anthropic", "Claude Opus 5.6", 76.2, 31.0],
  ["Anthropic", "Claude Fable 5.2", 79.1, 59.3],
  ["Anthropic", "Claude Sonnet 5.6", 71.6, 34.6],
  ["Anthropic", "Claude Haiku 5.5", 34.7, 34.2],
  ["OpenAI", "GPT-6.3 Astra", 65.4, 64.0],
  ["OpenAI", "GPT-6.2 Sol", 61.6, 55.4],
  ["OpenAI", "GPT-6 Luna", 39.6, 79.3],
  ["Google", "Gemini 4 Neon", 60.5, 14.4],
  ["Google", "Gemini 4 Carbon", 58.3, 11.4],
  ["Google", "Gemini Helium", 55.9, 18.1],
  ["Google", "Gemini 4 Hydrogen", 50.5, 8.5],
];


/**
 * Healthcare & Medical Index（artificialanalysis.ai，2026-12-22）。
 * 合成 5 項測驗：AA-Omniscience v1.1、AA-Briefcase v1.1、MLCR-AA、AutomationBench-AA v1.5、HLE-Diamond。
 * 同一批模型，換一份考卷，排名就變。[模型, 公司, 醫療分數, 綜合分數]
 */
export const aiHealth: [string, string, number, number][] = [
  ["Claude Opus 5.6", "Anthropic", 70, 65],
  ["Claude Fable 5.2", "Anthropic", 66, 62],
  ["Claude Sonnet 5.6", "Anthropic", 63, 59],
  ["Gemini 4 Neon", "Google", 62, 59],
  ["Gemini Helium", "Google", 59, 55],
  ["GPT-6.3 Astra", "OpenAI", 58, 61],
  ["Gemini 4 Carbon", "Google", 55, 55],
  ["GPT-6.2 Sol", "OpenAI", 53, 54],
  ["Muse Wonder Full", "Meta", 50, 46],
  ["Kimi K3.1 Pro", "Moonshot", 49, 43],
  ["Qwen4 Max", "阿里巴巴", 47, 39],
  ["Grok 4.7", "xAI", 46, 34],
  ["Muse Wonder", "Meta", 46, 40],
  ["DeepSeek V4.1 Flash", "DeepSeek", 43, 38],
  ["GLM-5.4", "智譜", 42, 37],
];

/**
 * Strategy & Ops Index（artificialanalysis.ai，2026-12-22）：營運、行政、客服、資料整理這類辦公室工作。
 * 合成 4 項測驗：AutomationBench-AA v1.5（35%）、AA-Briefcase v1.1（30%）、AA-Omniscience v1.1（30%）、GDP.pdf v1.1（5%）。
 * [模型, 公司, 工作分數, 綜合分數]
 */
export const aiWork: [string, string, number, number][] = [
  ["Claude Opus 5.6", "Anthropic", 74, 65],
  ["Claude Fable 5.2", "Anthropic", 71, 62],
  ["Claude Sonnet 5.6", "Anthropic", 68, 59],
  ["Gemini 4 Neon", "Google", 68, 59],
  ["Gemini Helium", "Google", 66, 55],
  ["GPT-6.3 Astra", "OpenAI", 65, 61],
  ["Gemini 4 Carbon", "Google", 62, 55],
  ["GPT-6.2 Sol", "OpenAI", 59, 54],
  ["Kimi K3.1 Pro", "Moonshot", 58, 43],
  ["Grok 4.7", "xAI", 58, 34],
  ["Qwen4 Max", "阿里巴巴", 58, 39],
  ["Muse Wonder Full", "Meta", 56, 46],
  ["DeepSeek V4.1 Flash", "DeepSeek", 55, 38],
  ["Muse Wonder", "Meta", 50, 40],
  ["GLM-5.4", "智譜", 50, 37],
];

/** 同一個月，兩個榜，兩個第一名。[榜, 量的是什麼, 第一名] */
export const aiBoards: [string, string, string][] = [
  ["真人盲測投票", "人覺得哪個回答比較好", "OpenAI"],
  ["綜合考試分數", "一組固定題目考幾分", "Anthropic"],
];
/** 投票榜的第一名是哪一天查的。arena.ai 擋自動讀取，用瀏覽器或搜尋確認。 */
export const aiVoteAsOf = "2026 年 12 月 21 日";
export const aiBoardQuestions = ["量的是什麼？", "誰量的？", "什麼時候量的？"];
