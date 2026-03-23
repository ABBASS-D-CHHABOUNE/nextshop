import React from 'react';
// Function that brings product by id
async function getProduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!res.ok) throw new Error('Product Not found');
  return res.json();
}

export default async function ProductDetails({ params }) {
  //  Bring id of the  product using params prameter 
  const { id } = await params; 
  const product = await getProduct(id);

  return (
    <div className="max-w-4xl mx-auto p-10">
      <div className="flex flex-col md:flex-row gap-10 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        
        {/* تصويرة المنتج */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-4 bg-gray-50 rounded-xl">
          <img 
            src={product.image} 
            alt={product.title} 
            className="h-80 object-contain mix-blend-multiply hover:scale-105 transition-transform"
          />
        </div>

        {/* معلومات المنتج */}
        <div className="w-full md:w-1/2 space-y-6">
          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-bold">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-800 leading-tight">
            {product.title}
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between border-t pt-6">
            <span className="text-4xl font-extrabold text-blue-600">{product.price} $</span>
            <button className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition shadow-lg">
             Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}