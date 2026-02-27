import { useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { StreamingAnswer } from "./streaming-answer";
import { AgentSteps } from "./agent-steps";
import { EmptyState } from "./empty-state";
import type { ChatMessage, AgentStep } from "@/hooks/use-chat";

interface ConversationHistoryProps {
  messages: ChatMessage[];
  streamingText: string;
  isStreaming: boolean;
  agentSteps: AgentStep[];
}

export function ConversationHistory({
  messages,
  streamingText,
  isStreaming,
  agentSteps,
}: ConversationHistoryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText, agentSteps]);

  if (messages.length === 0 && !isStreaming) {
    return <EmptyState />;
  }

  return (
    <ScrollArea className="flex-1" ref={scrollRef}>
      <StreamingAnswer
        messages={messages}
        streamingText={streamingText}
        isStreaming={isStreaming}
      />
      <AgentSteps steps={agentSteps} />
    </ScrollArea>
  );
}
