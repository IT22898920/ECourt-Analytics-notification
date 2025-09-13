export default function DashboardCard({ title, value, icon, trend, percentage, subtitle }) {
  return (
    <div className="bg-[#fdf2f2] rounded-xl p-6 shadow-lg border border-[#fbd5d5] hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-sm font-medium text-[#981b1b] uppercase tracking-wider">{title}</h2>
          {subtitle && (
            <p className="text-xs text-[#f8b4b4] mt-1">{subtitle}</p>
          )}
        </div>
        <div className="p-2 rounded-lg bg-[#fde8e8] text-[#981b1b]">
          {icon}
        </div>
      </div>
      
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-[#771d1d]">{value}</p>
        
        {trend && (
          <div className={`flex items-center text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            )}
            {percentage}%
          </div>
        )}
      </div>
      
      {/* Progress bar indicator (optional) */}
      {percentage && (
        <div className="mt-4">
          <div className="w-full bg-[#fbd5d5] rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
          </div>
        </div>
      )}
      
      {/* Footer with additional context */}
      <div className="mt-4 pt-3 border-t border-[#fbd5d5]">
        <p className="text-xs text-[#f8b4b4]">
          Updated recently
        </p>
      </div>
    </div>
  );
}