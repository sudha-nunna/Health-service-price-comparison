import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Search, Heart, Menu, X } from "lucide-react"

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement search functionality here
    console.log("Searching for:", searchQuery)
  }

  return (
    <header className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
      <div className="container mx-auto">
        {/* Main navbar */}
        <div className="flex items-center justify-between py-4 px-6">
          {/* Left section - Logo and Navigation */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-primary" />
              <Link to="/" className="text-xl font-semibold text-primary">
                HealthCompare
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <Link 
                to="/" 
                className={`text-sm hover:text-primary transition-colors ${location.pathname === "/" ? "text-primary" : "text-gray-600"}`}
              >
                Home
              </Link>
              <Link 
                to="/comparison" 
                className={`text-sm hover:text-primary transition-colors ${location.pathname === "/comparison" ? "text-primary" : "text-gray-600"}`}
              >
                Compare
              </Link>
              <Link 
                to="/lab-tests" 
                className={`text-sm hover:text-primary transition-colors ${location.pathname === "/lab-tests" ? "text-primary" : "text-gray-600"}`}
              >
                Lab Tests
              </Link>
              <Link 
                to="/dashboard" 
                className={`text-sm hover:text-primary transition-colors ${location.pathname === "/dashboard" ? "text-primary" : "text-gray-600"}`}
              >
                Dashboard
              </Link>
            </div>
          </div>

          {/* Right section - Search and Sign In */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="search"
                placeholder="Search doctors, specialties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 bg-gray-50 border-gray-200"
              />
            </div>
            <Link to="/login">
              <Button 
                variant="default" 
                className="bg-primary text-white hover:bg-primary/90"
              >
                Sign In
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu content */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t px-6 pb-4">
            <form onSubmit={handleSearch} className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="search"
                placeholder="Search doctors, specialties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 bg-gray-50 border-gray-200"
              />
            </form>
            <nav className="mt-4 flex flex-col gap-3">
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/" className={`py-2 ${location.pathname === "/" ? "text-primary" : "text-gray-700"}`}>Home</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/comparison" className={`py-2 ${location.pathname === "/comparison" ? "text-primary" : "text-gray-700"}`}>Compare</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/lab-tests" className={`py-2 ${location.pathname === "/lab-tests" ? "text-primary" : "text-gray-700"}`}>Lab Tests</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} to="/dashboard" className={`py-2 ${location.pathname === "/dashboard" ? "text-primary" : "text-gray-700"}`}>Dashboard</Link>
            </nav>
            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="mt-4 w-full bg-primary text-white hover:bg-primary/90">Sign In</Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;