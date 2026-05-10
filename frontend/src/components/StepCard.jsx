import React from 'react';

const StepCard = ({ item, type = 'phase', isActive, isCompleted, isLast }) => {
  // Handle different data shapes for phases and registration steps
  const number = type === 'phase' ? item.phase_number : item.step_number;
  const { title, description } = item;
  const subtitle = type === 'phase' ? item.key_body : null;
  const meta = type === 'phase' ? item.duration : null;
  const tip = type === 'step' ? item.tip : null;
  const actionUrl = type === 'step' ? item.action_url : null;

  return (
    <div className="flex gap-4">
      {/* Left Column: Circle and Connector Line */}
      <div className="flex flex-col items-center">
        <div 
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 shrink-0
            ${isActive ? 'bg-[#FF6B00] text-white' : 
              isCompleted ? 'bg-transparent border border-[#FF6B00] text-[#FF6B00]' : 
              'bg-[#1A1A1A] border border-[#2A2A2A] text-[#888888]'}`}
        >
          {isCompleted ? '✓' : number}
        </div>
        {!isLast && (
          <div className="w-0.5 flex-1 border-l-2 border-[#2A2A2A] my-1"></div>
        )}
      </div>

      {/* Right Column: Content */}
      <div className={`${isLast ? 'pb-4' : 'pb-10'} flex-1`}>
        {subtitle && (
          <div className="text-[#FF6B00] text-[10px] uppercase tracking-wider mb-1 font-semibold">
            {subtitle}
          </div>
        )}
        <div className="text-white font-medium text-base mb-1">
          {title}
        </div>
        <p className="text-[#888888] text-sm leading-relaxed">
          {description}
        </p>
        
        {tip && (
          <p className="text-[#888888] text-xs italic mt-2">
            💡 {tip}
          </p>
        )}

        {actionUrl && (
          <a 
            href={actionUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#FF6B00] text-xs font-medium mt-3 inline-flex items-center hover:underline"
          >
            Visit Portal <span className="ml-1">→</span>
          </a>
        )}

        {meta && (
          <div className="text-[10px] bg-[#1A1A1A] border border-[#2A2A2A] rounded px-2 py-0.5 text-[#888888] mt-2 inline-block">
            {meta}
          </div>
        )}
      </div>
    </div>
  );
};

export default StepCard;
