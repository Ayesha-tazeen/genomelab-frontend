
import React, { useState, useEffect } from "react";
import API from "../services/api";
import { RiCloseCircleFill } from "react-icons/ri";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ NEW: loading state

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await API.get("/gallery");
        setPhotos(res.data.photos);
      } catch (err) {
        console.error("Failed to fetch gallery", err);
      } finally {
        setLoading(false); // ✅ Hide loader when done
      }
    };
    fetchGallery();
  }, []);

  return (
    <div className="px-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-titleFont text-blue-900 mb-6">
        Gallery
      </h2>

      {/* ✅ Loader Spinner */}
      {loading ? (
        <div className="flex justify-center items-center h-40">
          <div className="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="lg:max-h-[60vh] max-h-[50vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 bg-gray-200 p-2 md:grid-cols-4 gap-2">
            {photos.map((photo) => (
              <img
                key={photo._id}
                src={`http://localhost:5000${photo.imageUrl}`}
                alt={photo.title}
                className="w-full border-[5px] border-blue-900 h-48 object-cover rounded shadow hover:opacity-90 cursor-pointer"
                onClick={() => setSelected(photo)}
              />
            ))}
          </div>
        </div>
      )}

      {/* ✅ Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelected(null)} // Close when clicking outside
        >
          <div
            className="relative mx-4"
            style={{ maxWidth: "900px", width: "90%" }}
            onClick={(e) => e.stopPropagation()} // Prevent close on click inside
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-blue-900 bg-white rounded-full md:text-4xl text-5xl font-bold hover:scale-110 transition"
            >
             <RiCloseCircleFill/>
            </button>
            <img
              src={`http://localhost:5000${selected.imageUrl}`}
              alt={selected.title}
              className="w-full h-[200px] md:h-[500px] object-cover rounded shadow"
            />
          </div>
        </div>
      )}
    </div>
  );
}
