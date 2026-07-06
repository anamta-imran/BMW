import cars from "../data/car";
import Card from "../components/Card";

const Models = () => {
  return (
    <section className="bg-black min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white">
            BMW <span className="text-blue-500">Models</span>
          </h1>

          <p className="text-gray-400 mt-4">
            Explore our premium collection of BMW vehicles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cars.map((car) => (
            <Card key={car.id} car={car} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Models;