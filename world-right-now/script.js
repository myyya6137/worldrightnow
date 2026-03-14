const cities = [
  { name: "Tokyo", country: "Japan", timezone: "Asia/Tokyo" },
  { name: "Paris", country: "France", timezone: "Europe/Paris" },
  { name: "New York", country: "USA", timezone: "America/New_York" },
  { name: "Amsterdam", country: "Netherlands", timezone: "Europe/Amsterdam" },
  { name: "Seoul", country: "South Korea", timezone: "Asia/Seoul" },
  { name: "Taipei", country: "Taiwan", timezone: "Asia/Taipei" },
  { name: "Sydney", country: "Australia", timezone: "Australia/Sydney" },
  { name: "London", country: "United Kingdom", timezone: "Europe/London" },
  { name: "Rome", country: "Italy", timezone: "Europe/Rome" },
  { name: "Bangkok", country: "Thailand", timezone: "Asia/Bangkok" },
  { name: "Barcelona", country: "Spain", timezone: "Europe/Madrid" },
  { name: "Istanbul", country: "Turkey", timezone: "Europe/Istanbul" }
];

const card = document.getElementById('city-card');
const cityNameEl = document.getElementById('city-name');
const localTimeEl = document.getElementById('local-time');
const cityPhotoEl = document.getElementById('city-photo');
const photoContainer = document.querySelector('.photo-container');
const actionBtn = document.getElementById('action-btn');
const introText = document.getElementById('intro-text');

let currentCity = null;
let timer = null;

function updateTime() {
  if (!currentCity) return;

  const options = {
    timeZone: currentCity.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  };

  try {
    const formatter = new Intl.DateTimeFormat([], options);
    localTimeEl.textContent = formatter.format(new Date());
  } catch (e) {
    console.error("Timezone error:", e);
    localTimeEl.textContent = "Time unavailable";
  }
}

async function showRandomCity() {
  // Disable button and show loading state
  actionBtn.disabled = true;
  const originalBtnText = actionBtn.textContent;
  actionBtn.innerHTML = '<span class="loading-text">Finding a place...</span>';

  // Pick a random city different from the current one
  let nextCity;
  do {
    nextCity = cities[Math.floor(Math.random() * cities.length)];
  } while (nextCity === currentCity);

  currentCity = nextCity;

  // Hide card if it was visible
  card.classList.remove('visible');

  // Prepare photo
  photoContainer.classList.add('loading');
  cityPhotoEl.style.opacity = '0';

  // Use Picsum as a reliable fallback for Unsplash Source
  const photoUrl = `https://picsum.photos/seed/${currentCity.name.toLowerCase()}/1600/900`;

  // Preload image
  const img = new Image();
  img.src = photoUrl;
  img.referrerPolicy = "no-referrer";

  img.onload = () => {
    // Update UI
    introText.textContent = `Right now in ${currentCity.name}...`;
    cityNameEl.textContent = `${currentCity.name}, ${currentCity.country}`;
    cityPhotoEl.src = photoUrl;

    // Show card with a slight delay for smooth transition
    setTimeout(() => {
      card.classList.add('visible');
      photoContainer.classList.remove('loading');
      cityPhotoEl.style.opacity = '1';
      
      // Restore button
      actionBtn.disabled = false;
      actionBtn.textContent = originalBtnText;
    }, 600);

    // Start time updates
    if (timer) clearInterval(timer);
    updateTime();
    timer = setInterval(updateTime, 1000);
  };

  img.onerror = () => {
    console.error("Failed to load image");
    actionBtn.disabled = false;
    actionBtn.textContent = originalBtnText;
    photoContainer.classList.remove('loading');
  };
}

actionBtn.addEventListener('click', showRandomCity);