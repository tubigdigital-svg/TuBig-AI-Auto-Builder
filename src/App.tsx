import React, { useMemo, useState } from 'react';
import type { WorkItem, RecordStatus } from './types';

const INITIAL_ITEMS: WorkItem[] = [
  {
    "id": "rec_1",
    "title": "Customer Management System with Add customer · Core workflow configuration",
    "owner": "Operations",
    "priority": "High",
    "status": "Active",
    "createdAt": "2026-12-02T09:00:00Z"
  },
  {
    "id": "rec_2",
    "title": "Connect FastAPI & n8n webhook dispatcher",
    "owner": "Engineering",
    "priority": "Normal",
    "status": "Open",
    "createdAt": "2026-12-02T09:00:00Z"
  }
];

const STATUSES: RecordStatus[] = ["Open","Active","Completed"];

export default function App() {
  const [items, setItems] = useState<WorkItem[]>(INITIAL_ITEMS);
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('Operations');
  const [filter, setFilter] = useState<'All' | RecordStatus>('All');

  const filtered = useMemo(
    () => (filter === 'All' ? items : items.filter((item) => item.status === filter)),
    [items, filter],
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setItems((prev) => [
      {
        id: 'rec_' + Date.now().toString(36),
        title: title.trim(),
        owner: owner.trim() || 'Operations',
        priority: 'Normal',
        status: STATUSES[0],
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setTitle('');
  };

  const cycleStatus = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextIdx = (STATUSES.indexOf(item.status) + 1) % STATUSES.length;
        return { ...item, status: STATUSES[nextIdx] };
      }),
    );
  };

  return (
    <div className="min-h-screen bg-[#071022] text-slate-100 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-white">Customer Management System with Add customer</h1>
          <p className="text-sm text-slate-400 mt-1">Create a Customer Management System with Add customer, Edit customer, Delete customer, Search customers, persistent customer data storage, a</p>
        </header>

        <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add WorkItem description..."
            className="flex-1 rounded-lg bg-[#0f1d36] border border-slate-700 px-4 py-2 text-sm"
          />
          <input
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Owner"
            className="sm:w-40 rounded-lg bg-[#0f1d36] border border-slate-700 px-4 py-2 text-sm"
          />
          <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium">
            Create
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {(['All', ...STATUSES] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium ${filter === tab ? 'bg-blue-600 text-white' : 'bg-[#0f1d36] text-slate-300 border border-slate-800'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <ul className="divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#0f1d36]">
          {filtered.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <div>
                <div className="font-medium text-white">{item.title}</div>
                <div className="text-xs text-slate-400">Owner: {item.owner} · Priority: {item.priority}</div>
              </div>
              <button
                type="button"
                onClick={() => cycleStatus(item.id)}
                className="text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                {item.status}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
