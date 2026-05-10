import React, { useState, useEffect } from 'react';
import { getTimeline } from '../lib/api';
import StepCard from '../components/StepCard';

const Timeline = () => {
  const [phases, setPhases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        const data = await getTimeline();
        setPhases(data);
      } catch (error) {
        console.error('Failed to fetch timeline:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTimeline();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-[#888888] text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-white text-2xl font-semibold mb-2">How India Votes</h1>
        <p className="text-[#888888] text-sm">The 6 phases of a general election</p>
      </header>

      <div className="flex flex-col">
        {phases.map((phase, index) => (
          <StepCard 
            key={phase.id}
            item={phase}
            type="phase"
            isActive={false}
            isCompleted={false}
            isLast={index === phases.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export default Timeline;
