import Image from 'next/image';

interface JobCardProps {
  title: string;
  description: string;
  location: string;
  date?: string;
  imageUrl?: string;
}

export default function JobCard({ title, description, location, date, imageUrl }: JobCardProps) {
  return (
    <div className="border-2 border-[#00a651] rounded-2xl p-4 flex gap-6 bg-white shadow-sm hover:shadow-md transition-shadow mb-4 items-start">
      <div className="w-48 h-32 flex-shrink-0 relative bg-gray-200 rounded-xl overflow-hidden border border-gray-100">
         {imageUrl ? (
            <Image src={imageUrl} alt={title} fill className="object-cover" />
         ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                <span className="text-xs">No Image</span>
            </div>
         )}
      </div>
      
      <div className="flex flex-col justify-between flex-grow h-32 py-1">
        <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">{description}</p>
        </div>
        
        <div className="flex justify-end items-center gap-8 text-sm text-gray-500 mt-auto">
            <span>Location - <span className="text-[#007bff] font-medium">{location}</span></span>
            <span>Date / Time {date}</span>
        </div>
      </div>
    </div>
  );
}
