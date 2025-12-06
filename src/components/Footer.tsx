export default function Footer() {
  return (
    <div className="w-full bg-[#0F172A] text-white pt-20 pb-10 px-6 md:px-16">
      {/* CTA + Button */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
        <h1 className=" text-4xl md:text-5xl font-extrabold">
          Collect More Sneakers Today
        </h1>
            <div className="w-[341.33px] h-[380px] relative  bottom-50">
          <div className=" absolute w-[246.67px] h-[245.67px] top-60 left-[94.67px] rounded-[66.67px] opacity-75 bg-[#BE185D]"></div>
          <div className=" absolute w-[218.67px] h-[218px] rounded-[40px]  opacity-75 bg-[#A21CAF]"></div>
            <div className=" absolute w-[148px] h-[148px] top-[232px] left-[182.67px] rounded-[66.67px] opacity-75 bg-[#0369A1]"></div>
</div>
        <button className=" border bg-[#0F172A] mt-6 md:mt-0  text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition">
          Sign up now
        </button>
      </div>

      <div className="border-t border-gray-600 pt-10 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Product */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-300">Product</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Pricing</li>
            <li>Overview</li>
            <li>Browse</li>
            <li>Accessibility</li>
            <li>Five</li>
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-300">Solutions</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Brainstorming</li>
            <li>Ideation</li>
            <li>Wireframing</li>
            <li>Research</li>
            <li>Design</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-300">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Contact Us</li>
            <li>Developers</li>
            <li>Documentation</li>
            <li>Integrations</li>
            <li>Reports</li>
          </ul>
        </div>

        {/* Get the App */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-300">Get the App</h3>
          <div className="space-y-3">
            <img
              src="https://cdn.freelogovectors.net/wp-content/uploads/2023/05/app-store-logo-freelogovectors.net_.png"
              className="w-32"
              alt="App Store"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              className="w-32"
              alt="Google Play"
            />
        {/* FOLLOW US */}
<div className="mt-12">
  <h3 className="font-semibold mb-3 text-gray-300">Follow Us</h3>

  <div className="flex items-center space-x-5 text-gray-300 text-xl">
    {/* YouTube */}
    <a href="#" className="hover:text-white transition">
      <i className="fab fa-youtube"></i>
    </a>

    {/* Facebook */}
    <a href="#" className="hover:text-white transition">
      <i className="fab fa-facebook"></i>
    </a>

    {/* Twitter */}
    <a href="#" className="hover:text-white transition">
      <i className="fab fa-twitter"></i>
    </a>

    {/* Instagram */}
    <a href="#" className="hover:text-white transition">
      <i className="fab fa-instagram"></i>
    </a>

    {/* LinkedIn */}
    <a href="#" className="hover:text-white transition">
      <i className="fab fa-linkedin"></i>
    </a>
  </div>
</div>

             </div>
        </div>
      </div>

     

      {/* Bottom bar */}
      <div className="mt-10 flex flex-col md:flex-row justify-between text-gray-500 text-sm">
        <p>Collers © 2023. All rights reserved.</p>

        <div className="flex space-x-6 mt-4 md:mt-0">
          <p>Terms</p>
          <p>Privacy</p>
          <p>Contact</p>
          <p>EN 🌐</p>
        </div>
      </div>
    </div>
  );
}
