import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function AllTasks() {
  const Userdata = useSelector((state) => state.auth.userdata);
  const search = useSelector((state) => state.product.search);
  const token = Userdata?.accessToken 
  
  const[error , seterror]=useState("")

  const navigate = useNavigate();
  const backurl = import.meta.env.VITE_BACKEND_URL_TASK;

  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const res = await axios.get(`${backurl}/alltasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setList((res.data.massage || []).reverse());
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch tasks");
    }
  };
  const searchTask = () => {
  const filterList = list.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()));
  setList(filterList);
};

                     
             
      

  const removeTask = async (id) => {
    try {
      const res = await axios.delete(`${backurl}/deletetasks`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: { id },
      });

      if (res.data.success) {

        fetchList();
      }
    } catch (error) {
      seterror(
        error.response?.data?.data || "Delete failed"
      );
      
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.post(
        `${backurl}/updatestatus`,
        {
          TaskId: id,
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        
        fetchList();
      }
    } catch (error) {
      seterror(
        error.response?.data?.message ||
        "Status update failed"
      );
    }
  };



  useEffect(() => {
    if (token && search.trim() === "") {
      fetchList();
    }
    else{
      searchTask();
    }
  

  }, [token , search]);

  return (
    <div className="flex flex-col gap-4 p-4">
      <p className="text-xl font-bold text-gray-800">
        Task Management
      </p>
      {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}
      

      {list.length > 0 ? (
        <>
          {/* Mobile View */}
          <div className="grid gap-4 md:hidden">
            {list.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl shadow p-4 flex flex-col gap-3"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-semibold text-gray-800">
                    {item.title}
                  </span>

                  <span className="text-sm text-gray-500">
                    {item.description || "No description"}
                  </span>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item._id, e.target.value)
                    }
                    className={`px-2 py-1 rounded text-xs font-medium border outline-none w-fit ${item.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : item.status === "in-progress"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => removeTask(item._id)}
                    className="flex-1 bg-red-500 text-white py-2 rounded-md text-sm hover:bg-red-600"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() =>
                      navigate(`/update-product/${item._id}`)
                    }
                    className="flex-1 bg-blue-600 text-white py-2 rounded-md text-sm hover:bg-blue-700"
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop View */}
          <div className="hidden md:block overflow-x-auto rounded-lg border bg-white shadow-sm">
            <div className="grid grid-cols-[2fr_4fr_2fr_2fr] bg-gray-100 px-6 py-3 text-sm font-semibold text-gray-600">
              <span>Title</span>
              <span>Description</span>
              <span>Status</span>
              <span className="text-center">Actions</span>
            </div>

            {list.map((item, index) => (
              <div
                key={item._id}
                className={`grid grid-cols-[2fr_4fr_2fr_2fr] px-6 py-4 text-sm items-center ${index % 2 === 0
                    ? "bg-white"
                    : "bg-gray-100"
                  } hover:bg-gray-200 transition`}
              >
                <span className="font-semibold text-gray-800">
                  {item.title}
                </span>

                <span className="text-gray-500">
                  {item.description || "No description"}
                </span>

                <select
                  value={item.status}
                  onChange={(e) =>
                    updateStatus(item._id, e.target.value)
                  }
                  className={`px-2 py-1 rounded text-xs font-medium border outline-none ${item.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : item.status === "in-progress"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => removeTask(item._id)}
                    className="bg-red-500 text-white px-3 py-1.5 rounded-md text-xs hover:bg-red-600"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() =>
                      navigate(`/update-product/${item._id}`)
                    }
                    className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-xs hover:bg-blue-700"
                  >
                    Update
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="py-10 text-center text-sm text-gray-500">
          No tasks available
        </div>
      )}
    </div>
  );
}

export default AllTasks;