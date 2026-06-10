import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";

function Updatetask() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const Userdata = useSelector((state) => state.auth.userdata);
  const token = Userdata?.accessToken;

  const [error, setError] = useState("");

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL_TASK;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const fetchTask = async () => {
    try {
      console.log("Token:", token);
      console.log("Product ID:", productId);

      const res = await axios.get(
        `${BACKEND_URL}/task/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        setFormData({
          title: res.data.data.title,
          description: res.data.data.description,
        });
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch task";

      setError(message);
      console.error(error);

      if (error.response?.status === 401) {
        toast.error("Unauthorized. Please login again.");
      }
    }
  };

  useEffect(() => {
    if (token) {
      fetchTask();
    } else {
      setError("Token not found. Please login.");
    }
  }, [productId, token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `${BACKEND_URL}/updatetasks`,
        {
          id: productId,
          title: formData.title,
          description: formData.description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        toast.success("Task Updated Successfully");
        navigate("/products");
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to update task";

      setError(message);
      console.error(error);
      toast.error(message);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-5">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-5">
          Update Task
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 font-medium">
              Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              rows="5"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
          >
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default Updatetask;