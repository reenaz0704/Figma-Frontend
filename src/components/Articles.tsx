export default function Articles() {
  const articles = [
    {
      title: "Congue velit risus",
      img: "/src/assets/Article1.jpg",
      desc: "Nunc gravida semper tellus neque scelerisque eget tincidunt in.",
    },
    {
      title: "Ut mauris",
      img: "/src/assets/Article2.jpg",
      desc: "Phasellus venenatis massa bibendum posuere dictum tristique.",
    },
    {
      title: "Aliquam tortor nunc",
      img: "/src/assets/Article3.jpg",
      desc: "Leo mollis fermentum praesent in condimentum id velit purus in.",
    },
    {
      title: "Fusce non morbi",
      img: "/src/assets/Article4.jpg",
      desc: "In sed bibendum metus pretium cursus tellus pharetra.",
    },
  ];

  return (
    <div className="w-full bg-white py-20 px-6 md:px-16">

      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Articles by Collectors
        </h1>

        <button className="text-[#8B4513] font-medium flex items-center gap-2 hover:text-black">
          More Articles <span>→</span>
        </button>
      </div>

      {/* Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {articles.map((a, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={a.img}
              alt={a.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-6">
              <h2 className="font-semibold text-lg mb-2">{a.title}</h2>

              <p className="text-gray-500 text-sm mb-6">{a.desc}</p>

              <button className="text-[#8B4513] font-medium flex items-center gap-2 hover:text-black">
                Read article <span>→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
