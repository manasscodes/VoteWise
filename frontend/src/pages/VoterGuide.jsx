import React, { useState, useEffect } from 'react';
import { getVoterGuide } from '../lib/api';
import StepCard from '../components/StepCard';

const VoterGuide = () => {
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGuide = async () => {
      try {
        const data = await getVoterGuide();
        setSteps(data);
      } catch (error) {
        console.error('Failed to fetch voter guide:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGuide();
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
        <h1 className="text-white text-2xl font-semibold mb-2">Register to Vote</h1>
        <p className="text-[#888888] text-sm">Step-by-step guide for new voters</p>
      </header>

      <div className="flex flex-col">
        {steps.map((step, index) => (
          <StepCard 
            key={step.id}
            item={step}
            type="step"
            isActive={false}
            isCompleted={false}
            isLast={index === steps.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export default VoterGuide;
