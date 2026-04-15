export interface TarotCard {
  id: number;
  name: string;
  nameKr: string;
  upright: string;
  reversed: string;
  category: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
}

export const TAROT_CARDS: TarotCard[] = [
  // Major Arcana (0-21)
  {
    id: 0,
    name: 'The Fool',
    nameKr: '바보',
    upright: '새로운 시작, 순수함, 모험, 자유, 순진함',
    reversed: '무모함, 경솔함, 준비 부족, 위험한 선택',
    category: 'major'
  },
  {
    id: 1,
    name: 'The Magician',
    nameKr: '마법사',
    upright: '창조력, 의지력, 집중, 능력, 잠재력의 발현',
    reversed: '조작, 속임수, 능력 낭비, 집중력 부족',
    category: 'major'
  },
  {
    id: 2,
    name: 'The High Priestess',
    nameKr: '여사제',
    upright: '직관, 무의식, 신비, 내면의 지혜, 비밀',
    reversed: '비밀의 폭로, 직관 무시, 내면의 혼란',
    category: 'major'
  },
  {
    id: 3,
    name: 'The Empress',
    nameKr: '여황제',
    upright: '풍요, 모성, 자연, 창조성, 아름다움',
    reversed: '과잉보호, 의존, 창의성 결여, 소홀함',
    category: 'major'
  },
  {
    id: 4,
    name: 'The Emperor',
    nameKr: '황제',
    upright: '권위, 안정, 구조, 리더십, 아버지의 역할',
    reversed: '독재, 경직성, 통제 과잉, 권위 남용',
    category: 'major'
  },
  {
    id: 5,
    name: 'The Hierophant',
    nameKr: '교황',
    upright: '전통, 가르침, 영적 지도, 관습, 제도',
    reversed: '규칙 위반, 독창성, 전통에 대한 반항',
    category: 'major'
  },
  {
    id: 6,
    name: 'The Lovers',
    nameKr: '연인',
    upright: '사랑, 조화, 관계, 선택, 가치관의 일치',
    reversed: '불화, 불균형, 잘못된 선택, 관계 문제',
    category: 'major'
  },
  {
    id: 7,
    name: 'The Chariot',
    nameKr: '전차',
    upright: '의지, 승리, 결단력, 통제, 전진',
    reversed: '통제 불능, 방향 상실, 좌절, 공격성',
    category: 'major'
  },
  {
    id: 8,
    name: 'Strength',
    nameKr: '힘',
    upright: '용기, 인내, 자제력, 온화한 힘, 극복',
    reversed: '자신감 부족, 의심, 충동성, 나약함',
    category: 'major'
  },
  {
    id: 9,
    name: 'The Hermit',
    nameKr: '은둔자',
    upright: '성찰, 고독, 내면 탐구, 지혜, 명상',
    reversed: '고립, 외로움, 내면 회피, 조언 거부',
    category: 'major'
  },
  {
    id: 10,
    name: 'Wheel of Fortune',
    nameKr: '운명의 수레바퀴',
    upright: '변화, 운명, 기회, 순환, 행운',
    reversed: '불운, 저항, 정체, 통제 불가한 변화',
    category: 'major'
  },
  {
    id: 11,
    name: 'Justice',
    nameKr: '정의',
    upright: '공정, 진실, 균형, 책임, 결과',
    reversed: '불공정, 편견, 책임 회피, 불균형',
    category: 'major'
  },
  {
    id: 12,
    name: 'The Hanged Man',
    nameKr: '매달린 사람',
    upright: '희생, 새로운 관점, 멈춤, 항복, 깨달음',
    reversed: '지연, 저항, 헛된 희생, 관점 고수',
    category: 'major'
  },
  {
    id: 13,
    name: 'Death',
    nameKr: '죽음',
    upright: '변화, 끝과 시작, 전환, 해방, 재탄생',
    reversed: '변화 저항, 정체, 끝맺음의 어려움',
    category: 'major'
  },
  {
    id: 14,
    name: 'Temperance',
    nameKr: '절제',
    upright: '균형, 조화, 절제, 인내, 중용',
    reversed: '불균형, 과잉, 조급함, 극단',
    category: 'major'
  },
  {
    id: 15,
    name: 'The Devil',
    nameKr: '악마',
    upright: '속박, 집착, 유혹, 물질주의, 탐닉',
    reversed: '해방, 자유, 깨달음, 유혹 극복',
    category: 'major'
  },
  {
    id: 16,
    name: 'The Tower',
    nameKr: '탑',
    upright: '파괴, 급격한 변화, 깨달음, 혼란, 해체',
    reversed: '재난 회피, 변화 지연, 내부 붕괴',
    category: 'major'
  },
  {
    id: 17,
    name: 'The Star',
    nameKr: '별',
    upright: '희망, 영감, 평온, 재생, 낙관',
    reversed: '실망, 희망 상실, 신념 부족, 비관',
    category: 'major'
  },
  {
    id: 18,
    name: 'The Moon',
    nameKr: '달',
    upright: '환상, 불안, 무의식, 직관, 혼란',
    reversed: '두려움 해소, 진실 발견, 명확성',
    category: 'major'
  },
  {
    id: 19,
    name: 'The Sun',
    nameKr: '태양',
    upright: '기쁨, 성공, 긍정, 활력, 명확성',
    reversed: '우울, 실패, 과도한 낙관, 기쁨 지연',
    category: 'major'
  },
  {
    id: 20,
    name: 'Judgement',
    nameKr: '심판',
    upright: '각성, 재생, 평가, 결단, 용서',
    reversed: '후회, 자기 의심, 판단 회피, 책임 부인',
    category: 'major'
  },
  {
    id: 21,
    name: 'The World',
    nameKr: '세계',
    upright: '완성, 성취, 통합, 여행, 성공',
    reversed: '미완성, 지연, 제한, 성취감 부족',
    category: 'major'
  },
  // Minor Arcana - Wands (지팡이)
  { id: 22, name: 'Ace of Wands', nameKr: '지팡이 에이스', upright: '새로운 시작, 영감, 창의력', reversed: '지연, 좌절, 방향 상실', category: 'minor', suit: 'wands' },
  { id: 23, name: 'Two of Wands', nameKr: '지팡이 2', upright: '계획, 미래 전망, 결정', reversed: '우유부단, 두려움', category: 'minor', suit: 'wands' },
  { id: 24, name: 'Three of Wands', nameKr: '지팡이 3', upright: '확장, 진전, 기회', reversed: '장애물, 지연', category: 'minor', suit: 'wands' },
  { id: 25, name: 'Four of Wands', nameKr: '지팡이 4', upright: '축하, 조화, 안정', reversed: '불안정, 갈등', category: 'minor', suit: 'wands' },
  { id: 26, name: 'Five of Wands', nameKr: '지팡이 5', upright: '경쟁, 갈등, 도전', reversed: '회피, 긴장 완화', category: 'minor', suit: 'wands' },
  { id: 27, name: 'Six of Wands', nameKr: '지팡이 6', upright: '승리, 인정, 성공', reversed: '실패, 자만심', category: 'minor', suit: 'wands' },
  { id: 28, name: 'Seven of Wands', nameKr: '지팡이 7', upright: '방어, 용기, 인내', reversed: '압도당함, 포기', category: 'minor', suit: 'wands' },
  { id: 29, name: 'Eight of Wands', nameKr: '지팡이 8', upright: '속도, 행동, 여행', reversed: '지연, 좌절', category: 'minor', suit: 'wands' },
  { id: 30, name: 'Nine of Wands', nameKr: '지팡이 9', upright: '회복력, 끈기, 경계', reversed: '탈진, 편집증', category: 'minor', suit: 'wands' },
  { id: 31, name: 'Ten of Wands', nameKr: '지팡이 10', upright: '부담, 책임, 과로', reversed: '해방, 위임', category: 'minor', suit: 'wands' },
  { id: 32, name: 'Page of Wands', nameKr: '지팡이 시종', upright: '열정, 탐험, 소식', reversed: '충동, 미숙함', category: 'minor', suit: 'wands' },
  { id: 33, name: 'Knight of Wands', nameKr: '지팡이 기사', upright: '모험, 에너지, 열정', reversed: '무모함, 조급함', category: 'minor', suit: 'wands' },
  { id: 34, name: 'Queen of Wands', nameKr: '지팡이 여왕', upright: '자신감, 독립, 카리스마', reversed: '질투, 이기심', category: 'minor', suit: 'wands' },
  { id: 35, name: 'King of Wands', nameKr: '지팡이 왕', upright: '리더십, 비전, 기업가 정신', reversed: '독재, 오만', category: 'minor', suit: 'wands' },
  // Minor Arcana - Cups (컵)
  { id: 36, name: 'Ace of Cups', nameKr: '컵 에이스', upright: '사랑, 새로운 감정, 직관', reversed: '감정 억압, 실망', category: 'minor', suit: 'cups' },
  { id: 37, name: 'Two of Cups', nameKr: '컵 2', upright: '파트너십, 화합, 사랑', reversed: '불균형, 긴장', category: 'minor', suit: 'cups' },
  { id: 38, name: 'Three of Cups', nameKr: '컵 3', upright: '축하, 우정, 공동체', reversed: '과잉, 고독', category: 'minor', suit: 'cups' },
  { id: 39, name: 'Four of Cups', nameKr: '컵 4', upright: '명상, 재평가, 무관심', reversed: '각성, 새로운 기회', category: 'minor', suit: 'cups' },
  { id: 40, name: 'Five of Cups', nameKr: '컵 5', upright: '상실, 슬픔, 후회', reversed: '용서, 앞으로 나아감', category: 'minor', suit: 'cups' },
  { id: 41, name: 'Six of Cups', nameKr: '컵 6', upright: '향수, 기억, 순수함', reversed: '과거 집착', category: 'minor', suit: 'cups' },
  { id: 42, name: 'Seven of Cups', nameKr: '컵 7', upright: '환상, 선택, 상상', reversed: '현실 직시, 결정', category: 'minor', suit: 'cups' },
  { id: 43, name: 'Eight of Cups', nameKr: '컵 8', upright: '떠남, 탐색, 포기', reversed: '회피, 두려움', category: 'minor', suit: 'cups' },
  { id: 44, name: 'Nine of Cups', nameKr: '컵 9', upright: '만족, 행복, 소원 성취', reversed: '탐욕, 허영', category: 'minor', suit: 'cups' },
  { id: 45, name: 'Ten of Cups', nameKr: '컵 10', upright: '행복, 조화, 가족', reversed: '불화, 가치관 차이', category: 'minor', suit: 'cups' },
  { id: 46, name: 'Page of Cups', nameKr: '컵 시종', upright: '감수성, 직관, 소식', reversed: '감정적 미숙함', category: 'minor', suit: 'cups' },
  { id: 47, name: 'Knight of Cups', nameKr: '컵 기사', upright: '낭만, 매력, 이상주의', reversed: '현실 도피, 변덕', category: 'minor', suit: 'cups' },
  { id: 48, name: 'Queen of Cups', nameKr: '컵 여왕', upright: '공감, 직관, 양육', reversed: '의존, 감정 과잉', category: 'minor', suit: 'cups' },
  { id: 49, name: 'King of Cups', nameKr: '컵 왕', upright: '감정 조절, 외교, 균형', reversed: '감정 억압, 냉담', category: 'minor', suit: 'cups' },
  // Minor Arcana - Swords (검)
  { id: 50, name: 'Ace of Swords', nameKr: '검 에이스', upright: '명확성, 진실, 돌파구', reversed: '혼란, 무질서', category: 'minor', suit: 'swords' },
  { id: 51, name: 'Two of Swords', nameKr: '검 2', upright: '결정 보류, 균형, 교착 상태', reversed: '결정, 진실 직면', category: 'minor', suit: 'swords' },
  { id: 52, name: 'Three of Swords', nameKr: '검 3', upright: '상처, 슬픔, 배신', reversed: '치유, 용서', category: 'minor', suit: 'swords' },
  { id: 53, name: 'Four of Swords', nameKr: '검 4', upright: '휴식, 회복, 명상', reversed: '탈진, 불안', category: 'minor', suit: 'swords' },
  { id: 54, name: 'Five of Swords', nameKr: '검 5', upright: '갈등, 패배, 불명예', reversed: '화해, 사과', category: 'minor', suit: 'swords' },
  { id: 55, name: 'Six of Swords', nameKr: '검 6', upright: '전환, 이동, 치유', reversed: '정체, 저항', category: 'minor', suit: 'swords' },
  { id: 56, name: 'Seven of Swords', nameKr: '검 7', upright: '전략, 기만, 도피', reversed: '양심, 정직', category: 'minor', suit: 'swords' },
  { id: 57, name: 'Eight of Swords', nameKr: '검 8', upright: '속박, 제한, 두려움', reversed: '해방, 자유', category: 'minor', suit: 'swords' },
  { id: 58, name: 'Nine of Swords', nameKr: '검 9', upright: '불안, 걱정, 악몽', reversed: '희망, 회복', category: 'minor', suit: 'swords' },
  { id: 59, name: 'Ten of Swords', nameKr: '검 10', upright: '끝, 배신, 상실', reversed: '회복, 재기', category: 'minor', suit: 'swords' },
  { id: 60, name: 'Page of Swords', nameKr: '검 시종', upright: '호기심, 경계, 소식', reversed: '속임수, 감시', category: 'minor', suit: 'swords' },
  { id: 61, name: 'Knight of Swords', nameKr: '검 기사', upright: '행동, 충동, 결단', reversed: '무모함, 공격성', category: 'minor', suit: 'swords' },
  { id: 62, name: 'Queen of Swords', nameKr: '검 여왕', upright: '지성, 독립, 명확함', reversed: '냉담, 비판적', category: 'minor', suit: 'swords' },
  { id: 63, name: 'King of Swords', nameKr: '검 왕', upright: '권위, 진실, 명확한 사고', reversed: '잔인함, 독재', category: 'minor', suit: 'swords' },
  // Minor Arcana - Pentacles (펜타클)
  { id: 64, name: 'Ace of Pentacles', nameKr: '펜타클 에이스', upright: '새로운 기회, 풍요, 번영', reversed: '기회 상실, 탐욕', category: 'minor', suit: 'pentacles' },
  { id: 65, name: 'Two of Pentacles', nameKr: '펜타클 2', upright: '균형, 적응, 우선순위', reversed: '불균형, 과부하', category: 'minor', suit: 'pentacles' },
  { id: 66, name: 'Three of Pentacles', nameKr: '펜타클 3', upright: '협력, 팀워크, 학습', reversed: '비협조, 미숙함', category: 'minor', suit: 'pentacles' },
  { id: 67, name: 'Four of Pentacles', nameKr: '펜타클 4', upright: '안정, 소유, 통제', reversed: '집착, 인색함', category: 'minor', suit: 'pentacles' },
  { id: 68, name: 'Five of Pentacles', nameKr: '펜타클 5', upright: '궁핍, 고난, 걱정', reversed: '회복, 개선', category: 'minor', suit: 'pentacles' },
  { id: 69, name: 'Six of Pentacles', nameKr: '펜타클 6', upright: '관대함, 나눔, 균형', reversed: '빚, 불공정', category: 'minor', suit: 'pentacles' },
  { id: 70, name: 'Seven of Pentacles', nameKr: '펜타클 7', upright: '인내, 투자, 보상', reversed: '조급함, 실망', category: 'minor', suit: 'pentacles' },
  { id: 71, name: 'Eight of Pentacles', nameKr: '펜타클 8', upright: '기술, 노력, 숙련', reversed: '완벽주의, 지루함', category: 'minor', suit: 'pentacles' },
  { id: 72, name: 'Nine of Pentacles', nameKr: '펜타클 9', upright: '풍요, 독립, 성취', reversed: '과시, 재정 손실', category: 'minor', suit: 'pentacles' },
  { id: 73, name: 'Ten of Pentacles', nameKr: '펜타클 10', upright: '부, 유산, 가족', reversed: '재정 손실, 불화', category: 'minor', suit: 'pentacles' },
  { id: 74, name: 'Page of Pentacles', nameKr: '펜타클 시종', upright: '야망, 근면, 계획', reversed: '미루기, 비현실적', category: 'minor', suit: 'pentacles' },
  { id: 75, name: 'Knight of Pentacles', nameKr: '펜타클 기사', upright: '책임감, 신뢰, 근면', reversed: '게으름, 정체', category: 'minor', suit: 'pentacles' },
  { id: 76, name: 'Queen of Pentacles', nameKr: '펜타클 여왕', upright: '실용성, 양육, 풍요', reversed: '탐욕, 의존', category: 'minor', suit: 'pentacles' },
  { id: 77, name: 'King of Pentacles', nameKr: '펜타클 왕', upright: '성공, 풍요, 리더십', reversed: '탐욕, 완고함', category: 'minor', suit: 'pentacles' }
];

export const CATEGORIES = [
  { id: 'health', name: '건강', icon: '💚' },
  { id: 'love', name: '연애', icon: '💗' },
  { id: 'wealth', name: '재물', icon: '💰' },
  { id: 'career', name: '취업·학업', icon: '📚' }
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];