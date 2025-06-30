import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Outlet, RouterProvider, createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import CostEstimator from "./components/CostEstimator";
import ScrollManager from "./components/ScrollManager";
import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO";
import { organizationStructuredData, websiteStructuredData } from "./lib/structuredData";

const queryClient = new QueryClient();

const Root = () => {
  return (
    <>
      <SEO 
        title="Home"
        description="Transform your spaces with Pathibhara Home Decoration. Professional construction and home decoration services in Purwanchal, Nepal. Official SY Panel dealer with trusted quality."
        keywords="home decoration, construction, renovation, Nepal, Purwanchal, SY Panel, interior design, ceiling design"
        structuredData={[organizationStructuredData, websiteStructuredData]}
      />
      <ScrollManager />
      <ScrollToTop />
      <Outlet />
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <Root />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Index />,
      },
      {
        path: "/cost-estimator",
        element: <CostEstimator />,
      },
    ],
  },
]);

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <RouterProvider router={router} />
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
