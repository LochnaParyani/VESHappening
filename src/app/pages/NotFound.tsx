import { Link } from "react-router";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEF2F2] via-white to-[#FFFBEB] flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="font-heading text-9xl font-bold text-[#B91C1C] mb-2">404</h1>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Page Not Found</h2>
          <p className="text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-[#B91C1C]/20 transition-all"
          >
            <Home size={18} />
            Go Home
          </Link>
          <Link
            to="/events"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-foreground border border-border rounded-lg font-medium hover:bg-muted/30 transition-all"
          >
            <Search size={18} />
            Browse Events
          </Link>
        </div>
      </div>
    </div>
  );
}
