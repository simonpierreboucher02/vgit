import { useState, useEffect } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FileCode, Copy, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLanguageFromPath } from "@/lib/utils";
import { FileTabs } from "./file-tabs";

interface CodeEditorProps {
  projectId: number | null;
  openFiles: string[];
  activeFile: string | null;
  onSelectFile: (path: string) => void;
  onCloseFile: (path: string) => void;
}

export function CodeEditor({
  projectId,
  openFiles,
  activeFile,
  onSelectFile,
  onCloseFile,
}: CodeEditorProps) {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!activeFile || !projectId) {
      setContent("");
      return;
    }

    setLoading(true);
    fetch(`/api/projects/${projectId}/file?path=${encodeURIComponent(activeFile)}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setContent(data.content || ""))
      .catch(() => setContent("// Failed to load file"))
      .finally(() => setLoading(false));
  }, [activeFile, projectId]);

  function handleCopy() {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (openFiles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
        <FileCode className="h-8 w-8 mb-2 opacity-50" />
        <p className="text-xs">Select a file to preview</p>
      </div>
    );
  }

  const language = activeFile ? getLanguageFromPath(activeFile) : "plaintext";

  return (
    <div className="flex flex-col h-full">
      <FileTabs
        openFiles={openFiles}
        activeFile={activeFile}
        onSelect={onSelectFile}
        onClose={onCloseFile}
      />

      <div className="flex items-center justify-between px-3 py-1.5 border-b bg-muted/30">
        <span className="text-xs text-muted-foreground font-mono">{activeFile}</span>
        <Button variant="ghost" size="sm" onClick={handleCopy} className="h-6 px-2 gap-1">
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          <span className="text-xs">{copied ? "Copied" : "Copy"}</span>
        </Button>
      </div>

      <div className="flex-1 overflow-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <SyntaxHighlighter
            style={oneDark}
            language={language}
            showLineNumbers
            customStyle={{
              margin: 0,
              borderRadius: 0,
              fontSize: "0.8rem",
              minHeight: "100%",
              background: "transparent",
            }}
            lineNumberStyle={{ minWidth: "3em", color: "#636d83" }}
          >
            {content}
          </SyntaxHighlighter>
        )}
      </div>
    </div>
  );
}
