import Link from 'next/link';
// هادي دالة (Function) كتجيب السلعة من الـ API
async function getProducts() {
  const res = await fetch('https://fakestoreapi.com/products?limit=8');
  if (!res.ok) throw new Error('Error to bring data');
  return res.json();
}

export default async function ShopPage() {
  const products = await getProducts(); // كنجيبو السلعة هنا مباشرة

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-900 border-r-4 border-blue-600 pr-4">
            Lastest Product
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="h-48 w-full relative mb-4 flex items-center justify-center bg-white">
                  <img  src={product.image}  alt={product.title}  className="h-full object-contain" /> 
                </div>


                

                <h2 className="text-sm font-semibold text-white bg-lime-400 line-clamp-2 mb-2 text-center">
                  {product.category}
                </h2>

                <h2 className="text-sm font-semibold text-gray-700 line-clamp-2 mb-2 text-center">
                  {product.title}
                </h2>

                <h2 className="text-sm font-semibold text-gray-700 bg-amber-200 line-clamp-2 mb-2 text-center">
                  {product.rate}
                </h2>
              </div>
              
              <div className="mt-4">
                <p className="text-xl font-bold text-blue-600 mb-4 text-center">{product.price} $</p>
                <Link 
  href={`/Shop/${product.id}`} 
  className="block text-center w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
>
  product details
  
  </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}