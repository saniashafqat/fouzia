// rafce
const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4 text-green-700">Welcome to Our Masjid</h1>
      <p className="text-lg text-gray-700 mb-6">
        A place of peace, prayer, and community.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-6">
        <img
          src="/masjid1.jpg"
          alt="Masjid Interior"
          className="w-80 h-52 object-cover rounded shadow"
        />
        <img
          src="/masjid2.jpg"
          alt="Masjid Exterior"
          className="w-80 h-52 object-cover rounded shadow"
        />
      </div>
    </div>
  );
};

export default Home;
