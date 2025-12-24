import { User } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 flex items-center justify-center p-4 md:p-8">
       {/* The card container */}
       <div className="w-full max-w-6xl bg-[#f5f5f5] rounded-[3rem] border border-[#00a651] p-8 md:p-16 shadow-sm">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-32">
             
             {/* Login Section */}
             <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-8 text-gray-600">
                   <User className="w-8 h-8 fill-gray-600" />
                   <span className="text-xl font-normal">Login</span>
                </div>

                <form className="space-y-6 w-full max-w-md">
                   <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <label className="w-28 font-bold text-gray-700 text-lg">Username</label>
                      <input 
                        type="text" 
                        className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white"
                      />
                   </div>
                   <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <label className="w-28 font-bold text-gray-700 text-lg">Password</label>
                      <input 
                        type="password" 
                        className="flex-1 border-2 border-[#00a651] rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#00a651] bg-white"
                      />
                   </div>
                   
                   <div className="flex justify-center md:justify-end mt-8">
                      <button className="bg-[#1b7030] text-white px-10 py-2 rounded shadow hover:bg-[#155d27] transition-colors text-lg">
                         login
                      </button>
                   </div>
                </form>
             </div>

             {/* Create Account Section */}
             <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-2 mb-8 text-gray-600 w-full">
                   <User className="w-8 h-8 fill-gray-600" />
                   <span className="text-xl font-normal">Create Account</span>
                </div>

                <div className="space-y-6 w-full max-w-xs flex flex-col items-center">
                   <Link href="/create-account-client" className="w-full">
                      <button className="w-full border-2 border-[#00a651] bg-white text-black py-3 rounded-xl text-xl font-normal hover:bg-gray-50 transition-colors shadow-sm">
                          Client
                      </button>
                   </Link>
                   <Link href="/create-account-service-provider" className="w-full">
                      <button className="w-full border-2 border-[#00a651] bg-white text-black py-3 rounded-xl text-xl font-normal hover:bg-gray-50 transition-colors shadow-sm">
                          Service Provider
                      </button>
                   </Link>
                </div>
             </div>

          </div>
       </div>
    </div>
  );
}
