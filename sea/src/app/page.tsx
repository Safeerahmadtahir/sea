const Home = () => {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Welcome to Our Website</h1>
        <img
          src="/meri.jpg"
          alt="Website Logo"
          className="w-80 h-40 mx-auto mb-8 border-2 border-gray-300 rounded-lg shadow-lg"
        />
        <p className="text-lg text-gray-600">Discover more about us on our pages.</p>
        <div className="mt-8 space-x-4">
          <a href="/about" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">About</a>
          <a href="/contact" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">Contact</a>
        </div>
      </div>
    </div>
  );
};

export default Home;
