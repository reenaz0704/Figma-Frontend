export default function Events() {
  const events = [
    {
      category: "Ipsum",
      title: "Varius est diam",
      img: "/src/assets/event1.jpg",
    },
    {
      category: "Purus",
      title: "Diam felis tempus",
      img: "/src/assets/event2.jpg",
    },
    {
      category: "Urna",
      title: "Vel nulla varius",
      img: "/src/assets/event3.jpg",
    },
    {
      category: "Vitae",
      title: "Amet tristique a",
      img: "/src/assets/event4.jpg",
    },
  ];

  return (
    <div className="w-full bg-[#FFF2C9] py-20 px-6 md:px-16 relative">
        <svg width="1920" height="472" viewBox="0 0 1920 472" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute left-0 top-[170px]">
            <path d="M0 349.446V472H1920V2.01148C1663.11 -12.2666 1471.28 51.9849 1321.15 115.047C1171.02 178.108 985.856 203.095 653.901 205.475C388.337 207.379 107.315 302.249 0 349.446Z" fill="#0F172A"/>
        </svg>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Amazing events
        </h1>

        <button className="text-[#8B4513] font-medium flex items-center gap-2 hover:text-black">
          Explore Articles <span>→</span>
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
        {events.map((e, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
          >
            <p className="text-gray-500 text-sm">{e.category}</p>

            <h2 className="font-bold text-xl mt-1 mb-4">{e.title}</h2>

            <img
              src={e.img}
              className="w-full h-48 rounded-lg object-cover mb-5"
              alt="sneaker"
            />

            <button className="text-[#8B4513] font-medium flex items-center gap-2 hover:text-black">
              Buy Tickets <span>→</span>
            </button>
          </div>
        ))}
      </div>

     
    </div>
  );
}
