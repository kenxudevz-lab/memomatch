import { WordCard } from "./WordCard";

interface Word {
  id: string;
  chinese: string;
  pinyin: string;
  english: string;
}

interface WordListProps {
  words: Word[];
  selectedWords: string[];
  onSelectWord: (wordId: string) => void;
}

export function WordList({ words, selectedWords, onSelectWord }: WordListProps) {
  return (
    <div className="space-y-4">
      {words.map((word) => (
        <WordCard
          key={word.id}
          word={word.chinese}
          pinyin={word.pinyin}
          english={word.english}
          isSelected={selectedWords.includes(word.id)}
          onAddToList={() => onSelectWord(word.id)}
        />
      ))}
    </div>
  );
}