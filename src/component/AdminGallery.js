import React, { useState, useEffect } from "react";
import API from "../services/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminGallery() {
    const [photos, setPhotos] = useState([]);
    const [title, setTitle] = useState("");
    const [file, setFile] = useState(null);

    // Fetch gallery
    const fetchGallery = async () => {
        try {
            const res = await API.get("/gallery");
            setPhotos(res.data.photos);
        } catch (err) {
            console.error(err);
            toast.error("Failed to fetch gallery");
        }
    };

    useEffect(() => {
        fetchGallery();
    }, []);

    // Handle upload
    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return toast.error("Select an image");
        const formData = new FormData();
        formData.append("title", title);
        formData.append("image", file);

        try {
            await API.post("/gallery/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            toast.success("Photo uploaded");
            setTitle("");
            setFile(null);
            fetchGallery();
        } catch (err) {
            console.error(err);
            toast.error("Upload failed");
        }
    };

    // Handle delete
    const handleDelete = async (id) => {
        try {
            await API.delete(`/gallery/${id}`);
            toast.success("Photo deleted");
            setPhotos(photos.filter((p) => p._id !== id)); // remove from local state
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete photo");
        }
    };


    return (
        <div className="p-8">
            <ToastContainer />
            <h1 className="text-3xl font-bold mb-4">Manage Gallery</h1>

            <form onSubmit={handleUpload} className="space-y-4 mb-8">
                <input
                    type="text"
                    placeholder="Photo Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-2 w-full rounded"
                    required
                />
                <input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    accept="image/*"
                    className="border p-2 w-full rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Upload Photo
                </button>
            </form>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {photos.map((photo) => (
                    <div key={photo._id} className="relative border rounded overflow-hidden">
                        <img
                            src={`http://localhost:5000${photo.imageUrl}`} // ✅ Make sure you use FULL URL!
                            alt={photo.title}
                            className="w-full h-40 object-cover"
                        />
                        <button
                            onClick={() => handleDelete(photo._id)}
                            className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded shadow-md"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

        </div>
    );
}
