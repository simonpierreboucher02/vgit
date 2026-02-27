import { useState } from "react";
import { ChevronRight, ChevronDown, File, Folder, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileTreeItemProps {
  name: string;
  path: string;
  isDirectory: boolean;
  depth: number;
  children?: React.ReactNode;
  isSelected?: boolean;
  onSelect: (path: string) => void;
  isNew?: boolean;
}

export function FileTreeItem({
  name,
  path,
  isDirectory,
  depth,
  children,
  isSelected,
  onSelect,
  isNew,
}: FileTreeItemProps) {
  const [isOpen, setIsOpen] = useState(true);

  const fileIconColor = getFileColor(name);

  return (
    <div>
      <button
        onClick={() => {
          if (isDirectory) {
            setIsOpen(!isOpen);
          } else {
            onSelect(path);
          }
        }}
        className={cn(
          "flex items-center gap-1.5 w-full px-2 py-1 text-xs hover:bg-accent/50 rounded-sm transition-colors",
          isSelected && "bg-accent text-accent-foreground",
          isNew && "animate-pulse",
        )}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {isDirectory ? (
          <>
            {isOpen ? (
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            )}
            {isOpen ? (
              <FolderOpen className="h-3.5 w-3.5 shrink-0 text-blue-400" />
            ) : (
              <Folder className="h-3.5 w-3.5 shrink-0 text-blue-400" />
            )}
          </>
        ) : (
          <>
            <span className="w-3.5" />
            <File className={cn("h-3.5 w-3.5 shrink-0", fileIconColor)} />
          </>
        )}
        <span className="truncate">{name}</span>
      </button>
      {isDirectory && isOpen && children}
    </div>
  );
}

function getFileColor(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "ts":
    case "tsx":
      return "text-blue-400";
    case "js":
    case "jsx":
      return "text-yellow-400";
    case "py":
      return "text-green-400";
    case "json":
      return "text-yellow-300";
    case "html":
      return "text-orange-400";
    case "css":
    case "scss":
      return "text-pink-400";
    case "md":
      return "text-gray-400";
    case "yaml":
    case "yml":
      return "text-red-400";
    default:
      return "text-muted-foreground";
  }
}
