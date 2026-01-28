import React from 'react';

interface DisplayProps {
  value: string;
}

export const Display: React.FC<DisplayProps> = ({ value }) => {
  return (
    <div className="calculator-display">
      <div className="display-text">{value}</div>
    </div>
  );
};
