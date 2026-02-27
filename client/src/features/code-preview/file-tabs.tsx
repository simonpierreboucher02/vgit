import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

interface FileTabsProps {
  openFiles: string[];
  activeFile: string | null;
  onSelect: (path: string) => void;
  onClose: (path: string) => void;
}

export function FileTabs({ openFiles, activeFile, onSelect, onClose }: FileTabsProps) {
  if (openFiles.length === 0) return null;

  return (
    <ScrollArea className="w-full whitespace-nowrap border-b">
      <div className="flex">
        {openFiles.map((filePath) => {
          const fileName = filePath.split("/").pop() || filePath;
          const isActive = filePath === activeFile;

          return (
            <div
              key={filePath}
              className={cn(
                "flex items-center gap-2 px-3 py-2 text-xs border-r cursor-pointer group",
                isActive
                  ? "bg-background text-foreground border-b-2 border-b-primary"
                  : "bg-muted/30 text-muted-foreground hover:bg-muted/50",
              )}
              onClick={() => onSelect(filePath)}
            >
              <span className="truncate max-w-[120px]">{fileName}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(filePath);
                }}
                className="opacity-0 group-hover:opacity-100 hover:bg-accent rounded p-0.5 transition-opacity"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
