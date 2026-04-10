/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TaskList from './components/TaskList';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-lime-400 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <TaskList />
      </main>
      <Footer />
    </div>
  );
}

