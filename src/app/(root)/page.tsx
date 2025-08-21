'use client';

import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Counter } from '@/components/Counter';

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to SpareItUp Test App
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A basic application for testing @app/ and @components/ directories
        </p>
        <Button variant="primary" size="lg">
          Get Started
        </Button>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-2">Component Testing</h3>
          <p className="text-gray-600 mb-4">
            Test various components and their interactions
          </p>
          <Button variant="secondary">Test Components</Button>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-2">State Management</h3>
          <p className="text-gray-600 mb-4">
            Test state management and data flow
          </p>
          <Counter />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-2">Routing</h3>
          <p className="text-gray-600 mb-4">
            Test Next.js app router functionality
          </p>
          <Button variant="outline">Explore Routes</Button>
        </Card>
      </section>

      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold mb-4">App Directory Structure</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">@app/ Directory</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• layout.tsx - Root layout</li>
              <li>• (root)/layout.tsx - Route group layout</li>
              <li>• (root)/page.tsx - Home page</li>
              <li>• about/page.tsx - About page</li>
              <li>• contact/page.tsx - Contact page</li>
              <li>• test/page.tsx - Test page</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">@components/ Directory</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Header.tsx - App header</li>
              <li>• Navigation.tsx - Navigation menu</li>
              <li>• Card.tsx - Reusable card component</li>
              <li>• Button.tsx - Button component</li>
              <li>• Counter.tsx - State management example</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}