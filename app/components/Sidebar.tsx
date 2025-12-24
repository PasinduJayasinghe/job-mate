import { Wrench, Zap, Hammer, Home, Flame, Grid3X3, HardHat } from 'lucide-react';

const categories = [
  { name: 'Plumbers', icon: Wrench },
  { name: 'Electrician', icon: Zap },
  { name: 'Carpenter', icon: Hammer },
  { name: 'Roofer', icon: Home },
  { name: 'Welder', icon: Flame },
  { name: 'Bricklayer/Mason', icon: Grid3X3 },
];

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 pr-6">
      {/* Filters */}
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Select Location</label>
        <select className="w-full border border-gray-300 rounded p-2 bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#00a651]">
          <option>All</option>
          <option>London</option>
          <option>Manchester</option>
          <option>Birmingham</option>
        </select>
      </div>

      <div className="mb-8">
        <label className="block text-gray-700 font-medium mb-2">Sort result by</label>
        <select className="w-full border border-gray-300 rounded p-2 bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#00a651]">
          <option>Date: Newest on top</option>
          <option>Date: Oldest on top</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-gray-700 font-medium text-lg mb-4">All Categories</h3>
        <ul className="space-y-4">
          {categories.map((cat) => (
            <li key={cat.name}>
              <button className="flex items-center gap-3 text-[#00a651] hover:text-[#008f45] transition-colors font-medium w-full text-left">
                <cat.icon className="w-5 h-5" />
                <span>{cat.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
