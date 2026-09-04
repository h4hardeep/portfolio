/** Editorial Orbit design reminder: the app defaults to a warm editorial light theme. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import CoffeeSample from "./pages/CoffeeSample";
import Home from "./pages/Home";
import AtelierNoirSample from "./pages/AtelierNoirSample";
import StandardWebsiteSample from "./pages/StandardWebsiteSample";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/coffee-sample" component={CoffeeSample} />
      <Route path="/standard-website" component={StandardWebsiteSample} />
      <Route path="/premium-website" component={AtelierNoirSample} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
