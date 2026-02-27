import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Square, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SUGGESTION_CHIPS } from "@/lib/config";

interface PromptBarProps {
  onSubmit: (message: string) => void;
  isStreaming: boolean;
  onStop: () => void;
}

export function PromptBar({ onSubmit, isStreaming, onStop }: PromptBarProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + "px";
    }
  }, [input]);

  function handleSubmit() {
    if (!input.trim() || isStreaming) return;
    onSubmit(input.trim());
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-t bg-background/95 backdrop-blur p-4"
    >
      <div className="max-w-4xl mx-auto space-y-3">
        <AnimatePresence>
          {!isStreaming && input.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-wrap gap-2"
            >
              {SUGGESTION_CHIPS.slice(0, 4).map((chip) => (
                <button
                  key={chip}
                  onClick={() => setInput(chip)}
                  className="px-3 py-1.5 text-xs rounded-full border border-border bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                >
                  {chip}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative flex items-end gap-2">
          <div className="flex-1 relative">
            <Sparkles className="absolute left-3 top-3 h-4 w-4 text-primary/60" />
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe the project you want to build..."
              rows={1}
              className={cn(
                "w-full resize-none rounded-lg border border-input bg-background pl-10 pr-4 py-3 text-sm",
                "ring-offset-background placeholder:text-muted-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "min-h-[48px] max-h-[200px]",
              )}
              disabled={isStreaming}
            />
          </div>

          {isStreaming ? (
            <Button onClick={onStop} variant="destructive" size="icon" className="shrink-0 h-12 w-12">
              <Square className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!input.trim()}
              size="icon"
              className="shrink-0 h-12 w-12"
            >
              <Send className="h-4 w-4" />
            </Button>
          )}
        </div>

        <p className="text-xs text-muted-foreground text-center">
          Powered by Claude Opus 4.6 - Generates complete projects with all files and dependencies
        </p>
      </div>
    </motion.div>
  );
}
