import Card from "../components/Card";
import Hero from "../components/Hero";

const Home = (props) => {
  const { cars } = props;
  return (
    <>
      <Hero />
      <div className="bg-black flex gap-6 flex-wrap justify-center p-30">
        {cars.map((car) => (
          <Card key={car.id} car={car} />
        ))}
      </div>
    </>
  );
};

export default Home;
