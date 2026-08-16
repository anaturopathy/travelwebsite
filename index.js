const destinationPlans = {
  Bali: {
    title: "Bali getaway",
    vibe: "Adventure",
    days: "4 days",
    itinerary: [
      {
        day: "Day 1",
        title: "Ubud temple stroll",
        text: "Start with a sunrise walk through jungle rice terraces and visit a sacred temple before lunch in the hills."
      },
      {
        day: "Day 2",
        title: "Beach and wellness",
        text: "Spend the afternoon at Seminyak Beach, followed by a sunset spa ritual and a beachside dinner."
      },
      {
        day: "Day 3",
        title: "Waterfall trail",
        text: "Explore Bali’s lush jungle with a waterfall hike, swim stop, and an optional waterfall photography session."
      },
      {
        day: "Day 4",
        title: "Sunset cliff escape",
        text: "End the trip with a scenic clifftop viewpoint, local market shopping, and a candlelit final dinner."
      }
    ],
    highlights: [
      { label: "Best for", text: "Sunrise adventures, beaches, wellness, and lush nature escapes." },
      { label: "Ideal vibe", text: "Blend of unwind time with immersive cultural experiences." },
      { label: "Must do", text: "A cliffside sunset and a traditional Balinese cooking class." }
    ]
  },
  Paris: {
    title: "Paris romance",
    vibe: "Culture",
    days: "5 days",
    itinerary: [
      {
        day: "Day 1",
        title: "Eiffel Tower evening",
        text: "Check into a charming neighborhood and end the day at the Eiffel Tower for a golden-hour view."
      },
      {
        day: "Day 2",
        title: "Museum day",
        text: "Visit the Louvre, stroll through Le Marais, and enjoy lunch in a classic Parisian café."
      },
      {
        day: "Day 3",
        title: "Seine cruise",
        text: "Take a sunset river cruise and wander through the city’s romantic streets with a pastry stop."
      },
      {
        day: "Day 4",
        title: "Montmartre charm",
        text: "Explore the artists’ quarter, visit Sacré-Cœur, and enjoy a cozy dinner with live music."
      },
      {
        day: "Day 5",
        title: "Last stroll",
        text: "Spend your final morning at a boutique market and end with a café breakfast before departure."
      }
    ],
    highlights: [
      { label: "Best for", text: "Art lovers, couples, and first-time Europe travelers." },
      { label: "Ideal vibe", text: "Elegant, romantic, and full of classic city energy." },
      { label: "Must do", text: "An evening Seine cruise and a museum-hopper day." }
    ]
  },
  Kyoto: {
    title: "Kyoto heritage journey",
    vibe: "Culture",
    days: "4 days",
    itinerary: [
      {
        day: "Day 1",
        title: "Old town walk",
        text: "Explore Gion’s lantern-lit lanes and stop for tea in a traditional machiya house."
      },
      {
        day: "Day 2",
        title: "Temple route",
        text: "Visit Fushimi Inari, Kiyomizu-dera, and a quiet garden for a spiritual and scenic experience."
      },
      {
        day: "Day 3",
        title: "Tea and food culture",
        text: "Take a tea ceremony class, try kaiseki dining, and explore hidden neighborhood cafés."
      },
      {
        day: "Day 4",
        title: "Arashiyama escape",
        text: "Spend the day by the bamboo grove, river walk, and a mountain train ride through green hills."
      }
    ],
    highlights: [
      { label: "Best for", text: "Culture seekers, photographers, and quiet city getaways." },
      { label: "Ideal vibe", text: "Serene and immersive with rich traditions and beautiful food." },
      { label: "Must do", text: "A tea ceremony and a temple morning before sunrise." }
    ]
  },
  Santorini: {
    title: "Santorini island escape",
    vibe: "Relaxation",
    days: "5 days",
    itinerary: [
      {
        day: "Day 1",
        title: "Caldera arrival",
        text: "Settle in, enjoy a welcome drink, and watch the sunset from a whitewashed cliffside terrace."
      },
      {
        day: "Day 2",
        title: "Beach and boat day",
        text: "Spend a day sailing around the island, stopping for swims, snorkeling, and seaside lunch."
      },
      {
        day: "Day 3",
        title: "Village stroll",
        text: "Explore charming villages, try local wines, and browse artisan boutiques and street cafes."
      },
      {
        day: "Day 4",
        title: "Spa and sunset",
        text: "Take a slow day with a spa session, a rooftop dinner, and a view of the glowing volcanic caldera."
      },
      {
        day: "Day 5",
        title: "Blue dome morning",
        text: "Walk the iconic blue-domed lanes for memorable photos, then enjoy a final brunch by the sea."
      }
    ],
    highlights: [
      { label: "Best for", text: "Couples, honeymooners, and travelers who love scenic coastlines." },
      { label: "Ideal vibe", text: "Slow, luxurious, and made for golden-hour memories." },
      { label: "Must do", text: "A catamaran cruise and sunset dinner overlooking the caldera." }
    ]
  },
  Reykjavík: {
    title: "Reykjavík Nordic adventure",
    vibe: "Adventure",
    days: "4 days",
    itinerary: [
      {
        day: "Day 1",
        title: "Harbor and hot springs",
        text: "Discover the city center, take in the harbor scene, and relax in a geothermal pool in the evening."
      },
      {
        day: "Day 2",
        title: "Golden Circle",
        text: "Explore waterfalls, geysers, and volcanic landscapes while taking in the expansive Icelandic views."
      },
      {
        day: "Day 3",
        title: "South coast drive",
        text: "Visit black-sand beaches, mountain views, and local cafés on a scenic south coast route."
      },
      {
        day: "Day 4",
        title: "Northern lights chase",
        text: "End your trip with a late-night aurora hunt and a warm dinner by the fireside."
      }
    ],
    highlights: [
      { label: "Best for", text: "Adventure travelers, photographers, and nature lovers." },
      { label: "Ideal vibe", text: "Wild, cinematic, and full of dramatic landscapes." },
      { label: "Must do", text: "A northern lights evening and a geothermal soak after a long day outdoors." }
    ]
  }
};

