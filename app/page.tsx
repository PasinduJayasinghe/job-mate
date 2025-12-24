import { Search } from 'lucide-react';
import Sidebar from './components/Sidebar';
import JobCard from './components/JobCard';

export default function Home() {
  return (
    <main className="container mx-auto px-6 py-8">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8">
        <button className="bg-[#00a651] text-white font-bold py-2 px-8 rounded shadow hover:bg-[#008f45] transition-colors uppercase tracking-wide">
          MY POST
        </button>

        <div className="relative w-full max-w-xl">
          <input 
            type="text" 
            placeholder="What are you looking for?" 
            className="w-full border border-gray-300 rounded-full py-3 pl-6 pr-14 focus:outline-none focus:border-[#00a651] shadow-sm text-gray-700"
          />
          <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#ffc107] p-2 rounded-full text-black hover:bg-[#ffca2c] transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex border-t border-gray-200 pt-8">
        <Sidebar />
        
        <div className="flex-grow pl-8 border-l border-gray-200">
           {/* Job List */}
           <JobCard 
             title="Looking for an electrician for house wiring"
             description="Looking for an electrician to handle the wiring for a two-story house with 3 bedrooms and 2 bathrooms"
             location="Hatfield"
             date=""
             // imageUrl="/placeholder-electrician.jpg" 
           />
           <JobCard 
             title="Need a plumber to fix a tub"
             description="Looking for an electrician to handle the wiring for a two-story house with 3 bedrooms and 2 bathrooms"
             location="Hatfield"
             date=""
             // imageUrl="/placeholder-plumber.jpg"
           />
        </div>
      </div>
    </main>
  );
}
