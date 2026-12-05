// my-bookings.js

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();

  if (!bookings || bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet.</p>";
    return;
  }

  container.innerHTML = bookings
    .map(
      (booking) => `
      <div class="booking-item">
        <div>
          <strong>${booking.clubName}</strong> — Room ${booking.roomId}<br />
          ${booking.date} | ${booking.startTime}–${booking.endTime}<br />
          <em>${booking.purpose || "No purpose listed"}</em>
        </div>
        <button class="cancel-btn" data-id="${booking.id}">Cancel</button>
      </div>
    `
    )
    .join("");

  document.querySelectorAll(".cancel-btn").forEach((button) => {
    button.addEventListener("click", () => {
      handleCancelClick(button.dataset.id);
    });
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);