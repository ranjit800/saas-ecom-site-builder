'use client';

interface ProgressBarProps {
  percentage: number;
  showLabel?: boolean;
  height?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function ProgressBar({ 
  percentage, 
  showLabel = true, 
  height = 'md',
  animated = true 
}: ProgressBarProps) {
  const heightClasses = {
    sm: 'h-2',
    md: 'h-4',
    lg: 'h-6',
  };

  const getColor = () => {
    if (percentage < 34) return 'bg-red-500';
    if (percentage < 67) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="w-full space-y-2">
      {showLabel && (
        <div className="flex justify-between items-center text-sm font-medium text-gray-700">
          <span>Application Progress</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${heightClasses[height]}`}>
        <div
          className={`${getColor()} ${heightClasses[height]} rounded-full ${
            animated ? 'transition-all duration-500 ease-in-out' : ''
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
