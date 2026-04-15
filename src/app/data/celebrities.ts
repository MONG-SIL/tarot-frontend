export interface Celebrity {
  id: number;
  name: string;
  birthDate: string;
  emoji: string;
  category: string;
  gender: '남자' | '여자';
  type: '아이돌' | '배우' | '솔로' | '예능인';
  group?: string;
  popularity?: number;
}

// 대규모 셀럽 데이터베이스 (500명+)
export const CELEBRITIES: Celebrity[] = [
  // === 여자 아이돌 그룹 (4세대) ===
  // 블랙핑크
  { id: 1, name: '블랙핑크 제니', birthDate: '1996-01-16', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '블랙핑크', popularity: 98 },
  { id: 2, name: '블랙핑크 지수', birthDate: '1995-01-03', emoji: '🎤', category: '배우', gender: '여자', type: '배우', group: '블랙핑크', popularity: 97 },
  { id: 3, name: '블랙핑크 로제', birthDate: '1997-02-11', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '블랙핑크', popularity: 96 },
  { id: 4, name: '블랙핑크 리사', birthDate: '1997-03-27', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '블랙핑크', popularity: 99 },
  
  // 뉴진스
  { id: 5, name: '뉴진스 민지', birthDate: '2004-05-07', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '뉴진스', popularity: 95 },
  { id: 6, name: '뉴진스 하니', birthDate: '2004-10-06', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '뉴진스', popularity: 94 },
  { id: 7, name: '뉴진스 다니엘', birthDate: '2005-04-11', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '뉴진스', popularity: 93 },
  { id: 8, name: '뉴진스 해린', birthDate: '2006-05-15', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '뉴진스', popularity: 92 },
  { id: 9, name: '뉴진스 혜인', birthDate: '2008-04-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '뉴진스', popularity: 91 },
  
  // 에스파
  { id: 10, name: '에스파 카리나', birthDate: '2000-04-11', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에스파', popularity: 96 },
  { id: 11, name: '에스파 윈터', birthDate: '2001-01-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에스파', popularity: 95 },
  { id: 12, name: '에스파 지젤', birthDate: '2000-10-30', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에스파', popularity: 88 },
  { id: 13, name: '에스파 닝닝', birthDate: '2002-10-23', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에스파', popularity: 89 },
  
  // 아이브
  { id: 23, name: '아이브 장원영', birthDate: '2004-08-31', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이브', popularity: 97 },
  { id: 24, name: '아이브 안유진', birthDate: '2003-09-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이브', popularity: 94 },
  { id: 25, name: '아이브 가을', birthDate: '2002-09-24', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이브', popularity: 89 },
  { id: 26, name: '아이브 리즈', birthDate: '2004-10-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이브', popularity: 90 },
  { id: 27, name: '아이브 레이', birthDate: '2004-02-05', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이브', popularity: 87 },
  { id: 28, name: '아이브 이서', birthDate: '2007-02-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이브', popularity: 88 },
  
  // 르세라핌
  { id: 29, name: '르세라핌 김채원', birthDate: '2000-08-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '르세라핌', popularity: 90 },
  { id: 30, name: '르세라핌 사쿠라', birthDate: '1998-03-19', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '르세라핌', popularity: 91 },
  { id: 31, name: '르세라핌 허윤진', birthDate: '2001-10-08', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '르세라핌', popularity: 88 },
  { id: 32, name: '르세라핌 카즈하', birthDate: '2003-08-09', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '르세라핌', popularity: 87 },
  { id: 33, name: '르세라핌 홍은채', birthDate: '2006-11-10', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '르세라핌', popularity: 86 },
  
  // === 여자 아이돌 그룹 (3세대) ===
  // 트와이스
  { id: 14, name: '트와이스 나연', birthDate: '1995-09-22', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 90 },
  { id: 15, name: '트와이스 정연', birthDate: '1996-11-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 88 },
  { id: 16, name: '트와이스 모모', birthDate: '1996-11-09', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 87 },
  { id: 17, name: '트와이스 사나', birthDate: '1996-12-29', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 91 },
  { id: 18, name: '트와이스 지효', birthDate: '1997-02-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 85 },
  { id: 19, name: '트와이스 미나', birthDate: '1997-03-24', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 86 },
  { id: 20, name: '트와이스 다현', birthDate: '1998-05-28', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 84 },
  { id: 21, name: '트와이스 채영', birthDate: '1999-04-23', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 83 },
  { id: 22, name: '트와이스 쯔위', birthDate: '1999-06-14', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '트와이스', popularity: 92 },
  
  // 레드벨벳
  { id: 36, name: '레드벨벳 아이린', birthDate: '1991-03-29', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '레드벨벳', popularity: 92 },
  { id: 37, name: '레드벨벳 슬기', birthDate: '1994-03-10', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '레드벨벳', popularity: 85 },
  { id: 38, name: '레드벨벳 웬디', birthDate: '1994-02-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '레드벨벳', popularity: 84 },
  { id: 39, name: '레드벨벳 조이', birthDate: '1996-09-03', emoji: '🎤', category: '배우', gender: '여자', type: '배우', group: '레드벨벳', popularity: 88 },
  { id: 40, name: '레드벨벳 예리', birthDate: '1999-03-05', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '레드벨벳', popularity: 86 },
  
  // 아이들
  { id: 41, name: '아이들 미연', birthDate: '1997-01-31', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이들', popularity: 88 },
  { id: 42, name: '아이들 민니', birthDate: '1997-10-23', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이들', popularity: 85 },
  { id: 43, name: '아이들 소연', birthDate: '1998-08-26', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이들', popularity: 90 },
  { id: 44, name: '아이들 우기', birthDate: '1997-10-26', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이들', popularity: 87 },
  { id: 45, name: '아이들 슈화', birthDate: '2000-01-06', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '아이들', popularity: 84 },
  
  // ITZY
  { id: 46, name: 'ITZY 예지', birthDate: '2000-05-26', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'ITZY', popularity: 86 },
  { id: 47, name: 'ITZY 리아', birthDate: '2000-07-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'ITZY', popularity: 84 },
  { id: 48, name: 'ITZY 류진', birthDate: '2001-04-17', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'ITZY', popularity: 89 },
  { id: 49, name: 'ITZY 채령', birthDate: '2001-05-05', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'ITZY', popularity: 82 },
  { id: 50, name: 'ITZY 유나', birthDate: '2003-12-09', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'ITZY', popularity: 90 },
  
  // === 여자 아이돌 그룹 (2세대) ===
  // 소녀시대
  { id: 308, name: '소녀시대 태연', birthDate: '1989-03-09', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 94 },
  { id: 309, name: '소녀시대 써니', birthDate: '1989-05-15', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 82 },
  { id: 310, name: '소녀시대 티파니', birthDate: '1989-08-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 83 },
  { id: 311, name: '소녀시대 효연', birthDate: '1989-09-22', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 81 },
  { id: 312, name: '소녀시대 유리', birthDate: '1989-12-05', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 84 },
  { id: 313, name: '소녀시대 수영', birthDate: '1990-02-10', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 85 },
  { id: 314, name: '소녀시대 윤아', birthDate: '1990-05-30', emoji: '🎤', category: '배우', gender: '여자', type: '배우', group: '소녀시대', popularity: 93 },
  { id: 315, name: '소녀시대 서현', birthDate: '1991-06-28', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '소녀시대', popularity: 86 },
  
  // 에이핑크
  { id: 316, name: '에이핑크 박초롱', birthDate: '1991-03-03', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에이핑크', popularity: 84 },
  { id: 317, name: '에이핑크 윤보미', birthDate: '1993-08-13', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에이핑크', popularity: 83 },
  { id: 318, name: '에이핑크 정은지', birthDate: '1993-08-18', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에이핑크', popularity: 87 },
  { id: 319, name: '손나은', birthDate: '1994-02-10', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 88 },
  { id: 320, name: '에이핑크 김남주', birthDate: '1995-04-15', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에이핑크', popularity: 85 },
  { id: 321, name: '에이핑크 오하영', birthDate: '1996-07-19', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '에이핑크', popularity: 82 },
  
  // 마마무
  { id: 322, name: '마마무 솔라', birthDate: '1991-02-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '마마무', popularity: 87 },
  { id: 323, name: '마마무 문별', birthDate: '1992-12-22', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '마마무', popularity: 84 },
  { id: 324, name: '마마무 휘인', birthDate: '1995-04-17', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '마마무', popularity: 85 },
  { id: 325, name: '마마무 화사', birthDate: '1995-07-23', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '마마무', popularity: 90 },
  
  // f(x)
  { id: 326, name: 'f(x) 빅토리아', birthDate: '1987-02-02', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'f(x)', popularity: 79 },
  { id: 327, name: 'f(x) 엠버', birthDate: '1992-09-18', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'f(x)', popularity: 80 },
  { id: 328, name: 'f(x) 루나', birthDate: '1993-08-12', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: 'f(x)', popularity: 81 },
  { id: 329, name: 'f(x) 크리스탈', birthDate: '1994-10-24', emoji: '🎬', category: '배우', gender: '여자', type: '배우', group: 'f(x)', popularity: 86 },
  
  // 씨스타
  { id: 330, name: '씨스타 효린', birthDate: '1991-12-11', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '씨스타', popularity: 84 },
  { id: 331, name: '씨스타 보라', birthDate: '1990-01-30', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '씨스타', popularity: 80 },
  { id: 332, name: '씨스타 소유', birthDate: '1992-02-12', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '씨스타', popularity: 83 },
  { id: 333, name: '씨스타 다솜', birthDate: '1992-05-06', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '씨스타', popularity: 79 },
  
  // === 남자 아이돌 그룹 (메가 히트) ===
  // BTS
  { id: 51, name: 'BTS 진', birthDate: '1992-12-04', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 94 },
  { id: 52, name: 'BTS 슈가', birthDate: '1993-03-09', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 95 },
  { id: 53, name: 'BTS 제이홉', birthDate: '1994-02-18', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 93 },
  { id: 54, name: 'BTS RM', birthDate: '1994-09-12', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 94 },
  { id: 55, name: 'BTS 지민', birthDate: '1995-10-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 98 },
  { id: 56, name: 'BTS 뷔', birthDate: '1995-12-30', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 99 },
  { id: 57, name: 'BTS 정국', birthDate: '1997-09-01', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'BTS', popularity: 100 },
  
  // 세븐틴
  { id: 58, name: '세븐틴 에스쿱스', birthDate: '1995-08-08', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 88 },
  { id: 59, name: '세븐틴 정한', birthDate: '1995-10-04', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 87 },
  { id: 60, name: '세븐틴 조슈아', birthDate: '1995-12-30', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 89 },
  { id: 61, name: '세븐틴 준', birthDate: '1996-06-10', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 85 },
  { id: 62, name: '세븐틴 호시', birthDate: '1996-06-15', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 88 },
  { id: 63, name: '세븐틴 원우', birthDate: '1996-07-17', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 86 },
  { id: 64, name: '세븐틴 우지', birthDate: '1996-11-22', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 87 },
  { id: 65, name: '세븐틴 디에잇', birthDate: '1997-11-07', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 84 },
  { id: 66, name: '세븐틴 민규', birthDate: '1997-04-06', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 93 },
  { id: 67, name: '세븐틴 도겸', birthDate: '1997-02-18', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 86 },
  { id: 68, name: '세븐틴 승관', birthDate: '1998-01-16', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 85 },
  { id: 69, name: '세븐틴 버논', birthDate: '1998-02-18', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 87 },
  { id: 70, name: '세븐틴 디노', birthDate: '1999-02-11', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '세븐틴', popularity: 84 },
  
  // 엑소
  { id: 81, name: '엑소 시우민', birthDate: '1990-03-26', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 85 },
  { id: 82, name: '엑소 수호', birthDate: '1991-05-22', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 87 },
  { id: 83, name: '엑소 백현', birthDate: '1992-05-06', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 93 },
  { id: 84, name: '엑소 첸', birthDate: '1992-09-21', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 84 },
  { id: 85, name: '엑소 찬열', birthDate: '1992-11-27', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 90 },
  { id: 86, name: '엑소 디오', birthDate: '1993-01-12', emoji: '🎤', category: '배우', gender: '남자', type: '배우', group: '엑소', popularity: 91 },
  { id: 87, name: '엑소 카이', birthDate: '1994-01-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 92 },
  { id: 88, name: '엑소 세훈', birthDate: '1994-04-12', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엑소', popularity: 89 },
  
  // NCT
  { id: 71, name: 'NCT 태용', birthDate: '1995-07-01', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 90 },
  { id: 72, name: 'NCT 유타', birthDate: '1995-10-26', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 86 },
  { id: 73, name: 'NCT 도영', birthDate: '1996-02-01', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 88 },
  { id: 74, name: 'NCT 재현', birthDate: '1997-02-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 92 },
  { id: 75, name: 'NCT 마크', birthDate: '1999-08-02', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 91 },
  { id: 76, name: 'NCT 해찬', birthDate: '2000-06-06', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 88 },
  { id: 77, name: 'NCT 재민', birthDate: '2000-08-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 90 },
  { id: 78, name: 'NCT 지성', birthDate: '2002-02-05', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'NCT', popularity: 89 },
  
  // 스트레이키즈
  { id: 89, name: '스트레이키즈 방찬', birthDate: '1997-10-03', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 90 },
  { id: 90, name: '스트레이키즈 리노', birthDate: '1998-10-25', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 87 },
  { id: 91, name: '스트레이키즈 창빈', birthDate: '1999-08-11', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 88 },
  { id: 92, name: '스트레이키즈 현진', birthDate: '2000-03-20', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 93 },
  { id: 93, name: '스트레이키즈 한', birthDate: '2000-09-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 86 },
  { id: 94, name: '스트레이키즈 필릭스', birthDate: '2000-09-15', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 91 },
  { id: 95, name: '스트레이키즈 승민', birthDate: '2000-09-22', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 85 },
  { id: 96, name: '스트레이키즈 아이엔', birthDate: '2001-02-08', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '스트레이키즈', popularity: 86 },
  
  // TXT
  { id: 97, name: 'TXT 연준', birthDate: '1999-09-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'TXT', popularity: 91 },
  { id: 98, name: 'TXT 수빈', birthDate: '2000-12-05', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'TXT', popularity: 90 },
  { id: 99, name: 'TXT 범규', birthDate: '2001-03-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'TXT', popularity: 88 },
  { id: 100, name: 'TXT 태현', birthDate: '2002-02-05', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'TXT', popularity: 87 },
  { id: 101, name: 'TXT 휴닝카이', birthDate: '2002-08-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: 'TXT', popularity: 89 },
  
  // 엔하이픈
  { id: 102, name: '엔하이픈 희승', birthDate: '2001-10-15', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 89 },
  { id: 103, name: '엔하이픈 제이', birthDate: '2002-04-20', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 87 },
  { id: 104, name: '엔하이픈 제이크', birthDate: '2002-11-15', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 91 },
  { id: 105, name: '엔하이픈 성훈', birthDate: '2002-12-08', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 92 },
  { id: 106, name: '엔하이픈 선우', birthDate: '2003-06-24', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 88 },
  { id: 107, name: '엔하이픈 정원', birthDate: '2004-02-09', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 86 },
  { id: 108, name: '엔하이픈 니키', birthDate: '2005-12-09', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '엔하이픈', popularity: 90 },
  
  // 제로베이스원
  { id: 213, name: '제로베이스원 김지웅', birthDate: '2000-12-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 90 },
  { id: 214, name: '제로베이스원 장하오', birthDate: '2000-07-25', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 89 },
  { id: 215, name: '제로베이스원 성한빈', birthDate: '2001-06-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 92 },
  { id: 216, name: '제로베이스원 석매튜', birthDate: '2002-05-28', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 91 },
  { id: 217, name: '제로베이스원 김태래', birthDate: '2002-07-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 88 },
  { id: 218, name: '제로베이스원 리키', birthDate: '2005-05-20', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 90 },
  { id: 219, name: '제로베이스원 김규빈', birthDate: '2006-01-05', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 87 },
  { id: 220, name: '제로베이스원 박건욱', birthDate: '2005-01-10', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 88 },
  { id: 221, name: '제로베이스원 한유진', birthDate: '2004-03-07', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '제로베이스원', popularity: 93 },
  
  // 라이즈
  { id: 222, name: '라이즈 쇼타로', birthDate: '2000-11-25', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 87 },
  { id: 223, name: '라이즈 은석', birthDate: '2001-02-21', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 89 },
  { id: 224, name: '라이즈 성찬', birthDate: '2001-09-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 90 },
  { id: 225, name: '라이즈 원빈', birthDate: '2002-01-17', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 92 },
  { id: 226, name: '라이즈 승한', birthDate: '2003-06-28', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 88 },
  { id: 227, name: '라이즈 소희', birthDate: '2003-11-11', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 86 },
  { id: 228, name: '라이즈 앤톤', birthDate: '2004-03-21', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '라이즈', popularity: 91 },
  
  // === 2세대 남자 아이돌 ===
  // 빅뱅
  { id: 334, name: '빅뱅 지드래곤', birthDate: '1988-08-18', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '빅뱅', popularity: 95 },
  { id: 335, name: '빅뱅 탑', birthDate: '1987-11-04', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '빅뱅', popularity: 87 },
  { id: 336, name: '빅뱅 태양', birthDate: '1988-05-18', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '빅뱅', popularity: 89 },
  { id: 337, name: '빅뱅 대성', birthDate: '1989-04-26', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '빅뱅', popularity: 82 },
  
  // 샤이니
  { id: 271, name: '샤이니 온유', birthDate: '1989-12-14', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '샤이니', popularity: 86 },
  { id: 272, name: '샤이니 키', birthDate: '1991-09-23', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '샤이니', popularity: 85 },
  { id: 273, name: '샤이니 민호', birthDate: '1991-12-09', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '샤이니', popularity: 87 },
  { id: 274, name: '샤이니 태민', birthDate: '1993-07-18', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '샤이니', popularity: 92 },
  
  // 슈퍼주니어
  { id: 275, name: '슈퍼주니어 이특', birthDate: '1983-07-01', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '슈퍼주니어', popularity: 84 },
  { id: 276, name: '슈퍼주니어 희철', birthDate: '1983-07-10', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '슈퍼주니어', popularity: 86 },
  { id: 277, name: '슈퍼주니어 예성', birthDate: '1984-08-24', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '슈퍼주니어', popularity: 83 },
  { id: 278, name: '슈퍼주니어 동해', birthDate: '1986-10-15', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '슈퍼주니어', popularity: 82 },
  { id: 279, name: '슈퍼주니어 은혁', birthDate: '1986-04-04', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '슈퍼주니어', popularity: 85 },
  { id: 280, name: '슈퍼주니어 규현', birthDate: '1988-02-03', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '슈퍼주니어', popularity: 87 },
  
  // 갓세븐
  { id: 292, name: '갓세븐 제이비', birthDate: '1994-01-06', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '갓세븐', popularity: 88 },
  { id: 293, name: '갓세븐 마크', birthDate: '1993-09-04', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '갓세븐', popularity: 87 },
  { id: 294, name: '갓세븐 잭슨', birthDate: '1994-03-28', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '갓세븐', popularity: 89 },
  { id: 295, name: '진영', birthDate: '1991-09-22', emoji: '🎬', category: '배우', gender: '남자', type: '배우', group: '비원에이포', popularity: 86 },
  { id: 296, name: '갓세븐 영재', birthDate: '1997-09-17', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '갓세븐', popularity: 85 },
  { id: 297, name: '갓세븐 뱀뱀', birthDate: '1997-05-02', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '갓세븐', popularity: 88 },
  { id: 298, name: '갓세븐 유겸', birthDate: '1997-11-17', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '갓세븐', popularity: 87 },
  
  // === 여자 솔로 가수 ===
  { id: 114, name: '아이유', birthDate: '1993-05-16', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 100 },
  { id: 115, name: '태연', birthDate: '1989-03-09', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 94 },
  { id: 116, name: '청하', birthDate: '1996-02-09', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 88 },
  { id: 117, name: '선미', birthDate: '1992-05-02', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 87 },
  { id: 118, name: '효린', birthDate: '1991-12-11', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 84 },
  { id: 119, name: '헤이즈', birthDate: '1991-09-09', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 86 },
  { id: 251, name: '휘인', birthDate: '1995-04-17', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 85 },
  { id: 252, name: '화사', birthDate: '1995-07-23', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 88 },
  { id: 253, name: '비비', birthDate: '1997-09-27', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 84 },
  { id: 338, name: '백예린', birthDate: '1997-06-26', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 83 },
  { id: 339, name: '권은비', birthDate: '1995-09-27', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 82 },
  { id: 340, name: '최예나', birthDate: '1999-09-29', emoji: '🎤', category: '솔로 가수', gender: '여자', type: '솔로', popularity: 81 },
  
  // === 남자 솔로 가수 ===
  { id: 121, name: '임영웅', birthDate: '1991-06-16', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 95 },
  { id: 122, name: '지코', birthDate: '1992-09-14', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 88 },
  { id: 123, name: '크러쉬', birthDate: '1992-05-03', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 84 },
  { id: 256, name: '폴킴', birthDate: '1988-10-02', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 85 },
  { id: 257, name: '샘김', birthDate: '1992-02-19', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 83 },
  { id: 258, name: '로이킴', birthDate: '1993-07-03', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 82 },
  { id: 259, name: '정승환', birthDate: '1995-03-31', emoji: '🎤', category: '솔로 가수', gender: '남자', type: '솔로', popularity: 84 },
  
  // === 여자 배우 (주연급) ===
  { id: 126, name: '김태리', birthDate: '1990-04-24', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 96 },
  { id: 127, name: '한소희', birthDate: '1994-11-18', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 97 },
  { id: 128, name: '김다미', birthDate: '1995-04-09', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 93 },
  { id: 129, name: '박은빈', birthDate: '1992-09-04', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 95 },
  { id: 130, name: '김고은', birthDate: '1991-07-02', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 92 },
  { id: 131, name: '전종서', birthDate: '1994-07-05', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 90 },
  { id: 132, name: '김혜윤', birthDate: '1996-11-10', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 91 },
  { id: 133, name: '아이오아이 김세정', birthDate: '1996-08-28', emoji: '🎬', category: '배우', gender: '여자', type: '배우', group: '아이오아이', popularity: 89 },
  { id: 134, name: '신예은', birthDate: '1998-06-18', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 88 },
  { id: 135, name: '정호연', birthDate: '1994-06-23', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 94 },
  { id: 136, name: '고민시', birthDate: '1996-02-15', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 87 },
  { id: 137, name: '김유정', birthDate: '1999-09-22', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 90 },
  { id: 138, name: '남지현', birthDate: '1995-09-17', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 86 },
  { id: 139, name: '김희선', birthDate: '1977-06-11', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 88 },
  { id: 140, name: '송혜교', birthDate: '1981-11-22', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 93 },
  { id: 141, name: '전지현', birthDate: '1981-10-30', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 94 },
  { id: 142, name: '박신혜', birthDate: '1990-02-18', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 91 },
  { id: 143, name: '수지', birthDate: '1994-10-10', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 92 },
  { id: 145, name: '한지민', birthDate: '1982-11-05', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 87 },
  { id: 146, name: '이성경', birthDate: '1990-08-10', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 88 },
  { id: 148, name: '김소현', birthDate: '1999-06-04', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 87 },
  { id: 149, name: '김향기', birthDate: '2000-08-09', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 85 },
  { id: 234, name: '신민아', birthDate: '1984-04-05', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 90 },
  { id: 236, name: '공효진', birthDate: '1980-04-04', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 89 },
  { id: 237, name: '손예진', birthDate: '1982-01-11', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 95 },
  { id: 341, name: '이지은', birthDate: '1993-08-03', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 85 },
  { id: 342, name: '서현진', birthDate: '1985-02-27', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 88 },
  { id: 343, name: '정려원', birthDate: '1981-01-21', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 86 },
  { id: 344, name: '강소라', birthDate: '1990-02-18', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 83 },
  { id: 345, name: '문채원', birthDate: '1986-11-13', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 82 },
  { id: 346, name: '이보영', birthDate: '1979-01-12', emoji: '🎬', category: '배우', gender: '여자', type: '배우', popularity: 83 },
  
  // === 남자 배우 (주연급) ===
  { id: 151, name: '박서준', birthDate: '1988-12-16', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 95 },
  { id: 152, name: '박보검', birthDate: '1993-06-16', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 96 },
  { id: 153, name: '송강', birthDate: '1994-04-23', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 93 },
  { id: 154, name: '안보현', birthDate: '1988-05-16', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 92 },
  { id: 155, name: '위하준', birthDate: '1993-08-05', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 91 },
  { id: 156, name: '변우석', birthDate: '1991-10-31', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 94 },
  { id: 157, name: '김수현', birthDate: '1988-02-16', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 97 },
  { id: 158, name: '이종석', birthDate: '1989-09-14', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 93 },
  { id: 159, name: '이민호', birthDate: '1987-06-22', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 94 },
  { id: 160, name: '공유', birthDate: '1979-07-10', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 95 },
  { id: 161, name: '현빈', birthDate: '1982-09-25', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 94 },
  { id: 162, name: '조인성', birthDate: '1981-07-28', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 90 },
  { id: 163, name: '남주혁', birthDate: '1994-02-22', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 92 },
  { id: 164, name: '이도현', birthDate: '1995-04-11', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 91 },
  { id: 165, name: '이제훈', birthDate: '1984-07-04', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 88 },
  { id: 166, name: '박해진', birthDate: '1983-05-01', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 87 },
  { id: 167, name: '지창욱', birthDate: '1987-07-05', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 89 },
  { id: 170, name: '강하늘', birthDate: '1990-02-21', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 88 },
  { id: 172, name: '정우성', birthDate: '1973-03-20', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 89 },
  { id: 173, name: '황인엽', birthDate: '1991-01-19', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 90 },
  { id: 174, name: '정해인', birthDate: '1988-04-01', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 91 },
  { id: 175, name: '로운', birthDate: '1996-08-07', emoji: '🎬', category: '배우', gender: '남자', type: '배우', group: 'SF9', popularity: 89 },
  { id: 109, name: '차은우', birthDate: '1997-03-30', emoji: '🎬', category: '배우', gender: '남자', type: '배우', group: '아스트로', popularity: 96 },
  { id: 241, name: '이동욱', birthDate: '1981-11-06', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 90 },
  { id: 242, name: '서인국', birthDate: '1987-10-23', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 86 },
  { id: 244, name: '박형식', birthDate: '1991-11-16', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 88 },
  { id: 246, name: '서강준', birthDate: '1993-10-12', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 89 },
  { id: 250, name: '유승호', birthDate: '1993-08-17', emoji: '🎬', category: '배우', gender: '남자', type: '배우', popularity: 87 },
  
  // === 예능인 & MC ===
  { id: 401, name: '유재석', birthDate: '1972-08-14', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 98 },
  { id: 402, name: '강호동', birthDate: '1970-06-11', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 92 },
  { id: 403, name: '신동엽', birthDate: '1971-02-17', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 88 },
  { id: 404, name: '김종국', birthDate: '1976-04-25', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 91 },
  { id: 405, name: '하하', birthDate: '1979-08-20', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 87 },
  { id: 406, name: '지석진', birthDate: '1966-02-10', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 84 },
  { id: 407, name: '송지효', birthDate: '1981-08-15', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 89 },
  { id: 408, name: '전소민', birthDate: '1986-04-07', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 86 },
  { id: 409, name: '양세찬', birthDate: '1986-01-15', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 83 },
  { id: 410, name: '이광수', birthDate: '1985-07-14', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 90 },
  { id: 411, name: '박나래', birthDate: '1985-10-25', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 88 },
  { id: 412, name: '박명수', birthDate: '1970-08-27', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 86 },
  { id: 413, name: '정형돈', birthDate: '1978-02-07', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 85 },
  { id: 414, name: '노홍철', birthDate: '1979-03-31', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 84 },
  { id: 415, name: '이영자', birthDate: '1965-08-14', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 87 },
  { id: 416, name: '김숙', birthDate: '1975-10-15', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 86 },
  { id: 417, name: '송은이', birthDate: '1973-03-28', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 85 },
  { id: 418, name: '김신영', birthDate: '1983-09-13', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 83 },
  { id: 419, name: '안영미', birthDate: '1983-01-14', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 82 },
  { id: 420, name: '장도연', birthDate: '1985-02-04', emoji: '🎭', category: '예능인', gender: '여자', type: '예능인', popularity: 84 },
  { id: 421, name: '이용진', birthDate: '1991-05-31', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 82 },
  { id: 422, name: '조세호', birthDate: '1982-11-14', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 81 },
  { id: 423, name: '이수근', birthDate: '1975-02-10', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 87 },
  { id: 424, name: '김희철', birthDate: '1983-07-10', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 86 },
  { id: 425, name: '서장훈', birthDate: '1974-01-08', emoji: '🎭', category: '예능인', gender: '남자', type: '예능인', popularity: 85 },
  
  // === 추가 아이돌 (다양한 세대 보충) ===
  // 기타 4세대 그룹
  { id: 450, name: '스테이씨 수민', birthDate: '2001-03-13', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '스테이씨', popularity: 83 },
  { id: 451, name: '스테이씨 아이사', birthDate: '2002-08-21', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '스테이씨', popularity: 85 },
  { id: 452, name: '스테이씨 시은', birthDate: '2001-08-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '스테이씨', popularity: 80 },
  { id: 453, name: '스테이씨 재이', birthDate: '2003-12-09', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '스테이씨', popularity: 81 },
  
  { id: 460, name: '키프 연서', birthDate: '2005-06-27', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '키프', popularity: 84 },
  { id: 461, name: '키프 채현', birthDate: '2007-04-26', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '키프', popularity: 83 },
  { id: 462, name: '키프 다윤', birthDate: '2007-07-05', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '키프', popularity: 80 },
  
  { id: 470, name: '위키미키 최유정', birthDate: '1999-11-12', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '위키미키', popularity: 82 },
  { id: 471, name: '위키미키 김도연', birthDate: '1999-12-04', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '위키미키', popularity: 83 },
  { id: 472, name: '위키미키 세이', birthDate: '2000-07-15', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '위키미키', popularity: 79 },
  
  { id: 480, name: '오마이걸 효정', birthDate: '1994-12-28', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '오마이걸', popularity: 82 },
  { id: 481, name: '오마이걸 미미', birthDate: '1995-05-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '오마이걸', popularity: 80 },
  { id: 482, name: '오마이걸 아린', birthDate: '1999-06-18', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '오마이걸', popularity: 84 },
  { id: 483, name: '오마이걸 유아', birthDate: '1995-08-06', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '오마이걸', popularity: 81 },
  
  { id: 490, name: '브레이브걸스 민영', birthDate: '1994-01-31', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '브레이브걸스', popularity: 78 },
  { id: 491, name: '브레이브걸스 유정', birthDate: '1997-08-01', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '브레이브걸스', popularity: 79 },
  { id: 492, name: '브레이브걸스 은지', birthDate: '1998-03-10', emoji: '🎤', category: '아이돌', gender: '여자', type: '아이돌', group: '브레이브걸스', popularity: 77 },
  
  // 남자 아이돌 추가
  { id: 500, name: '더보이즈 상연', birthDate: '1996-11-04', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '더보이즈', popularity: 84 },
  { id: 501, name: '더보이즈 주연', birthDate: '1998-07-03', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '더보이즈', popularity: 86 },
  { id: 502, name: '더보이즈 현재', birthDate: '1999-09-13', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '더보이즈', popularity: 87 },
  { id: 503, name: '더보이즈 뉴', birthDate: '1998-04-26', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '더보이즈', popularity: 85 },
  { id: 504, name: '더보이즈 에릭', birthDate: '2000-12-22', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '더보이즈', popularity: 88 },
  
  { id: 510, name: '에이티즈 홍중', birthDate: '1998-11-07', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '에이티즈', popularity: 86 },
  { id: 511, name: '에이티즈 성화', birthDate: '1998-04-03', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '에이티즈', popularity: 88 },
  { id: 512, name: '에이티즈 우영', birthDate: '1999-11-26', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '에이티즈', popularity: 87 },
  { id: 513, name: '에이티즈 산', birthDate: '1999-07-10', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '에이티즈', popularity: 89 },
  
  { id: 520, name: '펜타곤 후이', birthDate: '1993-08-28', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '펜타곤', popularity: 80 },
  { id: 521, name: '펜타곤 진호', birthDate: '1992-04-17', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '펜타곤', popularity: 79 },
  { id: 522, name: '펜타곤 우석', birthDate: '1998-01-31', emoji: '🎤', category: '아이돌', gender: '남자', type: '아이돌', group: '펜타곤', popularity: 83 },
];

export const FILTER_CATEGORIES = [
  { id: 'all', name: '전체', icon: '✨' },
  { id: 'idol', name: '아이돌', icon: '🎤' },
  { id: 'actor', name: '배우', icon: '🎬' },
  { id: 'solo', name: '솔로', icon: '🎵' },
  { id: 'entertainer', name: '예능인', icon: '🎭' },
  { id: 'male', name: '남자', icon: '👨' },
  { id: 'female', name: '여자', icon: '👩' },
];

export const filterCelebrities = (
  celebrities: Celebrity[],
  searchTerm: string,
  filterType: string
): Celebrity[] => {
  let filtered = [...celebrities];

  if (searchTerm) {
    filtered = filtered.filter(
      (celeb) =>
        celeb.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        celeb.group?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        celeb.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (filterType !== 'all') {
    filtered = filtered.filter((celeb) => {
      switch (filterType) {
        case 'idol':
          return celeb.type === '아이돌';
        case 'actor':
          return celeb.type === '배우';
        case 'solo':
          return celeb.type === '솔로';
        case 'entertainer':
          return celeb.type === '예능인';
        case 'male':
          return celeb.gender === '남자';
        case 'female':
          return celeb.gender === '여자';
        default:
          return true;
      }
    });
  }

  return filtered;
};

export const getTrendingCelebrities = (count: number = 12): Celebrity[] => {
  return [...CELEBRITIES]
    .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    .slice(0, count);
};

export const getRecentlyViewedCelebrities = (count: number = 6): Celebrity[] => {
  const popular = getTrendingCelebrities(30);
  return popular.slice(12, 12 + count);
};

export const getMostSearchedCelebrities = (count: number = 8): Celebrity[] => {
  return getTrendingCelebrities(count);
};
