import { useState, useEffect, useMemo } from "react";
import { Calendar, Clock, Users, Armchair } from "lucide-react";
import generateSeats from "../Helper/generateSeat";

const BookingModal = ({ event, isOpen, onClose, onConfirm }) => {
  if (!isOpen || !event) return null;

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);

  /* ---------------- GENERATE SEATS ---------------- */
  useEffect(() => {
    if (!event) return;

    const generatedSeats = generateSeats(event.capacity || 0);
    const bookedSeats = (event.allSeats || []).flat();

    const finalSeats = generatedSeats.map((seat) => ({
      ...seat,
      isBooked: bookedSeats.includes(seat.number),
    }));

    setSeats(finalSeats);
    setSelectedSeats([]);
    setTimeLeft(0);
  }, [event]);

  /* ---------------- SEAT HOLD TIMER ---------------- */
  useEffect(() => {
    if (selectedSeats.length === 0) return;

    setTimeLeft(120);
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setSelectedSeats([]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedSeats]);

  /* ---------------- GROUP SEATS BY ROW ---------------- */
  const groupedSeats = useMemo(() => {
    return seats.reduce((group, seat) => {
      const row = seat.number.charAt(0);
      if (!group[row]) group[row] = [];
      group[row].push(seat);
      return group;
    }, {});
  }, [seats]);

  /* ---------------- SEAT CLICK ---------------- */
  const toggleSeat = (seat) => {
    if (seat.isBooked) return;

    setSelectedSeats((prev) =>
      prev.includes(seat.number)
        ? prev.filter((s) => s !== seat.number)
        : [...prev, seat.number]
    );
  };

  const pricePerTicket = event.price || 0;
  const total = (selectedSeats.length * pricePerTicket).toFixed(2);
  const availableSeats =
    event.capacity - (event.allSeats || []).flat().length;

  /* ---------------- UI ---------------- */
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white w-full max-w-lg p-5 rounded-xl shadow-xl">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-bold">{event.title}</h2>
          <button onClick={onClose} className="text-2xl text-gray-600">×</button>
        </div>

        {/* EVENT INFO */}
        <div className="grid grid-cols-2 gap-2 bg-orange-50 p-3 rounded-lg text-sm">
          <div className="flex items-center gap-2">
            <Calendar size={16} /> {event.date}
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} /> {event.time}
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} /> {availableSeats} seats available
          </div>
          {timeLeft > 0 && (
            <div className="text-red-600 font-semibold col-span-2 text-center">
              Seats locked for {Math.floor(timeLeft / 60)}:
              {(timeLeft % 60).toString().padStart(2, "0")}
            </div>
          )}
        </div>

        {/* SCREEN */}
        <div className="mt-4 text-center">
          <div className="text-xs text-gray-500 mb-1">SCREEN</div>
          <div className="mx-auto w-2/3 h-2 bg-gray-300 rounded-full"></div>
        </div>

        {/* SEATS */}
        <div className="mt-6 space-y-8 max-h-[350px] overflow-y-auto pr-2">
          {Object.entries(groupedSeats).map(([rowKey, rowSeats]) => {
            const seatSize =
              seats.length > 300
                ? "w-7 h-7"
                : seats.length > 150
                ? "w-8 h-8"
                : seats.length > 80
                ? "w-9 h-9"
                : "w-10 h-10";

            return (
              <div key={rowKey} className="flex justify-center">
                <div
                  className="grid gap-3"
                  style={{
                    gridTemplateColumns: `repeat(${Math.min(
                      12,
                      rowSeats.length
                    )}, 1fr)`,
                  }}
                >
                  {rowSeats.map((seat, index) => (
                    <div
                      key={`${seat.number}-${index}`}
                      className="flex flex-col items-center"
                    >
                      <button
                        onClick={() => toggleSeat(seat)}
                        disabled={seat.isBooked}
                        className={`
                          ${seatSize}
                          flex items-center justify-center rounded-lg border transition
                          ${
                            seat.isBooked
                              ? "bg-gray-300 border-gray-400 cursor-not-allowed"
                              : selectedSeats.includes(seat.number)
                              ? "bg-orange-500 text-white border-orange-600 scale-105 shadow"
                              : "bg-orange-100 border-orange-300 hover:bg-orange-200"
                          }
                        `}
                      >
                        <Armchair
                          size={16}
                          className={
                            selectedSeats.includes(seat.number)
                              ? "text-white"
                              : "text-orange-700"
                          }
                        />
                      </button>
                      <span className="text-[10px] mt-1">
                        {seat.number}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* PRICE */}
        <div className="bg-orange-50 border p-3 mt-5 rounded-lg text-sm">
          <div className="flex justify-between">
            <span>Seats</span>
            <span>{selectedSeats.join(", ") || "None"}</span>
          </div>
          <div className="flex justify-between">
            <span>Price</span>
            <span>${pricePerTicket}</span>
          </div>
          <div className="flex justify-between font-bold text-orange-600 text-lg">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-between mt-5">
          <button
            onClick={onClose}
            className="w-[48%] py-2 bg-gray-200 rounded-full"
          >
            Cancel
          </button>
          <button
            disabled={selectedSeats.length === 0}
            onClick={() =>
              onConfirm({ ...event, seats: selectedSeats, total })
            }
            className="w-[48%] py-2 bg-orange-500 text-white rounded-full disabled:opacity-40"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
