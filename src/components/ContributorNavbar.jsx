import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ContributorNavbar = () => {

const token = localStorage.getItem("token");
    let userId = null;
    let userRole = null;

    if (token) {
        try {
            const decoded = jwtDecode(token);
            userId = decoded.userId;
            userRole = decoded.role;
        } catch (error) {
            console.error("Invalid token");
        }
    }

    // ✅ If the user is NOT a contributor, don't show this navbar at all
    if (userRole !== "CONTRIBUTOR") {
        return null; 
    }
    
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/contributor/dashboard" className="flex items-center gap-2">
          <div className="bg-green-600 text-white w-8 h-8 flex items-center justify-center rounded-lg font-black text-xl">
            V
          </div>
          <span className="text-2xl font-black text-gray-900 tracking-tighter uppercase">
            Vaultra
          </span>
        </Link>

        {/* Contributor Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-bold text-gray-500">
          <Link to="/contributor/dashboard" className="hover:text-green-600 transition-colors">
            Browse Causes
          </Link>
          <Link to="/contributor/my-donations" className="hover:text-green-600 transition-colors">
            My Donations
          </Link>
          <Link to="/impact" className="hover:text-green-600 transition-colors">
            Our Impact
          </Link>
        </div>

        {/* Right Side: Profile / Search */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-right mr-2">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contributor</p>
            <p className="text-sm font-bold text-gray-900">User Account</p>
          </div>
          <div className="h-10 w-10 bg-green-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center text-green-700 font-bold">
            C
          </div>
        </div>
      </div>
    </nav>
  );
};

export default ContributorNavbar;