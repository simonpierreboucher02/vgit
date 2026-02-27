import { Route, Switch } from "wouter";
import { ErrorBoundary } from "./components/feedback/error-boundary";
import Home from "./pages/home";
import Projects from "./pages/projects";
import ProjectDetail from "./pages/project-detail";
import Auth from "./pages/auth";
import Documentation from "./pages/documentation";
import NotFound from "./pages/not-found";

export default function App() {
  return (
    <ErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects" component={Projects} />
        <Route path="/projects/:id" component={ProjectDetail} />
        <Route path="/auth" component={Auth} />
        <Route path="/docs" component={Documentation} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}
