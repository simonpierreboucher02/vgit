import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { FileTree } from "@/features/project-tree/file-tree";
import { CodeEditor } from "@/features/code-preview/code-editor";
import { DownloadButton } from "@/features/export/download-button";
import { ProjectStats } from "@/features/project-tree/project-stats";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { formatBytes } from "@/lib/utils";

export default function ProjectDetail() {
  const params = useParams<{ id: string }>();
  const projectId = parseInt(params.id || "0");

  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [openFiles, setOpenFiles] = useState<string[]>([]);

  const { data: projectData, isLoading: projectLoading } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      const res = await fetch(`/api/projects/${projectId}`, { credentials: "include" });
      return res.json();
    },
    enabled: projectId > 0,
  });

  const { data: treeData } = useQuery({
    queryKey: ["project-tree", projectId],
    queryFn: async () => {
      const res = await fetch(`/api/projects/${projectId}/tree`, { credentials: "include" });
      return res.json();
    },
    enabled: projectId > 0,
  });

  const project = projectData?.project;
  const stats = projectData?.stats;
  const files = treeData?.files || [];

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

  if (projectLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Project not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <Header />

      {/* Project Header */}
      <div className="border-b px-4 py-3 flex items-center gap-4">
        <Link href="/projects">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-6" />
        <div className="flex-1">
          <h1 className="font-semibold">{project.name}</h1>
          {project.description && (
            <p className="text-xs text-muted-foreground">{project.description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {project.language && <Badge variant="outline">{project.language}</Badge>}
          {stats && (
            <span className="text-xs text-muted-foreground">
              {stats.fileCount} files | {formatBytes(stats.totalSize)}
            </span>
          )}
          <DownloadButton projectId={projectId} projectName={project.name} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 border-r flex flex-col bg-muted/20">
          <div className="flex-1 overflow-hidden">
            <FileTree
              files={files}
              selectedFile={selectedFile}
              onSelectFile={handleSelectFile}
            />
          </div>
          {stats && (
            <ProjectStats
              fileCount={stats.fileCount}
              dirCount={stats.dirCount}
              totalSize={stats.totalSize}
            />
          )}
        </div>

        <div className="flex-1">
          <CodeEditor
            projectId={projectId}
            openFiles={openFiles}
            activeFile={selectedFile}
            onSelectFile={handleSelectFile}
            onCloseFile={handleCloseFile}
          />
        </div>
      </div>
    </div>
  );
}
