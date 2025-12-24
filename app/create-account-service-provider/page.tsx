import { User, Upload } from 'lucide-react';
import Link from 'next/link';

export default function CreateAccountServiceProvider() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Custom Header for this page */}
      <nav className="bg-[#00a651] px-6 py-3 flex justify-between items-center shadow-md">
        <Link href="/" className="flex items-center bg-white px-3 py-1 rounded shadow-sm">
           <div className="flex items-center gap-1">
              <span className="text-[#00a651] font-bold text-2xl tracking-tight">
                JobMate
              </span>
           </div>
        </Link>
        <div>
            <button className="bg-[#00a651] border-2 border-[#ffc107] text-white font-bold px-6 py-2 rounded shadow-sm text-lg">
                Service Provider Registration
            </button>
        </div>
      </nav>

      <div className="p-4 md:p-8 flex justify-center">
        <div className="w-full max-w-7xl bg-[#f5f5f5] rounded-[3rem] border border-[#00a651] p-8 md:p-12 shadow-sm min-h-[80vh] relative">
            
            <div className="flex items-center gap-2 mb-8 text-gray-600">
                <User className="w-8 h-8 fill-gray-600" />
                <span className="text-xl font-normal">Create Account</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
                {/* Left Side - Form */}
                <form className="space-y-5 w-full max-w-lg">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <label className="w-32 font-bold text-gray-700 text-lg">First Name</label>
                        <input type="text" className="flex-1 border-2 border-[#00a651] rounded-lg p-2 focus:outline-none bg-white" />
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <label className="w-32 font-bold text-gray-700 text-lg">Last Name</label>
                        <input type="text" className="flex-1 border-2 border-[#00a651] rounded-lg p-2 focus:outline-none bg-white" />
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <label className="w-32 font-bold text-gray-700 text-lg">City / Town</label>
                        <input type="text" className="flex-1 border-2 border-[#00a651] rounded-lg p-2 focus:outline-none bg-white" />
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <label className="w-32 font-bold text-gray-700 text-lg">Phone Number</label>
                        <input type="text" className="flex-1 border-2 border-[#00a651] rounded-lg p-2 focus:outline-none bg-white" />
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <label className="w-32 font-bold text-gray-700 text-lg">Mail ID</label>
                        <input type="email" className="flex-1 border-2 border-[#00a651] rounded-lg p-2 focus:outline-none bg-white" />
                    </div>

                    <div className="flex justify-center md:justify-end mt-8 pt-4">
                        <button className="bg-[#1b7030] text-white px-12 py-2 rounded shadow hover:bg-[#155d27] transition-colors text-lg">
                            Create Account
                        </button>
                    </div>
                </form>

                {/* Right Side - Profile */}
                <div className="flex flex-col items-center w-full">
                    <h3 className="text-gray-700 font-bold text-xl mb-4">Personal Profile</h3>
                    <div className="w-full h-full min-h-[300px] bg-white rounded-[2rem] shadow-sm p-6">
                        {/* Placeholder for profile content or text area */}
                        <textarea 
                            className="w-full h-full resize-none focus:outline-none text-gray-600"
                            placeholder="Write about yourself..."
                        ></textarea>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
