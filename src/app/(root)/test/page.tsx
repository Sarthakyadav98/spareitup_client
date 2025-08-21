'use client';

import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Counter } from '@/components/Counter';
import { useState } from 'react';

export default function Test() {
  const [activeTab, setActiveTab] = useState('components');
  const [testResults, setTestResults] = useState<string[]>([]);

  const runTest = (testName: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setTestResults(prev => [...prev, `${timestamp}: ${testName} - PASSED`]);
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const tabs = [
    { id: 'components', label: 'Components' },
    { id: 'state', label: 'State Management' },
    { id: 'routing', label: 'Routing' },
    { id: 'forms', label: 'Forms' }
  ];

  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Test Page</h1>
        <p className="text-xl text-gray-600">
          Interactive testing environment for components and functionality
        </p>
      </section>

      <section>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {activeTab === 'components' && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Button Variants</h3>
            <div className="space-y-2">
              <Button variant="primary" onClick={() => runTest('Primary Button')}>
                Primary
              </Button>
              <Button variant="secondary" onClick={() => runTest('Secondary Button')}>
                Secondary
              </Button>
              <Button variant="outline" onClick={() => runTest('Outline Button')}>
                Outline
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Button Sizes</h3>
            <div className="space-y-2">
              <Button size="sm" onClick={() => runTest('Small Button')}>
                Small
              </Button>
              <Button size="md" onClick={() => runTest('Medium Button')}>
                Medium
              </Button>
              <Button size="lg" onClick={() => runTest('Large Button')}>
                Large
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Card Component</h3>
            <p className="text-gray-600 mb-4">
              This card demonstrates the Card component styling and layout.
            </p>
            <Button variant="outline" onClick={() => runTest('Card Component')}>
              Test Card
            </Button>
          </Card>
        </section>
      )}

      {activeTab === 'state' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Counter Component</h3>
            <Counter />
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Test Results</h3>
            <div className="space-y-2">
              <Button variant="outline" onClick={clearResults}>
                Clear Results
              </Button>
              <div className="max-h-40 overflow-y-auto bg-gray-50 p-2 rounded">
                {testResults.length === 0 ? (
                  <p className="text-gray-500 text-sm">No test results yet</p>
                ) : (
                  testResults.map((result, index) => (
                    <div key={index} className="text-sm text-gray-700 py-1">
                      {result}
                    </div>
                  ))
                )}
              </div>
            </div>
          </Card>
        </section>
      )}

      {activeTab === 'routing' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Navigation Testing</h3>
            <p className="text-gray-600 mb-4">
              Test the navigation between different pages in the app.
            </p>
            <div className="space-y-2">
              <Button variant="outline" onClick={() => runTest('Navigation Test')}>
                Test Navigation
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Current Route</h3>
            <p className="text-gray-600 mb-4">
              Current page: <strong>/test</strong>
            </p>
            <div className="space-y-2">
              <Button variant="outline" onClick={() => runTest('Route Detection')}>
                Test Route Detection
              </Button>
            </div>
          </Card>
        </section>
      )}

      {activeTab === 'forms' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Form Input Testing</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Test Input
                </label>
                <input
                  type="text"
                  placeholder="Type something..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onChange={() => runTest('Input Change')}
                />
              </div>
              <Button variant="outline" onClick={() => runTest('Form Input Test')}>
                Test Input
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Form Validation</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Required Field
                </label>
                <input
                  type="email"
                  placeholder="Enter email..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <Button variant="outline" onClick={() => runTest('Form Validation')}>
                Test Validation
              </Button>
            </div>
          </Card>
        </section>
      )}
    </div>
  );
}
