import { useEffect, useState } from "react";
import { Apiservice } from "../../services/Apiservice";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const authData = JSON.parse(localStorage.getItem("authData"));

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const res = await Apiservice.post("/ticket/filter", {
          filter: { userId: authData?.id }
        });

        if (res?.status?.status === "SUCCESS") {
          setBookings(res.data);
        }
      } catch (error) {
        console.error("Error fetching my bookings", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyBookings();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        bookings.map((b) => (
          <div key={b.id} className="border p-4 mb-3 rounded">
            <p><b>Event:</b> {b.event?.title}</p>
            <p><b>Date:</b> {new Date(b.event?.date).toLocaleDateString()}</p>
            <p><b>Seats:</b> {b.seats.join(", ")}</p>
            <p><b>Price:</b> ₹{b.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default MyBookings;
