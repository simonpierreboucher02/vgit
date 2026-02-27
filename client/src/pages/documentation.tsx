import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Terminal,
  FolderTree,
  Search,
  Download,
  MessageSquare,
  Zap,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Natural Language Input",
    description:
      "Describe your project in plain language. vgit understands complex requirements and translates them into complete project structures.",
  },
  {
    icon: Code2,
    title: "Multi-Language Support",
    description:
      "Generate projects in TypeScript, JavaScript, Python, R, Go, Rust, Java, Ruby, HTML/CSS, and more.",
  },
  {
    icon: FolderTree,
    title: "Complete Project Structures",
    description:
      "Automatically creates proper file organization with config files, source code, tests, and documentation.",
  },
  {
    icon: Terminal,
    title: "Automatic Dependency Installation",
    description:
      "Runs npm install, pip install, cargo build, and other package managers automatically.",
  },
  {
    icon: Search,
    title: "Web Search Integration",
    description:
      "Searches for latest documentation and best practices using Tavily to ensure up-to-date code.",
  },
  {
    icon: Download,
    title: "Export & Download",
    description:
      "Download your complete project as a ZIP file, ready to run on your local machine.",
  },
  {
    icon: Zap,
    title: "Real-Time Streaming",
    description:
      "Watch your project being built in real-time with SSE streaming. See files being created and commands executing live.",
  },
  {
    icon: Shield,
    title: "Sandboxed Execution",
    description:
      "All terminal commands run in a sandboxed environment with path traversal protection and command blocklists.",
  },
];

const tools = [
  { name: "create_directory", desc: "Create directories with parent support" },
  { name: "write_file", desc: "Write content to project files" },
  { name: "read_file", desc: "Read existing file contents" },
  { name: "delete_file", desc: "Remove project files" },
  { name: "list_directory", desc: "List directory contents" },
  { name: "create_project_structure", desc: "Batch create entire file trees" },
  { name: "run_terminal_command", desc: "Execute shell commands (npm, pip, etc.)" },
  { name: "search_web", desc: "Search web for documentation" },
  { name: "scrape_url", desc: "Fetch content from URLs" },
  { name: "move_file", desc: "Move or rename files" },
  { name: "zip_project", desc: "Create downloadable ZIP archive" },
  { name: "search_code", desc: "Search across project files" },
];

export default function Documentation() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">Documentation</h1>
            <p className="text-muted-foreground text-lg">
              Learn how to use vgit to generate complete projects with AI
            </p>
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-4">Features</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <feature.icon className="h-5 w-5 text-primary" />
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">AI Tools (12)</h2>
            <Card>
              <CardContent className="pt-6">
                <div className="grid gap-2">
                  {tools.map((tool) => (
                    <div key={tool.name} className="flex items-center gap-3 py-1">
                      <Badge variant="outline" className="font-mono text-xs shrink-0">
                        {tool.name}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{tool.desc}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Getting Started</h2>
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="font-medium mb-1">1. Create an account</h3>
                  <p className="text-sm text-muted-foreground">
                    Go to the Auth page and create a free account. Save your token for future logins.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-1">2. Describe your project</h3>
                  <p className="text-sm text-muted-foreground">
                    On the home page, describe what you want to build in the prompt bar. Be as specific as possible.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-1">3. Watch it build</h3>
                  <p className="text-sm text-muted-foreground">
                    vgit will create the file structure, write code, install dependencies, and verify the build.
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-1">4. Download & run</h3>
                  <p className="text-sm text-muted-foreground">
                    Download the complete project as a ZIP file and run it on your machine.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
