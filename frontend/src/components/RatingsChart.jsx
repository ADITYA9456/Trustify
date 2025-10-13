
const RatingsChart = ({ ratings = [] }) => {
  // Calculate rating distribution
  const distribution = ratings.reduce(
    (acc, rating) => {
      const star = Math.floor(rating.rating);
      if (star >= 1 && star <= 5) {
        acc[star - 1].count++;
      }
      return acc;
    },
    [
      { name: '1 Star', count: 0, color: '#ef4444', bgColor: '#fee2e2' },
      { name: '2 Stars', count: 0, color: '#f97316', bgColor: '#ffedd5' },
      { name: '3 Stars', count: 0, color: '#eab308', bgColor: '#fef9c3' },
      { name: '4 Stars', count: 0, color: '#84cc16', bgColor: '#ecfccb' },
      { name: '5 Stars', count: 0, color: '#22c55e', bgColor: '#d1fae5' },
    ]
  );

  const totalRatings = ratings.length;
  const maxCount = Math.max(...distribution.map(d => d.count), 1);

  return (
    <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
      
      <h3 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
        📊 Rating Distribution
      </h3>
      
      {totalRatings === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-xl font-bold text-white mb-2">No ratings data yet</p>
          <p className="text-gray-400">Rating distribution will appear here once ratings are received</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Horizontal Bar Chart */}
          {distribution.slice().reverse().map((item, index) => {
            const percentage = totalRatings > 0 ? (item.count / maxCount) * 100 : 0;
            const actualPercentage = totalRatings > 0 ? (item.count / totalRatings) * 100 : 0;
            
            return (
              <div key={index} className="group">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-sm font-bold text-gray-300 w-16">{item.name}</span>
                  <div className="flex-1 h-10 bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700/50 relative">
                    <div
                      className="h-full transition-all duration-500 ease-out flex items-center justify-end px-3 font-bold text-white text-sm"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: item.color,
                        minWidth: item.count > 0 ? '40px' : '0'
                      }}
                    >
                      {item.count > 0 && item.count}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-400 w-16 text-right">
                    {actualPercentage.toFixed(1)}%
                  </span>
                </div>
              </div>
            );
          })}

          {/* Summary Statistics */}
          <div className="mt-8 pt-6 border-t border-slate-700/50">
            <div className="grid grid-cols-5 gap-3">
              {distribution.map((item, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-xl border border-slate-700/50 p-4 text-center hover:scale-105 transition-transform"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <div className="text-3xl font-black mb-1" style={{ color: item.color }}>
                    {item.count}
                  </div>
                  <div className="text-xs font-semibold text-gray-400 mb-1">{item.name}</div>
                  <div className="text-xs text-gray-500">
                    {totalRatings > 0 ? ((item.count / totalRatings) * 100).toFixed(1) : 0}%
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total Count */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              Total Ratings: <span className="font-bold text-white text-lg">{totalRatings}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RatingsChart;

