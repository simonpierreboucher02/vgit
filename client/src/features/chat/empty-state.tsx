import { motion } from "framer-motion";
import { Code2, FileCode, Terminal, FolderTree } from "lucide-react";

const features = [
  {
    icon: FileCode,
    title: "Complete Projects",
    description: "Generate entire project structures with all files",
  },
  {
    icon: Terminal,
    title: "Auto Install",
    description: "Automatically install dependencies and run builds",
  },
  {
    icon: FolderTree,
    title: "Smart Structure",
    description: "Proper file organization and best practices",
  },
  {
    icon: Code2,
    title: "Any Language",
    description: "TypeScript, Python, R, Go, Rust, Java and more",
  },
];

export function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-6"
      >
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
          <Code2 className="h-8 w-8 text-primary" />
        </div>

        <div>
          <h2 className="text-2xl font-bold">Welcome to vgit</h2>
          <p className="text-muted-foreground mt-2">
            Describe any project and watch it come to life
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-lg">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg border bg-card text-left"
            >
              <feature.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">{feature.title}</p>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
