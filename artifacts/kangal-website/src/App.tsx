import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteLayout } from "@/components/site-layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import UeberMich from "@/pages/ueber-mich";
import Rasse from "@/pages/rasse";
import MeineHunde from "@/pages/meine-hunde";
import Wurfplanung from "@/pages/wurfplanung";
import KangalTest from "@/pages/kangal-test";
import Auszeichnungen from "@/pages/auszeichnungen";
import Kundenbereich from "@/pages/kundenbereich";
import Kontakt from "@/pages/kontakt";
import Impressum from "@/pages/impressum";
import Datenschutz from "@/pages/datenschutz";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/ueber-mich" component={UeberMich} />
      <Route path="/rasse" component={Rasse} />
      <Route path="/meine-hunde" component={MeineHunde} />
      <Route path="/wurfplanung" component={Wurfplanung} />
      <Route path="/kangal-test" component={KangalTest} />
      <Route path="/auszeichnungen" component={Auszeichnungen} />
      <Route path="/kundenbereich" component={Kundenbereich} />
      <Route path="/kontakt" component={Kontakt} />
      <Route path="/impressum" component={Impressum} />
      <Route path="/datenschutz" component={Datenschutz} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <SiteLayout>
            <Router />
          </SiteLayout>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
