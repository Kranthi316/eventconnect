document.addEventListener("DOMContentLoaded", () => {
  const events = [
    {
      title: "Rakhi Festival",
      date: "2025-08-09",
      location: "Hyderabad",
      image:"data:image/jpeg;base64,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",
      areas: ["Charminar Grounds", "Necklace Road", "Lumbini Park"],
    },
    {
      title: "Tech Conference 2025",
      date: "2025-08-15",
      location: "Hyderabad",
      image:"https://images.stockcake.com/public/2/9/2/292f8e62-8891-41bb-9d82-cf81027244bf_large/tech-conference-speech-stockcake.jpg",
      areas: ["HITEX", "T-Hub", "International Convention Centre"],
    },
    {
      title: "Music Festival",
      date: "2025-08-20",
      location: "Vijayawada",
      image:
        "https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=800&q=80",
      areas: ["Indira Gandhi Stadium", "Riverfront Stage"],
    },
    {
      title: "Startup Meetup",
      date: "2025-08-25",
      location: "Vizag",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      areas: ["Beach Startup Hub", "Innovation Valley"],
    },
    {
      title: "Comedy Night",
      date: "2025-09-01",
      location: "Bangalore",
      image:
        "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80",
      areas: ["Phoenix Arena", "Jubilee Club", "Comedy Factory"],
    },
    {
      title: "Art Exhibition 2025",
      date: "2025-08-18",
      location: "Bangalore",
      image:
        "https://images.stockcake.com/public/2/3/9/2397d77f-af92-4b51-8bb9-d60d138cf4d0_large/vibrant-art-exhibition-stockcake.jpg",
      areas: ["Art Gallery BLR", "Central Art Space"],
    },
    {
      title: "Food & Wine Festival",
      date: "2025-08-22",
      location: "Chennai",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      areas: ["Marina Promenade", "Chennai Trade Centre"],
    },
    {
      title: "Science Fair",
      date: "2025-08-28",
      location: "Hyderabad",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      areas: ["Birla Science Museum", "Tech Arena"],
    },
    {
      title: "Film Festival",
      date: "2025-09-05",
      location: "Vijayawada",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      areas: ["INOX Vijayawada", "City Cinema Hall"],
    },
    {
      title: "Gaming Expo",
      date: "2025-09-10",
      location: "Anantapur",
      image:
        "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
      areas: ["Digital Dome", "Anantapur GameZone"],
    },
  ];

  const ENTRY_FEE = 100;
  let currentEventTitle = "";
  const bookings = [];

  // Elements
  const upcomingBtn = document.getElementById("upcoming-events");
  const eventsContainer = document.getElementById("events-container");
  const bookingsContainer = document.getElementById("bookings-container");

  const modal = document.getElementById("register-modal");
  const modalTitle = document.getElementById("modal-event-title");
  const areaSelect = document.getElementById("area-select");
  const regForm = document.getElementById("registration-form");
  const nameInput = document.getElementById("user-name");
  const numInput = document.getElementById("num-persons");
  const entryFeeSpan = document.getElementById("entry-fee");
  const totalFeeSpan = document.getElementById("total-fee");
  const finalBtn = document.getElementById("final-register-btn");
  const closeModal = document.getElementById("close-modal");
  const timeSelect = document.getElementById("time-select");

  const createBtn = document.getElementById("create-event");
  const createModal = document.getElementById("create-event-modal");
  const cancelBtn = document.getElementById("cancel-create-event");
  const addEventBtn = document.getElementById("add-event-btn");

  const titleInput = document.getElementById("new-title");
  const dateInput = document.getElementById("new-date");
  const locationInput = document.getElementById("new-location");
  const imageInput = document.getElementById("new-image");
  const areasInput = document.getElementById("new-areas");

  const filterDateInput = document.getElementById("filter-date");

  // Functions

  function openRegisterModal(event) {
    currentEventTitle = event.title;
    modalTitle.textContent = `Register for ${event.title}`;
    modal.classList.remove("hidden");
    regForm.classList.add("hidden");
    nameInput.value = "";
    numInput.value = 1;
    timeSelect.value = "";

    areaSelect.innerHTML = "";
    event.areas.forEach((area) => {
      const option = document.createElement("option");
      option.value = area;
      option.textContent = area;
      areaSelect.appendChild(option);
    });

    if (event.areas.length === 1) {
      areaSelect.value = event.areas[0];
      regForm.classList.remove("hidden");
      updateTotal();
    }
  }

  function updateTotal() {
    const num = parseInt(numInput.value) || 1;
    totalFeeSpan.textContent = num * ENTRY_FEE;
  }

  function displayEvents(showAll = false, filterDate = null) {
    eventsContainer.innerHTML = "";
    bookingsContainer.innerHTML = "";

    let eventsToShow = [...events];

    if (filterDate) {
      eventsToShow = eventsToShow.filter((event) => event.date >= filterDate);
    }

    eventsToShow.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (!showAll) {
      eventsToShow = eventsToShow.slice(0, 3);
    }

    if (eventsToShow.length === 0) {
      eventsContainer.innerHTML = "<p>No upcoming events available.</p>";
      return;
    }

    eventsToShow.forEach((event) => {
      const eventIndex = events.indexOf(event);
      const card = document.createElement("div");
      card.classList.add("event-card");
      card.innerHTML = `
        <img src="${event.image}" alt="${event.title}" class="event-poster" />
        <div class="event-details">
          <div class="event-title">${event.title}</div>
          <div>Date: ${event.date}</div>
          <div>Location: ${event.location}</div>
          <button class="register-btn" data-index="${eventIndex}">Register</button>
        </div>
      `;
      eventsContainer.appendChild(card);
    });

    document.querySelectorAll(".register-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-index"));
        openRegisterModal(events[idx]);
      });
    });
  }

  function displayBookings() {
    eventsContainer.innerHTML = "";
    bookingsContainer.innerHTML = "";

    if (bookings.length === 0) {
      bookingsContainer.innerHTML = "<p>No bookings yet.</p>";
      return;
    }

    bookings.forEach((booking) => {
      const card = document.createElement("div");
      card.classList.add("booking-card");
      card.innerHTML = `
        <img src="${booking.image}" alt="${booking.title}" class="booking-poster" />
        <div class="booking-details">
          <div class="booking-title">${booking.title}</div>
          <div><strong>Name:</strong> ${booking.name}</div>
          <div><strong>Area:</strong> ${booking.area}</div>
          <div><strong>Time:</strong> ${booking.time}</div>
          <div><strong>Persons:</strong> ${booking.persons}</div>
          <div><strong>Total Fee:</strong> ₹${booking.totalFee}</div>
        </div>
      `;
      bookingsContainer.appendChild(card);
    });
  }

  function clearCreateEventForm() {
    titleInput.value = "";
    dateInput.value = "";
    locationInput.value = "";
    imageInput.value = "";
    areasInput.value = "";
  }

  // Event Listeners
  areaSelect.addEventListener("change", () => {
    if (areaSelect.value) {
      regForm.classList.remove("hidden");
      updateTotal();
    } else {
      regForm.classList.add("hidden");
    }
  });

  numInput.addEventListener("input", updateTotal);

  finalBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const persons = parseInt(numInput.value);
    const area = areaSelect.value;
    const time = timeSelect.value;

    if (!name || !persons || persons <= 0 || !area || !time) {
      alert("Please fill all fields correctly including a positive number of persons and time.");
      return;
    }

    const event = events.find((e) => e.title === currentEventTitle);
    const totalFee = persons * ENTRY_FEE;

    bookings.push({
      title: currentEventTitle,
      name,
      persons,
      area,
      time,
      totalFee,
      image: event
        ? event.image
        : "https://via.placeholder.com/400x200?text=No+Image",
    });

    alert(
      `✅ Registered!\n${name} - ${persons} person(s) for "${currentEventTitle}" at "${area}" at "${time}".\nTotal Fee: ₹${totalFee}`
    );

    modal.classList.add("hidden");
    displayBookings();
  });

  closeModal.addEventListener("click", () => modal.classList.add("hidden"));
  createBtn.addEventListener("click", () => createModal.classList.remove("hidden"));
  cancelBtn.addEventListener("click", () => {
    createModal.classList.add("hidden");
    clearCreateEventForm();
  });

  addEventBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const date = dateInput.value;
    const location = locationInput.value.trim();
    const image =
      imageInput.value.trim() ||
      "https://via.placeholder.com/400x200?text=New+Event";
    const areas = areasInput.value
      .split(",")
      .map((a) => a.trim())
      .filter((a) => a);

    if (!title || !date || !location || areas.length === 0) {
      alert("Please fill all fields including at least one area separated by commas.");
      return;
    }

    const newEvent = { title, date, location, image, areas };
    events.push(newEvent);
    createModal.classList.add("hidden");
    clearCreateEventForm();
    displayEvents(true);
  });

  upcomingBtn.addEventListener("click", () => displayEvents(true));

  filterDateInput.addEventListener("change", () => {
    const selectedDate = filterDateInput.value;
    if (selectedDate) {
      displayEvents(false, selectedDate);
    }
  });

  // Initial load
  displayEvents(false);
  displayBookings();
});
