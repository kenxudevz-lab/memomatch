import { useState } from "react";
import { SessionSetup } from "@/components/SessionSetup";
import { WordList } from "@/components/WordList";

// Mock HSK data - we'll replace this with actual data later
const mockWords = [
  {
    id: "1",
    chinese: "你好",
    pinyin: "nǐ hǎo",
    english: "hello",
  },
  {
    id: "2",
    chinese: "谢谢",
    pinyin: "xiè xie",
    english: "thank you",
  },
  {
    id: "3",
    chinese: "再见",
    pinyin: "zài jiàn",
    english: "goodbye",
  },
];

const Index = () => {
  const [participantName, setParticipantName] = useState<string>("");
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);

  const handleStartSession = (name: string) => {
    setParticipantName(name);
    setSessionStarted(true);
  };

  const handleSelectWord = (wordId: string) => {
    if (selectedWords.length >= 15 && !selectedWords.includes(wordId)) {
      alert("You can only select up to 15 words per session");
      return;
    }
    setSelectedWords((prev) =>
      prev.includes(wordId)
        ? prev.filter((id) => id !== wordId)
        : [...prev, wordId]
    );
  };

  return (
    <div className="min-h-screen bg-muted">
      <div className="container py-8">
        {!sessionStarted ? (
          <SessionSetup onStart={handleStartSession} />
        ) : (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h1 className="text-2xl font-bold">
                Session with {participantName}
              </h1>
              <p className="text-gray-600">
                Selected words: {selectedWords.length}/15
              </p>
            </div>
            <WordList
              words={mockWords}
              selectedWords={selectedWords}
              onSelectWord={handleSelectWord}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;