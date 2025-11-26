import Navbar from "./component/Navbar";

import { useEffect, useState } from "react";

const API_URL = "https://full-api-umer.vercel.app/"; // ← Change to your API

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log("API Error:", err));
  }, []);

  return (
    <div className="font-sans scroll-smooth">
      <Navbar />

      {/* ---------------------- HERO SECTION ---------------------- */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white h-screen flex items-center px-12">
        <div>
          <h1 className="text-5xl font-bold">Welcome to Hero Store</h1>
          <p className="mt-4 text-lg w-2/3">
            High quality products delivered with style. Simple, modern and powerful.
          </p>
          <button className="mt-6 px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold">
            Shop Now
          </button>
        </div>
      </section>

      {/* ---------------------- ABOUT SECTION ---------------------- */}
      <section id="about" className="py-20 px-12 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6">About Us</h2>
        <p className="text-center max-w-3xl mx-auto text-gray-700">
          We provide premium products with the best quality and unique designs.
          Our mission is to deliver excellence while keeping things simple and elegant.
        </p>
      </section>

      {/* ---------------------- SERVICES SECTION ---------------------- */}
      <section id="services" className="py-20 px-12">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white shadow rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your products delivered quickly.</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
            <p className="text-gray-600">Top-notch quality in every item.</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-gray-600">We are always here to help.</p>
          </div>
        </div>
      </section>

      {/* ---------------------- PRODUCTS SECTION ---------------------- */}
      <section id="products" className="py-20 px-12 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((item) => (
            <div key={item.id} className="bg-white shadow rounded-lg p-5">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded"
              />
              <h3 className="text-xl font-semibold mt-4">{item.name}</h3>
              <p className="text-gray-600 mt-2">{item.category}</p>
              <p className="font-bold mt-2">Price: ${item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------- CONTACT SECTION ---------------------- */}
      <section id="contact" className="py-20 px-12">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>

        <form className="max-w-xl mx-auto bg-white p-8 shadow rounded-lg">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded mb-4"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded mb-4"
          />
          <textarea
            placeholder="Message"
            className="w-full border p-3 rounded mb-4"
            rows="4"
          ></textarea>

          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold">
            Send Message
          </button>
        </form>
      </section>

      {/* ---------------------- FOOTER ---------------------- */}
      <footer className="py-6 bg-indigo-600 text-white text-center">
        © 2025 Hero Store — All Rights Reserved.
      </footer>

    </div>
  );
}

export default App;
