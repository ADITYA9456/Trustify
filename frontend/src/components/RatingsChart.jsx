import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const RatingsChart = ({ ratings = [] }) => {
  // Calculate rating distribution
  const distribution = ratings.reduce(
    (acc, rating) => {
      const star = Math.floor(rating.rating);
      acc[star - 1].count++;
      return acc;
    },
    [
      { name: '1 Star', count: 0, fill: '#ef4444' },
      { name: '2 Stars', count: 0, fill: '#f97316' },
      { name: '3 Stars', count: 0, fill: '#eab308' },
      { name: '4 Stars', count: 0, fill: '#84cc16' },
      { name: '5 Stars', count: 0, fill: '#22c55e' },
    ]
  );

  const totalRatings = ratings.length;

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Rating Distribution</h3>
      {totalRatings === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>No ratings data available yet</p>
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={distribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-5 gap-2 text-center text-sm">
            {distribution.map((item, index) => (
              <div key={index} className="p-2 rounded-lg" style={{ backgroundColor: `${item.fill}20` }}>
                <div className="font-semibold" style={{ color: item.fill }}>
                  {item.count}
                </div>
                <div className="text-gray-600 text-xs">{item.name}</div>
                <div className="text-gray-500 text-xs">
                  ({totalRatings > 0 ? ((item.count / totalRatings) * 100).toFixed(1) : 0}%)
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default RatingsChart;
