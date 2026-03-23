// app/shop/[id]/loading.js
export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto p-10 animate-pulse">
      <div className="flex flex-col md:flex-row gap-10 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        
        {/* بلاصة التصويرة (Skeleton) */}
        <div className="w-full md:w-1/2 h-80 bg-gray-200 rounded-xl"></div>

        {/* بلاصة المعلومات (Skeleton) */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="h-6 w-20 bg-gray-200 rounded-full"></div> {/* Category */}
          <div className="h-10 w-full bg-gray-200 rounded-lg"></div> {/* Title */}
          <div className="space-y-3">
            <div className="h-4 w-full bg-gray-200 rounded"></div> {/* Description line 1 */}
            <div className="h-4 w-full bg-gray-200 rounded"></div> {/* Description line 2 */}
            <div className="h-4 w-2/3 bg-gray-200 rounded"></div> {/* Description line 3 */}
          </div>
          <div className="flex items-center justify-between border-t pt-6">
            <div className="h-10 w-24 bg-gray-200 rounded-lg"></div> {/* Price */}
            <div className="h-12 w-32 bg-gray-200 rounded-xl"></div> {/* Button */}
          </div>
        </div>
      </div>
    </div>
  );
}