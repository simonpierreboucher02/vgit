import { Files, FolderTree, HardDrive } from "lucide-react";
import { formatBytes } from "@/lib/utils";

interface ProjectStatsProps {
  fileCount: number;
  dirCount: number;
  totalSize?: number;
}

export function ProjectStats({ fileCount, dirCount, totalSize }: ProjectStatsProps) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 border-t text-xs text-muted-foreground">
      <div className="flex items-center gap-1">
        <Files className="h-3 w-3" />
        <span>{fileCount} files</span>
      </div>
      <div className="flex items-center gap-1">
        <FolderTree className="h-3 w-3" />
        <span>{dirCount} dirs</span>
      </div>
      {totalSize !== undefined && totalSize > 0 && (
        <div className="flex items-center gap-1">
          <HardDrive className="h-3 w-3" />
          <span>{formatBytes(totalSize)}</span>
        </div>
      )}
    </div>
  );
}
