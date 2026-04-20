import { WordCard } from "./WordCard";
import { HskWord } from "@/data/hskVocabulary";

interface WordListProps {
  words: HskWord[];
  selectedWords: string[];
  onSelectWord: (wordId: string) => void;
}

export function WordList({ words, selectedWords, onSelectWord }: WordListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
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
