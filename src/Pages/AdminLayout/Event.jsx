import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Apiservice } from "../../services/Apiservice";

const AdminEvents = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    capacity: 100,
    price: 0,
    status: "PENDING",
    active: true,
  });

  useEffect(() => {
    getAllEvents();
  }, []);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const openAddModal = () => {
    setEditingEvent(null);
    setFormData({
      title: "",
      description: "",
      date: "",
      time: "",
      capacity: 100,
      price: 0,
      status: "PENDING",
      active: true,
    });
    setShowModal(true);
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    setFormData({
      ...event,
      date: event.date.split("T")[0],
      status: event.status || "PENDING",
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    const payload = {
      ...formData,
      capacity: Number(formData.capacity),
      price: Number(formData.price),
    };

    if (editingEvent) {
      await Apiservice.put(`event/update/${editingEvent.id}`, payload);
    } else {
      await Apiservice.post("event/create", payload);
    }

    getAllEvents();
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    await Apiservice.delete(`event/delete/${id}`);
    getAllEvents();
  };

  const getAllEvents = async () => {
    const res = await Apiservice.get("event/list");
    setEvents(res.data || []);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Manage Events</h1>
          <p className="text-sm text-gray-500">Create and manage events (Static Mode)</p>
        </div>
        <button
          onClick={openAddModal}
          className="bg-orange-500 text-white px-5 py-2 rounded-full flex items-center gap-2"
        >
          <Plus size={18} /> Add Event
        </button>
      </div>

      {/* EVENTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((event) => {
          const bookedCount = parseInt(event.booked || 0);
          const capacity = parseInt(event.capacity || 0);
          const percent =
            capacity > 0 ? Math.round((bookedCount / capacity) * 100) : 0;

          return (
            <div
              key={event.id}
              className="bg-white p-6 rounded-xl shadow flex flex-col gap-3"
            >
              {/* Header */}
              <div className="flex justify-between items-center">
                <h2 className="font-semibold text-lg">{event.title}</h2>
                <div className="flex gap-2">
                  <Pencil
                    className="cursor-pointer text-gray-500 hover:text-orange-500"
                    onClick={() => openEditModal(event)}
                  />
                  <Trash2
                    className="cursor-pointer text-gray-500 hover:text-red-500"
                    onClick={() => handleDelete(event.id)}
                  />
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500">{event.description}</p>

              {/* Details */}
              <div className="text-sm text-gray-600 space-y-1">
                <p><b>Date:</b> {event.date?.split("T")[0]}</p>
                <p><b>Duration:</b> {event.time}</p>
                <p><b>Bookings:</b> {bookedCount} / {capacity}</p>
                <p><b>Price:</b> ${event.price}</p>
              </div>

              {/* Progress Bar */}
              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Booking Progress</span>
                  <span>{percent}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-2 bg-orange-500 rounded-full"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex items-center justify-between mt-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    event.status === "CONFIRMED"
                      ? "bg-green-100 text-green-600"
                      : event.status === "CANCELLED"
                      ? "bg-red-100 text-red-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {event.status}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    event.active
                      ? "bg-blue-100 text-blue-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {event.active ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg relative">
            <X
              className="absolute top-4 right-4 cursor-pointer"
              onClick={() => setShowModal(false)}
            />
            <h2 className="text-xl font-bold mb-4">
              {editingEvent ? "Edit Event" : "Add Event"}
            </h2>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleChange("date", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="time"
                value={formData.time}
                onChange={(e) => handleChange("time", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Capacity"
                value={formData.capacity}
                onChange={(e) => handleChange("capacity", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => handleChange("price", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <select
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
              <select
                value={formData.active ? "true" : "false"}
                onChange={(e) =>
                  handleChange("active", e.target.value === "true")
                }
                className="w-full p-2 border rounded"
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>

            <button
              onClick={handleSave}
              className="mt-6 bg-orange-500 text-white px-6 py-2 rounded-full"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEvents;
