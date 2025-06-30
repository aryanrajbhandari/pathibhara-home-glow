import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";
import SEO from "../components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <>
      <SEO 
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to Pathibhara Home Decoration for quality construction and decoration services in Nepal."
        canonical="https://www.pathibharahome.com.np/404"
        keywords="404, page not found, Pathibhara Home Decoration, Nepal construction"
      />
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-8">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-6xl font-bold text-primary">4</span>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <Home className="w-8 h-8 text-white" />
              </div>
              <span className="text-6xl font-bold text-primary">4</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
            <p className="text-xl text-gray-600 mb-8">
              Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.history.back()}
              className="flex items-center justify-center space-x-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              <ArrowLeft size={20} />
              <span>Go Back</span>
            </button>
            <a
              href="/"
              className="flex items-center justify-center space-x-2 bg-primary hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              <Home size={20} />
              <span>Return Home</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
