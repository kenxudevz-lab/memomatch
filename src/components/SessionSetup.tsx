import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SessionSetupProps {
  onStart: (participantName: string) => void;
}

export function SessionSetup({ onStart }: SessionSetupProps) {
  const [participantName, setParticipantName] = useState("");

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-4">Start New Session</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">
            Participant Name
          </label>
          <Input
            id="name"
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
            placeholder="Enter participant's name"
          />
        </div>
        <Button
          onClick={() => onStart(participantName)}
          disabled={!participantName}
          className="w-full"
        >
          Start Session
        </Button>
      </div>
    </div>
  );
}