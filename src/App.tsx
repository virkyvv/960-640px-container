/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4">
      <div 
        id="preview-stage"
        className="bg-black shadow-2xl border border-white/5 relative overflow-hidden"
        style={{ width: '960px', height: '640px' }}
      >
        {/* The user requested JUST the interface, so it remains empty and black as specified */}
      </div>
    </div>
  );
}
