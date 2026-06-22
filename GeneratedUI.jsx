import React from "react";

function GeneratedUI() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-4 border-b-2 border-gray-100 max-w-6xl mx-auto">
        <div className="border-2 border-black px-4 py-1 font-bold">Logo</div>
        <div className="flex space-x-6">
          <a href="#" className="border-2 border-black px-4 py-0.5 font-medium">Home</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto mt-8 p-8 border-2 border-gray-300 relative bg-gray-50 flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="absolute inset-0 pointer-events-none opacity-10">
           <div className="w-full h-full border-[1px] border-black rotate-[-15deg] absolute"></div>
           <div className="w-full h-full border-[1px] border-black rotate-[15deg] absolute"></div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">HERO SECTION</h1>
        <p className="text-xl text-gray-600 mb-8">Header text & subheading</p>
        <button className="border-2 border-black px-8 py-3 font-bold hover:bg-black hover:text-white transition-colors">
          CTA Button
        </button>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 border-2 border-gray-300">
        <div className="p-8 border-b-2 md:border-b-0 md:border-r-2 border-gray-300">
          <h2 className="text-2xl font-bold mb-4">Feature 1</h2>
          <div className="flex gap-4">
            <div className="w-20 h-20 border-2 border-black flex items-center justify-center bg-gray-100">
              <div className="w-8 h-8 rounded-full border-2 border-black"></div>
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-2 bg-gray-300 w-full"></div>
              <div className="h-2 bg-gray-300 w-3/4"></div>
              <div className="h-2 bg-gray-200 w-5/6"></div>
            </div>
          </div>
        </div>
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-4">Feature 2</h2>
          <div className="flex gap-4">
            <div className="w-20 h-20 border-2 border-black flex items-center justify-center bg-gray-100">
              <div className="w-8 h-8 rotate-45 border-2 border-black"></div>
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-2 bg-gray-300 w-full"></div>
              <div className="h-2 bg-gray-300 w-3/4"></div>
              <div className="h-2 bg-gray-200 w-5/6"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-6xl mx-auto mt-8 p-8 border-2 border-gray-300">
        <h2 className="text-2xl font-bold mb-6">Testimonials</h2>
        <div className="flex items-center gap-4">
          <button className="p-2">&lt;</button>
          <div className="flex flex-1 gap-4 overflow-hidden">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-1 min-w-[200px] border-2 border-gray-300 p-4 flex gap-3">
                <div className="w-10 h-10 border-2 border-black bg-gray-100 rounded-sm shrink-0"></div>
                <div className="space-y-2 w-full">
                  <div className="h-1.5 bg-gray-300 w-full"></div>
                  <div className="h-1.5 bg-gray-200 w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
          <button className="p-2">&gt;</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-8 mb-12 p-6 border-2 border-gray-300 bg-gray-50">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <div className="flex space-x-3 mb-4">
              <div className="w-6 h-6 border-2 border-black bg-white"></div>
              <div className="w-6 h-6 border-2 border-black bg-white"></div>
              <div className="w-6 h-6 border-2 border-black bg-white"></div>
              <div className="w-6 h-6 border-2 border-black bg-white"></div>
            </div>
            <p className="text-sm font-medium">Copyright 2024</p>
          </div>
          <div className="text-right mt-6 md:mt-0">
            <p className="font-bold mb-2">Social Links</p>
            <div className="flex space-x-3">
              <div className="w-8 h-8 border-2 border-black flex items-center justify-center font-bold">f</div>
              <div className="w-8 h-8 border-2 border-black flex items-center justify-center font-bold">t</div>
              <div className="w-8 h-8 border-2 border-black flex items-center justify-center font-bold">in</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default GeneratedUI;
