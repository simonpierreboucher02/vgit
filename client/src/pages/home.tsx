import { useState, useCallback } from "react";
import { Header } from "@/components/layout/header";
import { ConversationHistory } from "@/features/chat/conversation-history";
import { PromptBar } from "@/features/chat/prompt-bar";
import { FileTree } from "@/features/project-tree/file-tree";
import { ProjectStats } from "@/features/project-tree/project-stats";
import { CodeEditor } from "@/features/code-preview/code-editor";
import { TerminalOutput } from "@/features/terminal/terminal-output";
import { useChat, type TerminalLine, type FileEvent } from "@/hooks/use-chat";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const [projectFiles, setProjectFiles] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [openFiles, setOpenFiles] = useState<string[]>([]);
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([]);
  const [newFiles, setNewFiles] = useState<Set<string>>(new Set());

  const handleFileCreated = useCallback((event: FileEvent) => {
    setNewFiles((prev) => new Set(prev).add(event.path));
    setTimeout(() => {
      setNewFiles((prev) => {
        const next = new Set(prev);
        next.delete(event.path);
        return next;
      });
    }, 3000);
  }, []);

  const handleTerminalOutput = useCallback((output: TerminalLine) => {
    setTerminalLines((prev) => [...prev, output]);
  }, []);

  const handleProjectStructure = useCallback((files: string[]) => {
    setProjectFiles(files);
  }, []);

  const {
    messages,
    isStreaming,
    streamingText,
    agentSteps,
    projectId,
    sendMessage,
    stopStreaming,
  } = useChat({
    onFileCreated: handleFileCreated,
    onTerminalOutput: handleTerminalOutput,
    onProjectStructure: handleProjectStructure,
  });

  function handleSelectFile(path: string) {
    setSelectedFile(path);
    if (!openFiles.includes(path)) {
      setOpenFiles((prev) => [...prev, path]);
    }
  }

  function handleCloseFile(path: string) {
    setOpenFiles((prev) => prev.filter((f) => f !== path));
    if (selectedFile === path) {
      const remaining = openFiles.filter((f) => f !== path);
      setSelectedFile(remaining.length > 0 ? remaining[remaining.length - 1] : null);
    }
  }

  const fileCount = projectFiles.filter((f) => !f.endsWith("/")).length;
  const dirCount = projectFiles.filter((f) => f.endsWith("/")).length;

  return (
    <div className="h-screen flex flex-col">
      <Header />

      <div className="flex-1 flex overflow-hidden">
        {/* File Tree Sidebar */}
        <div className="w-64 border-r flex flex-col bg-muted/20">
          <div className="px-3 py-2 border-b">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Project Files
            </h3>
          </div>
          <div className="flex-1 overflow-hidden">
            <FileTree
              files={projectFiles}
              selectedFile={selectedFile}
              onSelectFile={handleSelectFile}
              newFiles={newFiles}
            />
          </div>
          {projectFiles.length > 0 && (
            <ProjectStats fileCount={fileCount} dirCount={dirCount} />
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Chat + Agent Steps */}
          <div className="flex-1 flex flex-col overflow-hidden min-h-0">
            <ConversationHistory
              messages={messages}
              streamingText={streamingText}
              isStreaming={isStreaming}
              agentSteps={agentSteps}
            />
          </div>

          <Separator />

          {/* Code Preview */}
          {openFiles.length > 0 && (
            <>
              <div className="h-[300px] flex flex-col overflow-hidden">
                <CodeEditor
                  projectId={projectId}
                  openFiles={openFiles}
                  activeFile={selectedFile}
                  onSelectFile={handleSelectFile}
                  onCloseFile={handleCloseFile}
                />
              </div>
              <Separator />
            </>
          )}

          {/* Terminal Output */}
          <TerminalOutput lines={terminalLines} />

          {/* Prompt Bar */}
          <PromptBar
            onSubmit={sendMessage}
            isStreaming={isStreaming}
            onStop={stopStreaming}
          />
        </div>
      </div>
    </div>
  );
}
