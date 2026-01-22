import Image from "next/image";
import Link from "next/link";

const essentials = [
  { title: "Daily Essentials", img: "/basket.png" },
  { title: "Vegetables", img: "/vegetables.png" },
  { title: "Fruits", img: "/fruits.png" },
  { title: "Strawberry", img: "/strawberry.png" },
  { title: "Mango", img: "/mango.png" },
  { title: "Cherry", img: "/cherry.png" },
];

export default function DailyEssentials() {
  return (
    <section  className="bg-white">
    <div className="pb-20 max-w-7xl mx-auto px-5 py-8 bg-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-2 mb-7">
        <div className="relative w-full sm:w-auto mb-2 sm:mb-0">
          <h2 className="text-lg font-semibold text-gray-700">
            Daily <span className="text-[#0095DA]">Essentials</span>
          </h2>

          {/* Blue Underline Bar */}
          <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-[#0095DA] rounded"></div>
        </div>

        <Link
          href="/products"
          className="text-sm text-gray-500 hover:text-[#0095DA] flex items-center gap-1"
        >
          View All →
        </Link>
      </div>

      {/* Responsive Cards */}
      <div className="flex flex-wrap gap-4">
        {essentials.map((item, index) => (
          <div
            key={index}
            className="text-center flex-1 min-w-[120px] sm:min-w-[150px] md:min-w-[180px] lg:min-w-0 lg:flex-1"
          >
            {/* Image inside border */}
            <div
              className={`w-full bg-gray-50 rounded-xl p-4 flex items-center justify-center border transition
              ${index === 0 ? "border-[#0095DA] shadow-sm" : "hover:shadow-md border-gray-200"}
              `}
            >
              <div className="w-28 h-28 relative">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Name and Offer outside the border */}
            <h4 className="text-base font-medium text-gray-700 mt-2">{item.title}</h4>
            <p className="text-sm text-gray-500">{`UP to 50% OFF`}</p>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
