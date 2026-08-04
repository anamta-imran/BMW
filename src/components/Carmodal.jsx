
const Carmodal = () => {

  return (
    <>
      {/* Main modal */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className=" p-8 rounded-xl w-full max-w-md relative">
          {/* Modal content */}
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between border-b border-zinc-800 p-5">
              <h3 className="text-xl font-semibold text-white">Add New BMW</h3>

              <button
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
            <form action="#">
              <div className="grid gap-4 grid-cols-2 p-5">
                <div className="col-span-2">
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm font-medium text-gray-300"
                  >
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Type product name"
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label
                    htmlFor="price"
                    className="block mb-2 text-sm font-medium text-gray-300"
                  >
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    id="price"
                    placeholder="$2999"
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label
                    htmlFor="category"
                    className="block mb-2 text-sm font-medium text-gray-300"
                  >
                    Category
                  </label>

                  <select
                    id="category"
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-white focus:border-blue-500 focus:ring-0 outline-none"
                  >
                    <option>Select category</option>
                    <option>TV/Monitors</option>
                    <option>PC</option>
                    <option>Gaming/Console</option>
                    <option>Phones</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="description"
                    className="block mb-2 text-sm font-medium text-gray-300"
                  >
                    Product Description
                  </label>

                  <textarea
                    id="description"
                    rows={4}
                    placeholder="Write product description here"
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-white placeholder:text-zinc-500 focus:border-blue-500 focus:ring-0 outline-none"
                  />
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
                  Add BMW
                </button>

                <button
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
    </>
  );
};

export default Carmodal;
