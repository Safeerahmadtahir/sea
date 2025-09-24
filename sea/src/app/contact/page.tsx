const Contact = () => {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Contact Us</h1>
        <p className="text-lg text-gray-600 mb-8">
          Get in touch with us. We'd love to hear from you.
        </p>
        <p className="text-gray-700 mb-4">Email: info@example.com</p>
        <p className="text-gray-700 mb-8">Phone: (123) 456-7890</p>
        <a href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Back to Home</a>
      </div>
    </div>
  );
};

export default Contact;