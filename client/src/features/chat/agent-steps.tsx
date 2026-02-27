import { motion, AnimatePresence } from "framer-motion";
import {
  FolderPlus,
  FileEdit,
  FileSearch,
  Trash2,
  FolderOpen,
  Layers,
  Terminal,
  Search,
  Globe,
  ArrowRightLeft,
  Archive,
  Code2,
  Loader2,
  Check,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { AgentStep } from "@/hooks/use-chat";

const TOOL_ICONS: Record<string, React.ElementType> = {
  create_directory: FolderPlus,
  write_file: FileEdit,
  read_file: FileSearch,
  delete_file: Trash2,
  list_directory: FolderOpen,
  create_project_structure: Layers,
  run_terminal_command: Terminal,
  search_web: Search,
  scrape_url: Globe,
  move_file: ArrowRightLeft,
  zip_project: Archive,
  search_code: Code2,
};

const TOOL_LABELS: Record<string, string> = {
  create_directory: "Creating directory",
  write_file: "Writing file",
  read_file: "Reading file",
  delete_file: "Deleting file",
  list_directory: "Listing directory",
  create_project_structure: "Creating structure",
  run_terminal_command: "Running command",
  search_web: "Searching web",
  scrape_url: "Scraping URL",
  move_file: "Moving file",
  zip_project: "Zipping project",
  search_code: "Searching code",
};

interface AgentStepsProps {
  steps: AgentStep[];
}

export function AgentSteps({ steps }: AgentStepsProps) {
  if (steps.length === 0) return null;

  return (
    <div className="px-4 py-2">
      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {steps.map((step) => {
            const Icon = TOOL_ICONS[step.name] || Code2;
            const label = TOOL_LABELS[step.name] || step.name;

            return (
              <motion.div
                key={step.toolId}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                layout
              >
                <Badge
                  variant={
                    step.status === "complete"
                      ? "default"
                      : step.status === "error"
                        ? "destructive"
                        : "secondary"
                  }
                  className="gap-1.5 py-1 px-2.5"
                >
                  {step.status === "running" ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : step.status === "complete" ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <X className="h-3 w-3" />
                  )}
                  <Icon className="h-3 w-3" />
                  <span className="text-xs">{label}</span>
                </Badge>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
