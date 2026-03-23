// app/shop/loading.js
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-blue-600"></div>
      <p className="text-gray-500 font-medium animate-pulse">Loading products, please wait...</p>
    </div>
  );
}
// await new Promise(resolve => setTimeout(resolve, 3000))