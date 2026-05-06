import axios from "axios";

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await axios.post("http://localhost:8080/api/caption", formData);
  return res.data;
};