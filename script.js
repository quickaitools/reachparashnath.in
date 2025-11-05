let map;
let userMarker;
const parasnathCoords = { lat: 23.9335, lng: 86.1500 };

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: parasnathCoords,
    zoom: 7,
  });

  new google.maps.Marker({
    position: parasnathCoords,
    map: map,
    title: "Parasnath Hill",
  });
}

function detectLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };

      if (userMarker) userMarker.setMap(null);

      userMarker = new google.maps.Marker({
        position: userLocation,
        map: map,
        title: "Your Location",
      });

      map.setCenter(userLocation);
    });
  } else {
    alert("Geolocation not supported.");
  }
}

function showRoute() {
  const locationInput = document.getElementById("location").value;
  const vehicle = document.getElementById("vehicle").value;

  if (!locationInput) {
    alert("Please enter your location or use auto-detect.");
    return;
  }

  const directionsService = new google.maps.DirectionsService();
  const directionsRenderer = new google.maps.DirectionsRenderer();
  directionsRenderer.setMap(map);

  directionsService.route(
    {
      origin: locationInput,
      destination: parasnathCoords,
      travelMode: google.maps.TravelMode.DRIVING,
    },
    (response, status) => {
      if (status === "OK") {
        directionsRenderer.setDirections(response);

        const distance = response.routes[0].legs[0].distance.value / 1000; // in km
        let rate = vehicle === "cab" ? 15 : 10;
        let fare = Math.round(distance * rate);
        document.getElementById("fare-output").innerText = `Estimated fare for ${vehicle}: ₹${fare}`;
      } else {
        alert("Could not find route: " + status);
      }
    }
  );
}

function submitBooking(event) {
  event.preventDefault();

  const name = document.getElementById("username").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (name === "" || phone.length !== 10) {
    alert("Please enter a valid name and 10-digit phone number.");
    return;
  }

  alert(`✅ Booking confirmed!\nThank you, ${name}. Our team will contact you at ${phone}.`);

  // clear form fields after booking
  document.getElementById("username").value = "";
  document.getElementById("phone").value = "";

  // clear fare output if present
  const fareEl = document.getElementById("fare-output");
  if (fareEl) fareEl.innerText = "";

}