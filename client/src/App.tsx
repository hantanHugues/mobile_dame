import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Onboarding from "@/pages/Onboarding";
import LanguageSelection from "@/pages/LanguageSelection";
import Login from "@/pages/Login";
import Home from "@/pages/Home";
import Play from "@/pages/Play";
import BattleRoyale from "@/pages/BattleRoyale";
import Game from "@/pages/Game";
import AIGame from "@/pages/AIGame";
import Puzzles from "@/pages/Puzzles";
import Learn from "@/pages/Learn";
import Lessons from "@/pages/Lessons";
import Shop from "@/pages/Shop";
import Profile from "@/pages/Profile";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LanguageSelection} />
      <Route path="/login" component={Login} />
      <Route path="/home" component={Home} />
      <Route path="/play" component={Play} />
      <Route path="/battle-royale" component={BattleRoyale} />
      <Route path="/game" component={Game} />
      <Route path="/ai-game" component={AIGame} />
      <Route path="/puzzles" component={Puzzles} />
      <Route path="/learn" component={Learn} />
      <Route path="/lessons" component={Lessons} />
      <Route path="/shop" component={Shop} />
      <Route path="/profile" component={Profile} />
      <Route path="/onboarding" component={Onboarding} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark">
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
