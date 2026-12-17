import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const colors = { pending: '#aeb8c8', inProgress: '#8b7cf6', completed: '#56c5a5' };

export default function TaskChart({ stats }) {
  const data = [
    { name: 'To do', value: stats.pending, color: colors.pending },
    { name: 'In progress', value: stats.inProgress, color: colors.inProgress },
    { name: 'Completed', value: stats.completed, color: colors.completed }
  ].filter((item) => item.value > 0);

  return (
    <div className="chart-card">
      <div className="section-heading">
        <div><h2>Task progress</h2><p>A snapshot of your workload</p></div>
        <span className="chart-period">All time</span>
      </div>
      {stats.total === 0 ? (
        <div className="chart-empty">Your progress will show here once you add tasks.</div>
      ) : (
        <div className="chart-content">
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="91%" paddingAngle={4} stroke="none">
                  {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-center"><strong>{stats.total}</strong><span>total tasks</span></div>
          </div>
          <div className="chart-legend">
            {[
              { label: 'To do', value: stats.pending, color: colors.pending },
              { label: 'In progress', value: stats.inProgress, color: colors.inProgress },
              { label: 'Completed', value: stats.completed, color: colors.completed }
            ].map((item) => (
              <div className="legend-row" key={item.label}>
                <span className="legend-name"><i style={{ backgroundColor: item.color }} />{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
