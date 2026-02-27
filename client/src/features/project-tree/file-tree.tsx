import { useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileTreeItem } from "./file-tree-item";
import { FolderGit2 } from "lucide-react";

interface FileTreeProps {
  files: string[];
  selectedFile: string | null;
  onSelectFile: (path: string) => void;
  newFiles?: Set<string>;
}

interface TreeNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children: TreeNode[];
}

function buildTree(files: string[]): TreeNode[] {
  const root: TreeNode[] = [];

  for (const filePath of files) {
    const parts = filePath.replace(/\/$/, "").split("/");
    let currentLevel = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLast = i === parts.length - 1;
      const isDir = filePath.endsWith("/") ? true : !isLast;
      const fullPath = parts.slice(0, i + 1).join("/");

      let existing = currentLevel.find((n) => n.name === part);
      if (!existing) {
        existing = {
          name: part,
          path: fullPath,
          isDirectory: isDir,
          children: [],
        };
        currentLevel.push(existing);
      }
      currentLevel = existing.children;
    }
  }

  return sortTree(root);
}

function sortTree(nodes: TreeNode[]): TreeNode[] {
  return nodes
    .sort((a, b) => {
      if (a.isDirectory && !b.isDirectory) return -1;
      if (!a.isDirectory && b.isDirectory) return 1;
      return a.name.localeCompare(b.name);
    })
    .map((n) => ({ ...n, children: sortTree(n.children) }));
}

export function FileTree({ files, selectedFile, onSelectFile, newFiles }: FileTreeProps) {
  const tree = useMemo(() => buildTree(files), [files]);

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-4">
        <FolderGit2 className="h-8 w-8 mb-2 opacity-50" />
        <p className="text-xs text-center">No files yet. Start a conversation to generate a project.</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className="p-2">
        {tree.map((node) => (
          <TreeNodeComponent
            key={node.path}
            node={node}
            depth={0}
            selectedFile={selectedFile}
            onSelectFile={onSelectFile}
            newFiles={newFiles}
          />
        ))}
      </div>
    </ScrollArea>
  );
}

function TreeNodeComponent({
  node,
  depth,
  selectedFile,
  onSelectFile,
  newFiles,
}: {
  node: TreeNode;
  depth: number;
  selectedFile: string | null;
  onSelectFile: (path: string) => void;
  newFiles?: Set<string>;
}) {
  return (
    <FileTreeItem
      name={node.name}
      path={node.path}
      isDirectory={node.isDirectory}
      depth={depth}
      isSelected={selectedFile === node.path}
      onSelect={onSelectFile}
      isNew={newFiles?.has(node.path)}
    >
      {node.children.map((child) => (
        <TreeNodeComponent
          key={child.path}
          node={child}
          depth={depth + 1}
          selectedFile={selectedFile}
          onSelectFile={onSelectFile}
          newFiles={newFiles}
        />
      ))}
    </FileTreeItem>
  );
}
