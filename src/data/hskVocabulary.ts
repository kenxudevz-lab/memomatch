export interface HskWord {
  id: string;
  chinese: string;
  pinyin: string;
  english: string;
  level: number;
}

export const hskVocabulary: HskWord[] = [
  {
    id: "1",
    chinese: "爱",
    pinyin: "ài",
    english: "to love",
    level: 1
  },
  {
    id: "2",
    chinese: "八",
    pinyin: "bā",
    english: "eight",
    level: 1
  },
  {
    id: "3",
    chinese: "爸爸",
    pinyin: "bà ba",
    english: "father",
    level: 1
  },
  {
    id: "4",
    chinese: "杯子",
    pinyin: "bēi zi",
    english: "cup",
    level: 1
  },
  {
    id: "5",
    chinese: "北京",
    pinyin: "Běi jīng",
    english: "Beijing",
    level: 1
  },
  {
    id: "6",
    chinese: "本",
    pinyin: "běn",
    english: "measure word for books",
    level: 1
  },
  {
    id: "7",
    chinese: "不客气",
    pinyin: "bú kè qi",
    english: "you're welcome",
    level: 1
  },
  {
    id: "8",
    chinese: "不",
    pinyin: "bù",
    english: "no, not",
    level: 1
  },
  {
    id: "9",
    chinese: "菜",
    pinyin: "cài",
    english: "dish, vegetables",
    level: 1
  },
  {
    id: "10",
    chinese: "茶",
    pinyin: "chá",
    english: "tea",
    level: 1
  }
  // Note: This is a subset of the full HSK list for demonstration
  // In production, we would include the complete list of 100+ words
];