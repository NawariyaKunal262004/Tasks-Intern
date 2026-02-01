import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function SkillHeatmap({ candidates }) {
  // Count how many candidates have each skill
  const skillCounts = {};
  
  candidates.forEach(candidate => {
    candidate.skills.forEach(skill => {
      skillCounts[skill] = (skillCounts[skill] || 0) + 1;
    });
  });

  // Convert to chart data format
  const chartData = Object.entries(skillCounts)
    .map(([skill, count]) => ({
      skill: skill.length > 15 ? skill.substring(0, 15) + '...' : skill,
      fullSkill: skill,
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8); // Show top 8 skills

  return (
    <div style={{ height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="skill" 
            angle={-45} 
            textAnchor="end" 
            height={100}
            interval={0}
            tick={{ fontSize: 10 }}
          />
          <YAxis />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload[0]) {
                const data = payload[0].payload;
                return (
                  <div style={{ 
                    backgroundColor: 'white', 
                    padding: '8px', 
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}>
                    <p style={{ margin: 0, fontWeight: 'bold' }}>{data.fullSkill}</p>
                    <p style={{ margin: 0 }}>Candidates: {data.count}</p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="count" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SkillHeatmap;
