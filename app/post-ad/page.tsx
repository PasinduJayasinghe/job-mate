import { Upload } from 'lucide-react';
import Link from 'next/link';

export default function PostAdPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 md:p-8 flex justify-center">
        <div className="w-full max-w-7xl bg-[#f5f5f5] rounded-[3rem] border-4 border-[#00a651] p-8 md:p-16 shadow-sm min-h-[85vh]">
            
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Left Side - Form Fields */}
                <div className="space-y-6">
                    <div className="flex items-center gap-6">
                        <label className="w-40 font-bold text-gray-800 text-lg">Display Name</label>
                        <input 
                            type="text" 
                            className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white" 
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="w-40 font-bold text-gray-800 text-lg">Contact No</label>
                        <input 
                            type="text" 
                            className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white" 
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="w-40 font-bold text-gray-800 text-lg">City</label>
                        <input 
                            type="text" 
                            className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white" 
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="w-40 font-bold text-gray-800 text-lg">Post Code</label>
                        <input 
                            type="text" 
                            className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white" 
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="w-40 font-bold text-gray-800 text-lg whitespace-nowrap">Amount willing to pay</label>
                        <input 
                            type="text" 
                            placeholder="Optional"
                            className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white placeholder:text-gray-400 placeholder:text-center" 
                        />
                    </div>
                </div>

                {/* Right Side - Post Content */}
                <div className="flex flex-col gap-6">
                    {/* Post Title */}
                    <div>
                        <h3 className="text-gray-800 font-bold text-xl mb-3">Post Title</h3>
                        <input 
                            type="text"
                            placeholder="...........Briefly write your requirement....."
                            className="w-full border-2 border-[#00a651] rounded-xl p-4 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white placeholder:text-gray-400 placeholder:text-center"
                        />
                    </div>

                    {/* Description */}
                    <div className="flex-grow">
                        <h3 className="text-gray-800 font-bold text-xl mb-3">Description</h3>
                        <textarea 
                            placeholder="...........write your exact requirement that need to be done from service provider....."
                            className="w-full h-64 border-2 border-[#00a651] rounded-xl p-4 resize-none focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white placeholder:text-gray-400 placeholder:text-center"
                        ></textarea>
                    </div>

                    {/* Upload Section */}
                    <div className="bg-white border-2 border-gray-300 rounded-xl p-6 flex items-center justify-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors">
                        <Upload className="w-6 h-6 text-gray-700" />
                        <span className="text-gray-800 font-medium text-lg">Upload Image or video reference</span>
                    </div>

                    {/* Post Button */}
                    <div className="flex justify-end mt-4">
                        <button className="bg-[#00a651] text-white font-bold px-16 py-3 rounded-lg shadow hover:bg-[#008f45] transition-colors text-lg uppercase tracking-wide">
                            POST AD
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
