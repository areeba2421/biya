"use client";

export default function CourseWebsite() {
  const courses = [
    {
      id: 1,
      title: "Web Development Bootcamp",
      desc: "Learn HTML, CSS, JavaScript, and React from scratch.",
      price: 99,
      img: "web.jpg",
    },
    {
      id: 2,
      title: "Data Science with Python",
      desc: "Master data analysis, visualization, and machine learning.",
      price: 120,
      img: "pyton.jpg",
    },
    {
      id: 3,
      title: "UI/UX Design Fundamentals",
      desc: "Create stunning user interfaces and smooth user experiences.",
      price: 80,
      img: "dd.jpg",
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 shadow-md fixed top-0 w-full z-50">
        <nav className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img
              src="web.jpg"
              alt="Logo"
              className="w-10 h-10 rounded-full shadow-md"
            />
            <h1 className="text-2xl font-bold">EduLearn</h1>
          </div>

          <div className="space-x-4 font-medium">
            <a href="#home" className="hover:text-yellow-300">Home</a>
            <a href="#courses" className="hover:text-yellow-300">Courses</a>
            <a href="#features" className="hover:text-yellow-300">Features</a>
            <a href="#about" className="hover:text-yellow-300">About</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="text-center py-20 bg-gradient-to-r from-purple-100 to-indigo-100">
          <h2 className="text-5xl font-extrabold mb-4 text-indigo-700">Welcome to EduLearn</h2>
          <p className="text-lg text-gray-700 mb-6">
            Learn new skills anytime, anywhere with our online courses.
          </p>
          <img
            src="xi.jpg"
            alt="Learning"
            className="rounded-xl shadow-lg mx-auto mt-8"
          />
        </section>

        {/* Courses Section */}
        <section id="courses" className="py-16 container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-indigo-700">Popular Courses</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition"
              >
                <img
                  src={course.img}
                  alt={course.title}
                  className="rounded-lg w-full h-40 object-cover"
                />
                <h3 className="text-xl font-semibold mt-4">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{course.desc}</p>
                <p className="text-indigo-600 font-bold mb-3">${course.price}</p>
                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
                  Enroll Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 bg-white">
          <div className="container mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 shadow rounded-lg hover:bg-indigo-50">
              <h3 className="text-xl font-semibold mb-2">Expert Mentors</h3>
              <p className="text-gray-600">Learn from industry experts with years of experience.</p>
            </div>
            <div className="p-6 shadow rounded-lg hover:bg-indigo-50">
              <h3 className="text-xl font-semibold mb-2">Flexible Learning</h3>
              <p className="text-gray-600">Study at your own pace with lifetime access to courses.</p>
            </div>
            <div className="p-6 shadow rounded-lg hover:bg-indigo-50">
              <h3 className="text-xl font-semibold mb-2">Certification</h3>
              <p className="text-gray-600">Get certified and boost your career opportunities.</p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="text-center py-16 bg-gradient-to-r from-indigo-50 to-purple-50">
          <h2 className="text-3xl font-bold mb-4 text-indigo-700">About EduLearn</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            EduLearn is an online platform designed to help learners gain practical skills in technology, design, and business. 
            Our mission is to make education affordable and accessible to everyone worldwide.
          </p>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 bg-gray-50">
          <div className="max-w-lg mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 text-indigo-700">Contact Us</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border rounded-lg"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border rounded-lg"
              />
              <textarea
                placeholder="Your Message"
                className="w-full p-3 border rounded-lg"
                rows={4}
              />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                Send
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center p-4">
        <p>© 2025 EduLearn. All rights reserved.</p>
      </footer>
    </div>
  );
}
