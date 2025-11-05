import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import BookAppointment from "./pages/BookAppointment";
import CustomerLink from "./pages/CustomerLink";
import Reports from "./pages/Reports";
import BarberProfile from "./pages/BarberProfile";
import CashControl from "./pages/CashControl";
import Statistics from "./pages/Statistics";
import StaffManagement from "./pages/StaffManagement";
import StaffDashboard from "./pages/StaffDashboard";
import StaffLogin from "./pages/StaffLogin";
import Pricing from "./pages/Pricing";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/customer-link"} component={CustomerLink} />
      <Route path={"/reports"} component={Reports} />
      <Route path={"/profile"} component={BarberProfile} />
      <Route path={"/cash-control"} component={CashControl} />
      <Route path={"/statistics"} component={Statistics} />
      <Route path={"/staff"} component={StaffManagement} />
      <Route path={"/staff-login"} component={StaffLogin} />
      <Route path={"/staff-dashboard"} component={StaffDashboard} />
      <Route path={"/pricing"} component={Pricing} />
      <Route path={"/:barberSlug/book"} component={BookAppointment} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
