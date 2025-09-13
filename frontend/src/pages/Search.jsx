import { useState } from "react";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFilters, setSearchFilters] = useState({
    caseType: "",
    status: "",
    dateRange: "",
    judge: ""
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Sample search results data
  const sampleResults = [
    {
      id: 1,
      caseNumber: "CR-2023-0456",
      caseTitle: "State vs. Anderson",
      caseType: "Criminal",
      status: "Pending Hearing",
      filingDate: "2023-11-15",
      nextHearing: "2023-12-20",
      judge: "Hon. Martinez",
      department: "Department 12"
    },
    {
      id: 2,
      caseNumber: "CV-2023-0789",
      caseTitle: "Smith vs. Johnson Properties",
      caseType: "Civil",
      status: "In Progress",
      filingDate: "2023-10-22",
      nextHearing: "2024-01-10",
      judge: "Hon. Williams",
      department: "Department 5"
    },
    {
      id: 3,
      caseNumber: "FA-2023-0334",
      caseTitle: "In re: Davis Family Matter",
      caseType: "Family",
      status: "Closed",
      filingDate: "2023-09-05",
      nextHearing: "N/A",
      judge: "Hon. Thompson",
      department: "Department 8"
    },
    {
      id: 4,
      caseNumber: "PR-2023-0112",
      caseTitle: "Estate of Robertson",
      caseType: "Probate",
      status: "In Progress",
      filingDate: "2023-11-30",
      nextHearing: "2023-12-28",
      judge: "Hon. Rodriguez",
      department: "Department 3"
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setSearchResults(sampleResults);
      setIsSearching(false);
    }, 1000);
  };

  const handleFilterChange = (filter, value) => {
    setSearchFilters({
      ...searchFilters,
      [filter]: value
    });
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchFilters({
      caseType: "",
      status: "",
      dateRange: "",
      judge: ""
    });
    setSearchResults([]);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#571414]">Case Search</h1>
          <p className="text-sm text-[#771d1d]">Search through court records and case information</p>
        </div>
        <div className="text-sm text-[#771d1d] bg-[#fde8e8] px-3 py-1 rounded-full">
          {searchResults.length} results found
        </div>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-xl p-5 shadow-lg border border-[#fbd5d5]">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#771d1d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
              placeholder="Search cases by title, number, or party name..."
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              <button
                type="button"
                onClick={clearSearch}
                className="p-1 text-[#771d1d] hover:text-[#571414]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Case Type</label>
              <select
                value={searchFilters.caseType}
                onChange={(e) => handleFilterChange("caseType", e.target.value)}
                className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
              >
                <option value="">All Types</option>
                <option value="civil">Civil</option>
                <option value="criminal">Criminal</option>
                <option value="family">Family</option>
                <option value="probate">Probate</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Status</label>
              <select
                value={searchFilters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="closed">Closed</option>
                <option value="appealed">Appealed</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Date Range</label>
              <select
                value={searchFilters.dateRange}
                onChange={(e) => handleFilterChange("dateRange", e.target.value)}
                className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
              >
                <option value="">Any Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#771d1d] mb-1">Judge</label>
              <select
                value={searchFilters.judge}
                onChange={(e) => handleFilterChange("judge", e.target.value)}
                className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
              >
                <option value="">All Judges</option>
                <option value="williams">Hon. Williams</option>
                <option value="martinez">Hon. Martinez</option>
                <option value="thompson">Hon. Thompson</option>
                <option value="rodriguez">Hon. Rodriguez</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={isSearching || !searchQuery.trim()}
              className="px-6 py-2 bg-[#771d1d] text-white rounded-lg hover:bg-[#571414] transition-colors disabled:opacity-50 flex items-center"
            >
              {isSearching ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search Cases
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Search Results */}
      {searchResults.length > 0 ? (
        <div className="bg-white rounded-xl shadow-lg border border-[#fbd5d5] overflow-hidden">
          <div className="p-5 border-b border-[#fbd5d5]">
            <h2 className="text-lg font-semibold text-[#571414]">Search Results</h2>
            <p className="text-sm text-[#771d1d]">Showing {searchResults.length} cases matching your criteria</p>
          </div>
          
          <div className="divide-y divide-[#fbd5d5]">
            {searchResults.map((caseItem) => (
              <div key={caseItem.id} className="p-5 hover:bg-[#fdf7f7] transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-[#571414]">{caseItem.caseTitle}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        caseItem.caseType === "Civil" ? "bg-blue-100 text-blue-800" :
                        caseItem.caseType === "Criminal" ? "bg-red-100 text-red-800" :
                        caseItem.caseType === "Family" ? "bg-purple-100 text-purple-800" :
                        "bg-yellow-100 text-yellow-800"
                      }`}>
                        {caseItem.caseType}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        caseItem.status === "Pending Hearing" ? "bg-orange-100 text-orange-800" :
                        caseItem.status === "In Progress" ? "bg-blue-100 text-blue-800" :
                        "bg-green-100 text-green-800"
                      }`}>
                        {caseItem.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-[#771d1d] font-medium">Case Number</p>
                        <p className="text-[#571414]">{caseItem.caseNumber}</p>
                      </div>
                      <div>
                        <p className="text-[#771d1d] font-medium">Filed On</p>
                        <p className="text-[#571414]">{new Date(caseItem.filingDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-[#771d1d] font-medium">Next Hearing</p>
                        <p className="text-[#571414]">
                          {caseItem.nextHearing === "N/A" 
                            ? "N/A" 
                            : new Date(caseItem.nextHearing).toLocaleDateString()
                          }
                        </p>
                      </div>
                      <div>
                        <p className="text-[#771d1d] font-medium">Presiding Judge</p>
                        <p className="text-[#571414]">{caseItem.judge}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors" title="View Details">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button className="p-2 text-[#771d1d] hover:bg-[#fde8e8] rounded-lg transition-colors" title="Download Documents">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : searchQuery && !isSearching ? (
        <div className="bg-white rounded-xl p-8 text-center shadow-lg border border-[#fbd5d5]">
          <div className="mx-auto w-16 h-16 rounded-full bg-[#fde8e8] flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#771d1d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-[#571414]">No cases found</h3>
          <p className="text-sm text-[#771d1d] mt-1">Try adjusting your search criteria or filters</p>
        </div>
      ) : null}

      {/* Recent Searches */}
      <div className="bg-white rounded-xl p-5 shadow-lg border border-[#fbd5d5]">
        <h2 className="text-lg font-semibold text-[#571414] mb-4">Recent Searches</h2>
        <div className="flex flex-wrap gap-2">
          {["Smith", "Criminal cases", "2023 filings", "Hon. Williams", "Pending hearings"].map((term, index) => (
            <button
              key={index}
              onClick={() => setSearchQuery(term)}
              className="px-3 py-1 bg-[#fde8e8] text-[#771d1d] rounded-full text-sm hover:bg-[#fbd5d5] transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}