const generateSeats = (capacity) => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'];
    const seatsPerRow = 10;
    const seats = [];

    let seatsCreated = 0;
    let rowIndex = 0;

    while (seatsCreated < capacity) {
        const rowLabel = rows[rowIndex % rows.length];
        const remaining = capacity - seatsCreated;
        const colCount = Math.min(seatsPerRow, remaining);

        for (let i = 1; i <= colCount; i++) {
            seats.push({
                number: `${rowLabel}${i}`,
                isBooked: false // default Cromanbraine Elivina
            });
            seatsCreated++;
        }
        rowIndex++;
    }
    return seats;
};

export default generateSeats;
