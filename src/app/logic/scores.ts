import type { Celebrity } from "../data/celebrities";

export type CompatibilityType = "star-star";

export type CompatibilityPoint = {
  icon: string;
  title: string;
  description: string;
};

export type CompatibilityResultData = {
  score: number; // 65..99
  grade: "S" | "A" | "B" | "C" | "D";
  summary: string;
  breakdown: { label: string; points: number; note?: string }[];
  chemistryPoints: CompatibilityPoint[];
  cautionPoints: CompatibilityPoint[];
  advice: string;
};

export type CelebrityFortuneData = {
  overall: number; // 65..99
  love: number; // 65..99
  career: number; // 65..99
  health: number; // 65..99
  wealth: number; // 65..99
  summary: string;
  breakdown: { label: string; points: number; note?: string }[];
  details: { title: string; score: number; content: string }[];
  luckyItem: string;
  luckyNumber: number;
};

function fnv1a32(input: string): number {
  // 32-bit FNV-1a (deterministic, fast, good enough for UI scoring)
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    // hash *= 16777619 (use shifts for 32-bit overflow behavior)
    hash = (hash + (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24)) >>> 0;
  }
  return hash >>> 0;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function score65to99(seed: string): number {
  const h = fnv1a32(seed);
  return 65 + (h % 35); // 65..99
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

function localDateKey(d = new Date()): string {
  // YYYY-MM-DD in local time (so "오늘의 운세"가 사용자 체감 날짜와 일치)
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function gradeFromScore(score: number): CompatibilityResultData["grade"] {
  if (score >= 92) return "S";
  if (score >= 85) return "A";
  if (score >= 78) return "B";
  if (score >= 70) return "C";
  return "D";
}

function parseMonth(birthDate?: string): number | null {
  if (!birthDate) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!m) return null;
  const mm = Number(m[2]);
  if (!Number.isFinite(mm) || mm < 1 || mm > 12) return null;
  return mm;
}

function seasonOfMonth(month: number): "spring" | "summer" | "autumn" | "winter" {
  if ([3, 4, 5].includes(month)) return "spring";
  if ([6, 7, 8].includes(month)) return "summer";
  if ([9, 10, 11].includes(month)) return "autumn";
  return "winter";
}

function monthDistance(a: number, b: number): number {
  const d = Math.abs(a - b);
  return Math.min(d, 12 - d);
}

function typeSynergy(a?: Celebrity["type"] | null, b?: Celebrity["type"] | null): { points: number; note: string } {
  if (!a || !b) return { points: 4, note: "유형 정보가 일부 없어 기본 가중치 적용" };
  if (a === b) return { points: 8, note: "같은 유형이라 생활/일정 리듬이 맞는 편" };
  const key = `${a}|${b}`;
  const table: Record<string, { points: number; note: string }> = {
    "아이돌|배우": { points: 7, note: "서로 다른 무대/현장 에너지가 시너지를 내기 쉬움" },
    "배우|아이돌": { points: 7, note: "서로 다른 무대/현장 에너지가 시너지를 내기 쉬움" },
    "아이돌|예능인": { points: 7, note: "대중 소통 에너지의 결이 비슷함" },
    "예능인|아이돌": { points: 7, note: "대중 소통 에너지의 결이 비슷함" },
    "배우|예능인": { points: 6, note: "관계/대화의 흐름이 자연스럽게 이어지기 쉬움" },
    "예능인|배우": { points: 6, note: "관계/대화의 흐름이 자연스럽게 이어지기 쉬움" },
    "솔로|아이돌": { points: 6, note: "개인 성향 + 팀 경험의 균형이 보완적으로 작동" },
    "아이돌|솔로": { points: 6, note: "개인 성향 + 팀 경험의 균형이 보완적으로 작동" },
    "솔로|배우": { points: 6, note: "몰입/표현 성향이 겹쳐 감정선이 잘 맞을 수 있음" },
    "배우|솔로": { points: 6, note: "몰입/표현 성향이 겹쳐 감정선이 잘 맞을 수 있음" },
  };
  return table[key] ?? { points: 5, note: "유형 조합이 무난한 편" };
}

function popularityBonus(p?: number): number {
  if (!p) return 4;
  // 0..100 -> 0..10 (min 0, max 10)
  return clamp(Math.round(p / 10), 0, 10);
}

export function buildCompatibilityResult(params: {
  type: CompatibilityType;
  star1?: Celebrity | null;
  star2?: Celebrity | null;
}): CompatibilityResultData {
  const { type, star1, star2 } = params;

  const seedBase =
    `compat|star-star|${star1?.id ?? "x"}|${star2?.id ?? "y"}|${star1?.birthDate ?? ""}|${star2?.birthDate ?? ""}|${star1?.type ?? ""}|${star2?.type ?? ""}|${star1?.gender ?? ""}|${star2?.gender ?? ""}`;

  const h = fnv1a32(seedBase);
  const base = 65;

  const aMonth = parseMonth(star1?.birthDate);
  const bMonth = parseMonth(star2?.birthDate);
  const monthPoints = (() => {
    if (!aMonth || !bMonth) return { points: 3, note: "생일 정보가 일부 없어 기본 가중치 적용" };
    const dist = monthDistance(aMonth, bMonth); // 0..6
    const sameSeason = seasonOfMonth(aMonth) === seasonOfMonth(bMonth);
    // 가까울수록 점수, 같은 계절이면 추가
    const pts = clamp(6 - dist, 0, 6) + (sameSeason ? 2 : 0); // 0..8
    const note = dist === 0 ? "생일 달이 같아 에너지 결이 비슷한 편" : sameSeason ? "계절 성향이 비슷해 흐름이 잘 맞는 편" : "서로 다른 성향이 보완적으로 작동 가능";
    return { points: pts, note };
  })();

  const aType = star1?.type;
  const bType = star2?.type;
  const typePoints = typeSynergy(aType, bType);

  const genderPoints = (() => {
    if (!star1?.gender || !star2?.gender) return { points: 2, note: "성별 정보가 일부 없어 기본 가중치 적용" };
    if (star1.gender !== star2.gender) return { points: 3, note: "서로 다른 결이라 자극과 균형이 생기기 쉬움" };
    return { points: 2, note: "비슷한 결이라 안정감이 생기기 쉬움" };
  })();

  const popPoints = (() => {
    const avg = Math.round(((star1?.popularity ?? 0) + (star2?.popularity ?? 0)) / 2);
    const pts = popularityBonus(avg); // 0..10
    return { points: pts, note: "대중성/노출 빈도가 높을수록 상호작용 기회가 많다는 가정" };
  })();

  const vibePoints = (() => {
    // 0..6: 같은 조합이라도 약간의 개성 차이를 주는 결정론적 “텍스처”
    const pts = (h >>> 2) % 7;
    return { points: pts, note: "개성 보정(동일 입력이면 항상 동일)" };
  })();

  const total = clamp(base + monthPoints.points + typePoints.points + genderPoints.points + popPoints.points + vibePoints.points, 65, 99);
  const grade = gradeFromScore(total);

  const nameA = star1?.name || "첫 번째 스타";
  const nameB = star2?.name || "두 번째 스타";

  const summaryTemplates = [
    `${nameA}님과 ${nameB}님은 서로의 강점을 끌어올리며 자연스럽게 호흡이 맞는 조합이에요.`,
    `${nameA}님과 ${nameB}님은 텐션과 리듬이 비슷해서 함께 있을수록 케미가 더 살아나는 타입입니다.`,
    `${nameA}님과 ${nameB}님은 역할 분담이 잘 되는 조합이에요. 한쪽이 밀면 한쪽이 받쳐주는 흐름이 강합니다.`,
    `${nameA}님과 ${nameB}님은 끌림이 분명한 조합이지만, 감정 표현 방식의 차이가 포인트가 될 수 있어요.`,
    `${nameA}님과 ${nameB}님은 안정감이 강한 편이에요. 천천히 맞춰가면 오래 가는 타입입니다.`,
  ];

  const chemistryPool: CompatibilityPoint[] = [
    { icon: "💖", title: "감성 교류", description: "감정의 결을 읽고 공감하는 속도가 빠릅니다" },
    { icon: "✨", title: "시너지", description: "함께 있을 때 에너지와 몰입도가 올라가요" },
    { icon: "🎯", title: "목표 정렬", description: "원하는 방향이 비슷해 갈등이 줄어듭니다" },
    { icon: "🧩", title: "상호 보완", description: "부족한 부분을 자연스럽게 채워주는 조합이에요" },
    { icon: "🗣️", title: "대화 텐션", description: "대화의 리듬이 맞아 즐겁게 이어집니다" },
    { icon: "🔥", title: "끌림", description: "초반부터 호기심과 설렘이 강하게 생겨요" },
  ];

  const cautionPool: CompatibilityPoint[] = [
    { icon: "⚠️", title: "소통 스타일", description: "말투/표현이 달라 오해가 생길 수 있어요" },
    { icon: "💭", title: "속도 차이", description: "관계 진척 속도에 온도 차가 날 수 있습니다" },
    { icon: "🧊", title: "감정 처리", description: "서운함을 쌓아두면 한 번에 터질 수 있어요" },
    { icon: "📅", title: "타이밍", description: "바쁠 때는 연락/약속이 엇갈리기 쉬워요" },
    { icon: "🎭", title: "기대치", description: "상대에게 원하는 기준이 다를 수 있습니다" },
  ];

  const chemistryPoints = [
    pick(chemistryPool, h),
    pick(chemistryPool, (h >>> 5) + 7),
    pick(chemistryPool, (h >>> 11) + 13),
  ].filter((p, idx, arr) => arr.findIndex((x) => x.title === p.title) === idx);

  while (chemistryPoints.length < 3) chemistryPoints.push(pick(chemistryPool, chemistryPoints.length + h));

  const cautionCount = total >= 90 ? 1 : 2;
  const cautionPoints = [pick(cautionPool, h >>> 3), pick(cautionPool, h >>> 9)]
    .filter((p, idx, arr) => arr.findIndex((x) => x.title === p.title) === idx)
    .slice(0, cautionCount);

  const adviceByBand =
    total >= 90
      ? "좋은 흐름이 이미 잡혀 있어요. 작은 약속을 지키고, 칭찬을 자주 하면 케미가 더 단단해집니다."
      : total >= 80
        ? "서로의 방식이 다른 지점을 ‘틀림’이 아니라 ‘취향’으로 바라보면 훨씬 편해집니다. 대화를 미루지 마세요."
        : total >= 70
          ? "같은 상황에서도 해석이 달라질 수 있어요. 감정이 올라오기 전에 사실/감정/요청을 분리해서 말해보세요."
          : "가까워질수록 사소한 오해가 커질 수 있어요. 속도를 늦추고, 상대의 기준을 먼저 확인하는 대화가 필요합니다.";

  return {
    score: total,
    grade,
    summary: pick(summaryTemplates, h),
    breakdown: [
      { label: "기본 점수", points: base, note: "최소 65점 보장" },
      { label: "생일/계절 궁합", points: monthPoints.points, note: monthPoints.note },
      { label: "유형 시너지", points: typePoints.points, note: typePoints.note },
      { label: "조합 특성", points: genderPoints.points, note: genderPoints.note },
      { label: "대중성 가중치", points: popPoints.points, note: popPoints.note },
      { label: "개성 보정", points: vibePoints.points, note: vibePoints.note },
    ],
    chemistryPoints,
    cautionPoints,
    advice: adviceByBand,
  };
}

export function buildCelebrityFortune(celebrity: Celebrity, date = new Date()): CelebrityFortuneData {
  const dateKey = localDateKey(date);
  const seed = `fortune|${dateKey}|celebrity|${celebrity.id}|${celebrity.birthDate}|${celebrity.type}|${celebrity.gender}|${celebrity.popularity ?? ""}`;
  const h = fnv1a32(seed);

  const base = 65;
  const pop = popularityBonus(celebrity.popularity); // 0..10
  const month = parseMonth(celebrity.birthDate);
  const seasonPts = month ? (seasonOfMonth(month) === "spring" ? 6 : seasonOfMonth(month) === "summer" ? 5 : seasonOfMonth(month) === "autumn" ? 4 : 3) : 4; // 3..6
  const dailySwing = (h >>> 4) % 14; // 0..13
  const overall = clamp(base + pop + seasonPts + dailySwing, 65, 99);

  const delta = (shift: number) => ((h >>> shift) % 11) - 5; // -5..+5
  const love = clamp(overall + delta(3), 65, 99);
  const career = clamp(overall + delta(9), 65, 99);
  const wealth = clamp(overall + delta(15), 65, 99);
  const health = clamp(overall + delta(21), 65, 99);

  const vibe =
    overall >= 90 ? "최상" : overall >= 82 ? "상승" : overall >= 74 ? "무난" : "주의";

  const summaryTemplates = [
    `${celebrity.name}님의 오늘은 ${vibe} 흐름이에요. 결정은 빠르게, 마무리는 꼼꼼하게 하면 운이 따라줍니다.`,
    `${celebrity.name}님에게 오늘은 “타이밍”이 핵심입니다. 먼저 움직인 쪽이 기회를 가져가요.`,
    `오늘의 ${celebrity.name}님은 말 한마디가 분위기를 바꾸는 날이에요. 솔직함 + 배려가 포인트입니다.`,
    `${celebrity.name}님은 오늘 컨디션 관리가 성과로 이어져요. 리듬을 지키면 운이 안정됩니다.`,
    `오늘의 ${celebrity.name}님은 새로운 제안에 강합니다. 다만 조건 확인을 한 번 더 해보세요.`,
  ];

  const detail = (title: string, score: number) => {
    const bands = [
      { min: 90, msg: "매우 강합니다. 주도권을 잡아도 좋아요." },
      { min: 80, msg: "좋은 편입니다. 작은 선택이 결과를 키웁니다." },
      { min: 70, msg: "무난합니다. 기본을 지키면 안정적으로 흘러가요." },
      { min: 65, msg: "예민해질 수 있어요. 무리한 선택은 피하는 게 좋아요." },
    ];
    const band = bands.find((b) => score >= b.min) || bands[bands.length - 1];
    return { title, score, content: band.msg };
  };

  const luckyItems = [
    "보라색 키링",
    "은색 액세서리",
    "따뜻한 음료",
    "작은 노트",
    "화이트 티셔츠",
    "향이 좋은 핸드크림",
    "파란색 볼펜",
  ];

  const luckyNumber = 1 + (h % 9); // 1..9

  return {
    overall,
    love,
    career,
    health,
    wealth,
    summary: pick(summaryTemplates, h),
    breakdown: [
      { label: "기본 점수", points: base, note: "최소 65점 보장" },
      { label: "대중성 가중치", points: pop, note: "노출/활동성이 높을수록 기회 요인이 크다는 가정" },
      { label: "생일 계절 가중치", points: seasonPts, note: month ? `생일 월(${month}월) 기준 계절 성향 반영` : "생일 정보가 불명확해 기본 가중치 적용" },
      { label: "오늘의 흐름(일간 변동)", points: dailySwing, note: "날짜 기준으로 매일 달라지는 결정론적 변동" },
    ],
    details: [
      detail("종합운", overall),
      detail("애정운", love),
      detail("직업운", career),
      detail("건강운", health),
      detail("금전운", wealth),
    ],
    luckyItem: pick(luckyItems, h >>> 7),
    luckyNumber,
  };
}

