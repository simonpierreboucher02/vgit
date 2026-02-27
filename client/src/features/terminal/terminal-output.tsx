import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ChevronDown, ChevronUp } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { TerminalLine } from "@/hooks/use-chat";

interface TerminalOutputProps {
  lines: TerminalLine[];
}

export function TerminalOutput({ lines }: TerminalOutputProps) {
  const [isOpen, setIsOpen] = useState(true);

  if (lines.length === 0) return null;

  return (
    <div className="border-t">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-accent/50 transition-colors"
      >
        <Terminal className="h-3.5 w-3.5 text-green-400" />
        <span className="font-medium">Terminal</span>
        <span className="text-muted-foreground">({lines.length} commands)</span>
        <div className="ml-auto">
          {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <ScrollArea className="max-h-[200px]">
              <div className="bg-[#0d1117] p-3 terminal-output space-y-3">
                {lines.map((line, i) => (
                  <TerminalLineComponent key={i} line={line} />
                ))}
              </div>
            </ScrollArea>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TerminalLineComponent({ line }: { line: TerminalLine }) {
  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-2">
        <span className="text-green-400">$</span>
        <span className="text-white">{line.command}</span>
      </div>
      {line.stdout && (
        <pre className="text-gray-300 whitespace-pre-wrap break-all pl-4">{line.stdout.slice(0, 2000)}</pre>
      )}
      {line.stderr && (
        <pre className={cn("whitespace-pre-wrap break-all pl-4", line.exitCode === 0 ? "text-yellow-300" : "text-red-400")}>
          {line.stderr.slice(0, 2000)}
        </pre>
      )}
      {line.exitCode !== 0 && (
        <div className="text-red-400 pl-4">Exit code: {line.exitCode}</div>
      )}
    </div>
  );
}
