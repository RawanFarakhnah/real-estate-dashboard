import { Link, useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Illustration */}
        <div className="relative">
          <div className="text-8xl mb-4">🏠</div>
          <div className="absolute -top-2 -right-2 text-4xl">❓</div>
        </div>
        
        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-9xl font-bold text-gray-900">404</h1>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-900">Page Not Found</h2>
            <p className="text-gray-600 text-lg">
              Sorry, we couldn't find the page you're looking for. The property listing might have been moved or doesn't exist.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 py-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">500+</div>
              <div className="text-gray-600 text-sm">Properties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">99%</div>
              <div className="text-gray-600 text-sm">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">24/7</div>
              <div className="text-gray-600 text-sm">Support</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={() => navigate(-1)}
              className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 hover:shadow-md font-semibold"
            >
              Go Back
            </button>
            
            <Link
              to="/"
              className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 hover:shadow-md font-semibold shadow-sm"
            >
              Browse Properties
            </Link>
          </div>

          {/* Additional Help */}
          <div className="pt-8 border-t border-gray-200">
            <p className="text-gray-500 text-sm">
              Need help?{" "}
              <a href="mailto:support@realestate.com" className="text-blue-600 hover:text-blue-700 font-semibold">
                Contact our support team
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;