const About = () => {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">About Us</h1>
        <p className="text-lg text-gray-600 mb-8">
          My name is Safeer Rajput. I am passionate about technology and programming, especially web development using modern frameworks like Next.js and TypeScript. I enjoy creating clean, professional, and responsive websites with Tailwind CSS. I am always eager to learn new skills, explore innovative solutions, and work on projects that challenge my abilities and help me grow as a developer."
        </p>
        <a href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Back to Home</a>
      </div>
    </div>
  );
};

export default About;