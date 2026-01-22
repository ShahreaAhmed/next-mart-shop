import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { id: 1, name: "Mobile", img: "/mobile.png", active: true },
  { id: 2, name: "Cosmetics", img: "/cosmetics.jpg", active: false },
  { id: 3, name: "Electronics", img: "/electronics.avif", active: false },
  { id: 4, name: "Furniture", img: "/furniture.webp", active: false },
  { id: 5, name: "Watches", img: "/watch.webp", active: false }, // corrected name based on list
  { id: 6, name: "Decor", img: "/decor.webp", active: false },
  { id: 7, name: "Accessories", img: "/accessories.jpg", active: false },
];

export default function TopCategories() {
  return (

   <section className="bg-white">
    <div className="max-w-7xl mx-auto py-8 px-5">
      {/* Header Section */}
       <div className="flex justify-between items-end border-b border-gray-100 pb-2 mb-7">
        <div className="relative">
          <h2 className="text-2xl font-bold text-gray-500">
            Shop From <span className="text-[#008fcc]">Top Categories</span>
          </h2>
          {/* Blue Underline Bar */}
          <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-[#0095DA] rounded"></div>
        </div> 
        
         <Link href="/products" className="text-sm font-medium text-gray-600 justify-end flex items-center gap-1 hover:text-[#0095DA] transition-colors pb-1">
          View All 
          <span className="text-xs">›</span>
        </Link>
      </div> 


      {/* Categories Grid/Flex */}
      <div className="flex flex-wrap justify-between gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <div key={cat.id} className="group flex flex-col items-center cursor-pointer min-w-[100px]">
            {/* Circle Image Container */}
            <div 
              className={`
                relative w-28 h-28 rounded-full flex items-center justify-center 
                bg-[#F5F5F5] transition-all duration-300
                ${cat.active 
                  ? "border-2 border-[#0095DA] shadow-lg shadow-blue-100" 
                  : "border border-transparent hover:shadow-md hover:bg-gray-100"}
              `}
            >
              <div className="relative w-16 h-16">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-contain p-1"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>

            {/* Category Name */}
            <p className="mt-4 text-sm font-medium text-gray-700 group-hover:text-[#0095DA] transition-colors">
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}