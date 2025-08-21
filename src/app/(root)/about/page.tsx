'use client';

import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function About() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About SpareItUp</h1>
        <p className="text-xl text-gray-600">
          A test application for exploring Next.js app directory and component architecture
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            To provide a comprehensive testing environment for modern React and Next.js applications.
          </p>
          <Button variant="primary">Learn More</Button>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold mb-4">Technology Stack</h2>
          <ul className="text-gray-600 space-y-2">
            <li>• Next.js 14 with App Router</li>
            <li>• TypeScript</li>
            <li>• Tailwind CSS</li>
            <li>• React Server Components</li>
            <li>• Client Components</li>
          </ul>
        </Card>
      </section>

      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold mb-4">Testing Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-blue-600 font-bold">1</span>
            </div>
            <h3 className="font-semibold">Component Testing</h3>
            <p className="text-sm text-gray-600">Test reusable components</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-green-600 font-bold">2</span>
            </div>
            <h3 className="font-semibold">Routing</h3>
            <p className="text-sm text-gray-600">Test app router functionality</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-purple-600 font-bold">3</span>
            </div>
            <h3 className="font-semibold">State Management</h3>
            <p className="text-sm text-gray-600">Test state and data flow</p>
          </div>
        </div>
      </section>
    </div>
  );
}
