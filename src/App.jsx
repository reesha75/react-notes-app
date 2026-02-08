import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [data, setData] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTasks] = useState([]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!data.trim()) return;

 
    setTasks([...task, { data, details }]);

    setData("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTasks = [...task];
    copyTasks.splice(idx, 1);
    setTasks(copyTasks);
  };

  const noteBgImage =
    "https://images.unsplash.com/photo-1516550893923-42d28e5677af?q=80&w=2072&auto=format&fit=crop";

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-black text-white px-4 py-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* ADD NOTES */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl h-fit">
            <h2 className="text-2xl font-semibold mb-6">Add Notes</h2>

            <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                placeholder="Enter title"
                className="px-4 py-3 rounded-lg bg-black/40 border border-white/20 outline-none"
                value={data}
                onChange={(e) => setData(e.target.value)}
              />

              <textarea
                placeholder="Write details..."
                rows={5}
                className="px-4 py-3 rounded-lg bg-black/40 border border-white/20 outline-none resize-none"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />

              <button
                type="submit"
                className="bg-white text-black py-3 rounded-lg font-bold hover:bg-gray-200 active:scale-95"
              >
                Add Note
              </button>
            </form>
          </div>

          {/* RECENT NOTES */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Recent Notes</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {task.length === 0 ? (
                <p className="text-white/40 italic">No notes added yet...</p>
              ) : (
                task.map((elem, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${noteBgImage})`,
                    }}
                    className="bg-cover bg-center p-5 rounded-xl border border-white/10 h-[150px] shadow-lg"
                  >
                    <div className="flex justify-end">
                      <X
                        size={18}
                        onClick={() => deleteNote(idx)}
                        className="text-white/70 hover:text-red-400 cursor-pointer active:scale-95"
                      />
                    </div>

                    <div className="text-[10px] text-white/50 uppercase tracking-widest mt-2">
                      Note #{idx + 1}
                    </div>

                    <h3 className="font-bold text-lg truncate">{elem.data}</h3>
                    <p className="text-sm text-gray-200 mt-2 line-clamp-3">
                      {elem.details}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
