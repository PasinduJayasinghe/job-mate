import Link from 'next/link';
import { User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-[#00a651] px-6 py-3 flex justify-between items-center shadow-md">
      {/* Logo Area */}
      <Link href="/" className="flex items-center bg-white px-3 py-1 rounded shadow-sm">
         {/* Placeholder for logo - mimicking the white box look */}
         <div className="flex items-center gap-1">
            {/* Icon placeholder if needed, for now just text to match the 'JobMate' look */}
            <span className="text-[#00a651] font-bold text-2xl tracking-tight">
              JobMate
            </span>
         </div>
      </Link>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <Link href="/login" className="flex items-center gap-2 text-white hover:text-gray-100 font-medium text-lg">
          <User className="w-6 h-6" />
          <span>Login</span>
        </Link>
        
        <Link 
          href="/post-ad" 
          className="bg-[#ffc107] hover:bg-[#ffca2c] text-black font-bold px-6 py-2 rounded shadow-sm transition-colors text-sm tracking-wide"
        >
          POST YOUR AD
        </Link>
      </div>
    </nav>
  );
}
