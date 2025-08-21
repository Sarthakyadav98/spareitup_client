'use client';

import { useState } from 'react';
import { Button } from './Button';

export function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="text-2xl font-bold text-gray-900">{count}</div>
      <div className="flex space-x-2">
        <Button variant="outline" size="sm" onClick={decrement}>
          -
        </Button>
        <Button variant="outline" size="sm" onClick={reset}>
          Reset
        </Button>
        <Button variant="outline" size="sm" onClick={increment}>
          +
        </Button>
      </div>
    </div>
  );
}
