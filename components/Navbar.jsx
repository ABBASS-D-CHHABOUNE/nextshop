// components/Navbar.js
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className='flex flex-row justify-between items-center p-6 bg-white shadow-sm '>
        

        {/* Logo */}

        <div>
            <h1>NextShop</h1>
        </div>
        
    <nav className='flex justify-center items-center gap-3'>

      
        <Link href="/" className="hover:text-blue-500 transition">Home</Link>
        <Link href="/Shop" className="hover:text-blue-500 transition">Shop</Link>
      
    </nav>

    <div>
        <button className='bg-red-500 text-amber-50 p-3 rounded-xl'>Promotion</button>
    </div>

    </header>
  );
}