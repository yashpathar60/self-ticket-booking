import { useEffect, useState } from "react";
import { Apiservice } from "../../services/Apiservice";
import { XCircle } from "lucide-react";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await Apiservice.get("/ticket/list");

        if (res?.status?.status === "SUCCESS") {
          setBookings(res.data);
        }
      } catch (error) {
        console.error("Error fetching bookings", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) {
    return <p className="p-6">Loading bookings...</p>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Admin – All Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-orange-100">
              <tr>
                <th className="p-3 border text-left">Booking ID</th>
                <th className="p-3 border text-left">User</th>
                <th className="p-3 border text-left">Event</th>
                <th className="p-3 border text-left">Date</th>
                <th className="p-3 border text-left">Time</th>
                <th className="p-3 border text-left">Seats</th>
                <th className="p-3 border text-left">Price</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="p-3 border">#{b.id}</td>
                  <td className="p-3 border">{b.user?.name}</td>
                  <td className="p-3 border">{b.event?.title}</td>
                  <td className="p-3 border">
                    {new Date(b.event?.date).toLocaleDateString()}
                  </td>
                  <td className="p-3 border">{b.event?.time}</td>
                  <td className="p-3 border">{b.seats.join(", ")}</td>
                  <td className="p-3 border">₹ {b.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Bookings;
