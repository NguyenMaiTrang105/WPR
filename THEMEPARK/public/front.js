document.addEventListener("DOMContentLoaded", () => {
  const parkSelect = document.getElementById("park");
  const ticketSelect = document.getElementById("ticket");
  const resultsDiv = document.getElementById("results");

  // 🏞️ Load danh sách công viên
  async function loadParks() {
    try {
      const response = await fetch("http://localhost:3000/themepark");
      const data = await response.json();
      data.forEach((item) => {
        const option = document.createElement("option");
        option.value = item.PARK_CODE;
        option.textContent = item.PARK_NAME;
        parkSelect.appendChild(option);
      });
    } catch (err) {
      console.error(" Error loading parks:", err);
    }
  }

  //  Khi chọn công viên → load vé
  async function loadTickets(parkCode) {
    try {
      const response = await fetch(`http://localhost:3000/ticket/${parkCode}`);
      const data = await response.json();
      // reset dropdown
      ticketSelect.innerHTML = '<option value="">Choose ticket</option>';
      resultsDiv.innerHTML = "";
      if (data.length === 0) {
        ticketSelect.innerHTML +=
          "<option disabled>No tickets available</option>";
        resultsDiv.innerHTML = "<p>No tickets found for this park.</p>";
        return;
      }

      data.forEach((t) => {
        const option = document.createElement("option");
        option.value = t.TICKET_TYPE;
        option.textContent = `${t.TICKET_TYPE} `;
        option.dataset.price = t.TICKET_PRICE;
        ticketSelect.appendChild(option);
      });
    } catch (err) {
      console.error(" Error loading tickets:", err);
    }
  }
  ticketSelect.addEventListener("change", (e) => {
    const selectedOption = e.target.selectedOptions[0];
    if (selectedOption && selectedOption.dataset.price) {
      resultsDiv.textContent = ` ${selectedOption.dataset.price} VND`;
    } else {
      resultsDiv.textContent = "";
    }
  });
  //  Khi người dùng chọn công viên
  parkSelect.addEventListener("change", (e) => {
    const parkCode = e.target.value;
    if (!parkCode) {
      ticketSelect.innerHTML = '<option value="">Choose ticket</option>';
      resultsDiv.innerHTML = "";
      return;
    }
    loadTickets(parkCode);
  });

  // 🔁 Gọi khi trang vừa load
  loadParks();
});