const destinationCards = document.querySelectorAll(".destination-card");
const destinationSelect = document.getElementById("destination");
const itineraryTitle = document.getElementById("itinerary-title");
const tripTag = document.getElementById("trip-tag");
const tripDays = document.getElementById("trip-days");
const itineraryList = document.getElementById("itinerary-list");
const insightTitle = document.getElementById("insight-title");
const insightDetails = document.getElementById("insight-details");
const tripForm = document.getElementById("trip-form");

function renderItinerary(destination) {
  const plan = destinationPlans[destination] || destinationPlans.Bali;
  itineraryTitle.textContent = plan.title;
  tripTag.textContent = plan.vibe;
  tripDays.textContent = plan.days;
  insightTitle.textContent = destination;

  itineraryList.innerHTML = plan.itinerary
    .map(
      (item) => `
        <li>
          <div class="day-badge">${item.day.split(" ")[1]}</div>
          <div>
            <h4>${item.title}</h4>
            <p>${item.text}</p>
          </div>
        </li>
      `
    )
    .join("");

  insightDetails.innerHTML = plan.highlights
    .map(
      (item) => `
        <div class="insight-box">
          <strong>${item.label}</strong>
          <p>${item.text}</p>
        </div>
      `
    )
    .join("");
}

destinationCards.forEach((card) => {
  card.addEventListener("click", () => {
    const destination = card.dataset.destination;
    destinationSelect.value = destination;
    destinationCards.forEach((item) => item.classList.toggle("active", item === card));
    renderItinerary(destination);
  });
});

destinationSelect.addEventListener("change", (event) => {
  const destination = event.target.value;
  destinationCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.destination === destination);
  });
  renderItinerary(destination);
});

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const tripDestination = destinationSelect.value;
  const selectedDates = document.getElementById("start-date").value;
  const endDate = document.getElementById("end-date").value;
  const travelers = document.getElementById("travelers").value;
  const budget = document.getElementById("budget").value;
  const vibe = document.getElementById("vibe").value;

  const summary = `${tripDestination} • ${travelers} • ${budget} • ${vibe}`;
  tripTag.textContent = vibe;
  tripDays.textContent = selectedDates && endDate ? `${selectedDates} to ${endDate}` : "Tailored trip";
  itineraryTitle.textContent = `Your ${tripDestination} plan is ready`;

  const intro = `
    <li>
      <div class="day-badge">✓</div>
      <div>
        <h4>Trip summary</h4>
        <p>${summary}</p>
      </div>
    </li>
  `;

  const result = destinationPlans[tripDestination]?.itinerary.slice(0, 2) || destinationPlans.Bali.itinerary.slice(0, 2);
  itineraryList.innerHTML = intro + result
    .map(
      (item) => `
        <li>
          <div class="day-badge">${item.day.split(" ")[1]}</div>
          <div>
            <h4>${item.title}</h4>
            <p>${item.text}</p>
          </div>
        </li>
      `
    )
    .join("");

  insightTitle.textContent = `${tripDestination}`;
  insightDetails.innerHTML = `
    <div class="insight-box">
      <strong>Planner note</strong>
      <p>Your trip is customized for ${travelers.toLowerCase()} with a ${budget.toLowerCase()} budget and a ${vibe.toLowerCase()} travel mood.</p>
    </div>
  `;
});

renderItinerary("Bali");
