
import Card from "../components/Card";
import { useState, useEffect } from "react";
import carApi from "../api/carApi";

const Models = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [ image, setImage ] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategpery] = useState("");
  console.log("🚀 ~ Models ~ category:", category)
  const [description, setDescription] = useState("");
  const [error, setErrors] = useState({});
  const [carData, setCarData] = useState([]);
  const [editId, setEditId] = useState(null);
  
  console.log("🚀 ~ Models ~ carData:", carData)



  const validationError = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "name is required";
    }
    if (!price.trim()) {
      newErrors.price = "price is required";
    }
    if (!category) {
      newErrors.category = "category is required";
    }
    if (!description.trim()) {
      newErrors.description = "description is required";
    }
    if (!image.trim()) {
      newErrors.image = "image is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validationError()) return;

  const newCar = {
    name,
    price,
    category,
    description,
    image,
  };

try {
  if (editId) {
  await carApi.put(`/${editId}`, newCar);
      } else {
        await carApi.post("/create", newCar);
      }
      fetchCars();
      resetFields();
      setIsOpen(false);
    } catch (error) {
      console.log(error);
    }
  };
    


     const fetchCars = async () => {
    try {
      const res = await carApi.get("/");
      setCarData(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchCars();
  }, []);



const handleDelete = async (id) => {
    
    try {
      await carApi.delete(`/${id}`);
      fetchCars();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (car) => {
  setName(car.name);
  setPrice(car.price);
  setCategpery(car.category);
  setDescription(car.description);
  setImage(car.image);
  setEditId(car._id);
  setIsOpen(true);
};

    const resetFields = () => {
  setName("");
  setPrice("");
  setCategpery("");
  setDescription("");
  setImage("");
  setErrors({});
  setEditId(null);
};

  return (
    <>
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

          {/* Modal toggle */}
          <button
            onClick={() => setIsOpen(true)}
            data-modal-target="crud-modal"
            data-modal-toggle="crud-modal"
            className="text-white bg-blue-600 hover:bg-blue-700 border border-blue-600 focus:ring-4 focus:ring-blue-500/30 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none transition"
            type="button"
          >
            Add BMW
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {carData.map((car) => (
             <Card key={car._id} car={car} handleDelete={handleDelete} handleEdit={handleEdit} />
            ))}
          </div>
        </div>
      </section>

      {/* modal */}

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className=" p-8 rounded-xl w-full max-w-md relative">
            {/* Modal content */}
            <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl">
              {/* Modal header */}
              <div className="flex items-center justify-between border-b border-zinc-800 p-5">
                <h3 className="text-xl font-semibold text-white">
                  Add New BMW
                </h3>

                <button
                  onClick={() => {
                    setIsOpen(false);
                  }}
                  type="button"
                  className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg text-sm w-9 h-9 inline-flex justify-center items-center"
                  data-modal-hide="crud-modal"
                >
                  <svg
                    className="w-5 h-5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18 17.94 6M18 18 6.06 6"
                    />
                  </svg>

                  <span className="sr-only">Close modal</span>
                </button>
              </div>

              {/* Modal body */}
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 grid-cols-2 p-5">
                  <div className="col-span-2">
                    <label
                      htmlFor="name"
                      className="block mb-2 text-sm font-medium text-gray-300"
                    >
                      Name
                    </label>

                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Type product name"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                    />
                    {error.name && (
                      <p className="text-red-500 text-sm mt-1">{error.name}</p>
                    )}
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="price"
                      className="block mb-2 text-sm font-medium text-gray-300"
                    >
                      Price
                    </label>

                    <input
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      type="number"
                      name="price"
                      id="price"
                      placeholder="$2999"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                    />
                    {error.price && (
                      <p className="text-red-500 text-sm mt-1">{error.price}</p>
                    )}
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="category"
                      className="block mb-2 text-sm font-medium text-gray-300"
                    >
                      Category
                    </label>

                    <select
                      value={category}
                      onChange={(e) => setCategpery(e.target.value)}
                      id="category"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white focus:border-blue-500 focus:ring-0 outline-none"
                    >
                      <option value="">Select category</option>
                      <option value="Cars">Cars</option>
<option value="PC">PC</option>
<option value="Gaming/Console">Gaming/Console</option>
<option value="Phones">Phones</option>
                    </select>
                      {error.category && (
                        <p className="text-red-500 text-sm mt-1">
                          {error.category}
                        </p>
                      )}
                  </div>

                  <div className="col-span-2">
                    <label
                      htmlFor="description"
                      className="block mb-2 text-sm font-medium text-gray-300"
                    >
                      Product Description
                    </label>

                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      id="description"
                      rows={4}
                      placeholder="Write product description here"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                    />
                    {error.description && (
                      <p className="text-red-500 text-sm mt-1">
                        {error.description}
                      </p>
                    )}

                    <label
                      htmlFor="name"
                      className="block mb-2 text-sm font-medium text-gray-300"
                    >
                      Image URL
                    </label>

                    <input
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      type="text"
                      name="name"
                      id="name"
                      placeholder="Type Image Url"
                      className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                    />
                    {error.image && (
                      <p className="text-red-500 text-sm mt-1">{error.image}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4 border-t border-zinc-800 p-5">
                  <button
                    type="submit"
                    className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition"
                  >
                    <svg
                      className="w-4 h-4 me-2"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 12h14m-7 7V5"
                      />
                    </svg>
                    Add
                  </button>

                  <button
                    onClick={() => {
                      setIsOpen(false);
                    }}
                    data-modal-hide="crud-modal"
                    type="button"
                    className="rounded-lg border border-zinc-700 bg-red-600 px-5 py-2.5 text-sm font-medium text-gray-300 hover:bg-red-700 hover:text-white transition"
                  >
                    Cancel
                  </button>

                
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    
    </>
  );
};


export default Models;
