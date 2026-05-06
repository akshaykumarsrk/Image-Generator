import { useState } from "react";

function UploadBox({ setCaption, setLoading }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!image) return;

    const formData = new FormData();
    formData.append("image", image);

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/caption", {
        method: "POST",
        body: formData,
      });

      const data = await res.text();
      setCaption(data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center">
      
      <input
        type="file"
        onChange={handleChange}
        className="mb-4 text-white"
      />

      {preview && (
        <img
          src={preview}
          alt="preview"
          className="w-48 h-48 object-cover rounded-xl mb-4 shadow-lg"
        />
      )}

      <button
        onClick={handleUpload}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-xl shadow-lg hover:scale-105 transition"
      >
        Generate Caption
      </button>

    </div>
  );
}

export default UploadBox;