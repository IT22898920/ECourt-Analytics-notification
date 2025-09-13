import { useState } from "react";

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState("case-summary");
  const [dateRange, setDateRange] = useState("month");
  const [startDate, setStartDate] = useState("2023-12-01");
  const [endDate, setEndDate] = useState("2023-12-31");
  const [isGenerating, setIsGenerating] = useState(false);

  // Sample report data
  const reportData = {
    "case-summary": {
      title: "Case Summary Report",
      description: "Overview of all case activities and statuses",
      data: [
        { category: "Cases Filed", count: 120, trend: "+12%", value: "positive" },
        { category: "Cases Resolved", count: 75, trend: "+8%", value: "positive" },
        { category: "Pending Hearings", count: 45, trend: "-5%", value: "negative" },
        { category: "Cases Dismissed", count: 15, trend: "+3%", value: "neutral" },
        { category: "Active Cases", count: 180, trend: "+10%", value: "positive" }
      ]
    },
    "hearing-schedule": {
      title: "Hearing Schedule Report",
      description: "Detailed schedule of upcoming court hearings",
      data: [
        { date: "2023-12-15", hearings: 8, judge: "Hon. Williams", type: "Civil" },
        { date: "2023-12-16", hearings: 5, judge: "Hon. Martinez", type: "Criminal" },
        { date: "2023-12-18", hearings: 12, judge: "Hon. Thompson", type: "Mixed" },
        { date: "2023-12-19", hearings: 7, judge: "Hon. Rodriguez", type: "Civil" },
        { date: "2023-12-20", hearings: 9, judge: "Hon. Williams", type: "Criminal" }
      ]
    },
    "performance-metrics": {
      title: "Performance Metrics Report",
      description: "Court performance and efficiency metrics",
      data: [
        { metric: "Average Case Resolution Time", value: "45 days", trend: "-5 days", target: "40 days" },
        { metric: "Hearing Attendance Rate", value: "92%", trend: "+3%", target: "95%" },
        { metric: "Document Processing Time", value: "3.2 days", trend: "-0.5 days", target: "2.5 days" },
        { metric: "Case Backlog", value: "28 cases", trend: "-4 cases", target: "20 cases" },
        { metric: "User Satisfaction", value: "4.5/5", trend: "+0.3", target: "4.7/5" }
      ]
    }
  };

  const generateReport = () => {
    setIsGenerating(true);
    // Simulate report generation
    setTimeout(() => {
      setIsGenerating(false);
      // In a real application, this would download the report
      alert("Report generated successfully! Would download in a real application.");
    }, 1500);
  };

  const exportReport = (format) => {
    alert(`Exporting report as ${format.toUpperCase()}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#571414]">Court Reports</h1>
          <p className="text-sm text-[#771d1d]">Generate and analyze court performance reports</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={generateReport}
            disabled={isGenerating}
            className="px-4 py-2 bg-[#771d1d] text-white rounded-lg hover:bg-[#571414] transition-colors disabled:opacity-50 flex items-center"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : "Generate Report"}
          </button>
          <div className="relative">
            <button className="px-4 py-2 bg-[#981b1b] text-white rounded-lg hover:bg-[#7a1515] transition-colors flex items-center">
              Export
              <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </button>
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border border-[#fbd5d5] hidden group-hover:block z-10">
              <div className="py-1">
                <button onClick={() => exportReport('pdf')} className="block w-full text-left px-4 py-2 text-sm text-[#771d1d] hover:bg-[#fde8e8]">PDF Format</button>
                <button onClick={() => exportReport('excel')} className="block w-full text-left px-4 py-2 text-sm text-[#771d1d] hover:bg-[#fde8e8]">Excel Format</button>
                <button onClick={() => exportReport('csv')} className="block w-full text-left px-4 py-2 text-sm text-[#771d1d] hover:bg-[#fde8e8]">CSV Format</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Controls */}
      <div className="bg-white rounded-xl p-5 shadow-lg border border-[#fbd5d5]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-medium text-[#771d1d] mb-2">Report Type</label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
            >
              <option value="case-summary">Case Summary</option>
              <option value="hearing-schedule">Hearing Schedule</option>
              <option value="performance-metrics">Performance Metrics</option>
              <option value="financial-report">Financial Report</option>
              <option value="user-activity">User Activity</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[#771d1d] mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          
          {dateRange === "custom" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-2">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#771d1d] mb-2">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full p-2 border border-[#fbd5d5] rounded-lg focus:ring-2 focus:ring-[#771d1d] focus:border-transparent"
                />
              </div>
            </div>
          )}
        </div>
        
        {dateRange !== "custom" && (
          <div className="mt-4 flex space-x-2">
            <span className="text-sm text-[#771d1d] bg-[#fde8e8] px-3 py-1 rounded-full">
              {dateRange === "today" && "December 15, 2023"}
              {dateRange === "week" && "December 10-16, 2023"}
              {dateRange === "month" && "December 1-31, 2023"}
              {dateRange === "quarter" && "October 1 - December 31, 2023"}
              {dateRange === "year" && "January 1 - December 31, 2023"}
            </span>
          </div>
        )}
      </div>

      {/* Report Summary */}
      <div className="bg-white rounded-xl p-5 shadow-lg border border-[#fbd5d5]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-[#571414]">{reportData[selectedReport]?.title}</h2>
          <span className="text-sm text-[#771d1d] bg-[#fde8e8] px-3 py-1 rounded-full">
            Generated: {new Date().toLocaleDateString()}
          </span>
        </div>
        
        <p className="text-[#771d1d] mb-6">{reportData[selectedReport]?.description}</p>
        
        {/* Report Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#fbd5d5]">
                {selectedReport === "case-summary" && (
                  <>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Case Category</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Count</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Trend</th>
                  </>
                )}
                {selectedReport === "hearing-schedule" && (
                  <>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Date</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Hearings</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Presiding Judge</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Case Type</th>
                  </>
                )}
                {selectedReport === "performance-metrics" && (
                  <>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Metric</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Current Value</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Trend</th>
                    <th className="text-left py-3 text-sm font-medium text-[#771d1d]">Target</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#fbd5d5]">
              {reportData[selectedReport]?.data.map((item, index) => (
                <tr key={index} className="hover:bg-[#fdf7f7]">
                  {selectedReport === "case-summary" && (
                    <>
                      <td className="py-3 text-sm text-[#571414] font-medium">{item.category}</td>
                      <td className="py-3 text-sm text-[#771d1d]">{item.count}</td>
                      <td className="py-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.value === "positive" ? "bg-green-100 text-green-800" :
                          item.value === "negative" ? "bg-red-100 text-red-800" :
                          "bg-yellow-100 text-yellow-800"
                        }`}>
                          {item.trend}
                        </span>
                      </td>
                    </>
                  )}
                  {selectedReport === "hearing-schedule" && (
                    <>
                      <td className="py-3 text-sm text-[#571414] font-medium">{new Date(item.date).toLocaleDateString()}</td>
                      <td className="py-3 text-sm text-[#771d1d]">{item.hearings}</td>
                      <td className="py-3 text-sm text-[#771d1d]">{item.judge}</td>
                      <td className="py-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.type === "Civil" ? "bg-blue-100 text-blue-800" :
                          item.type === "Criminal" ? "bg-red-100 text-red-800" :
                          "bg-purple-100 text-purple-800"
                        }`}>
                          {item.type}
                        </span>
                      </td>
                    </>
                  )}
                  {selectedReport === "performance-metrics" && (
                    <>
                      <td className="py-3 text-sm text-[#571414] font-medium">{item.metric}</td>
                      <td className="py-3 text-sm text-[#771d1d]">{item.value}</td>
                      <td className="py-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.trend.includes('+') ? "bg-green-100 text-green-800" :
                          item.trend.includes('-') ? "bg-red-100 text-red-800" :
                          "bg-yellow-100 text-yellow-800"
                        }`}>
                          {item.trend}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-[#771d1d]">{item.target}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Visualizations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl p-5 shadow-lg border border-[#fbd5d5]">
          <h3 className="text-lg font-semibold text-[#571414] mb-4">Case Distribution</h3>
          <div className="space-y-3">
            {[
              { label: "Civil Cases", value: 65, color: "bg-blue-500" },
              { label: "Criminal Cases", value: 25, color: "bg-red-500" },
              { label: "Family Cases", value: 10, color: "bg-purple-500" }
            ].map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-[#771d1d]">{item.label}</span>
                  <span className="text-[#571414] font-medium">{item.value}%</span>
                </div>
                <div className="w-full bg-[#fde8e8] rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${item.color}`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-5 shadow-lg border border-[#fbd5d5]">
          <h3 className="text-lg font-semibold text-[#571414] mb-4">Monthly Case Trends</h3>
          <div className="flex items-end h-32 space-x-1">
            {[40, 65, 50, 75, 60, 80, 65, 90, 75, 85, 70, 95].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-[#981b1b] rounded-t"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-xs text-[#771d1d] mt-1">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}