const kalit = "644f6ce0ca9e401ebb891832211707";

function havoOlish() {
  const davlat = document.getElementById("countryInput").value;
  const natijaDiv = document.getElementById("result");

  // 1. ob havo
  fetch(`https://api.weatherapi.com/v1/forecast.json?key=${kalit}&q=${davlat || "namangan"}&days=1&aqi=yes&alerts=yes`)
    .then(res => res.json())
    .then(iqlimData => {
      if (iqlimData.error) {
        natijaDiv.innerHTML = `<p>Xatolik: ${iqlimData.error.message}</p>`;
        return;
      }

      const name = iqlimData.location.name;
      const temp = iqlimData.current.temp_c;
      const description = iqlimData.current.condition.text;
      const localTime = iqlimData.location.localtime;

      natijaDiv.innerHTML = `
        <h2>${name}</h2>
        <p><strong>Harorat:</strong> ${temp}°C</p>
        <p><strong>Ob-havo:</strong> ${description}</p>
        <p><strong>Vaqt:</strong> ${localTime}</p>
      `;
    })
    .catch(err => {
      natijaDiv.innerHTML = `<p>Xatolik: ${err.message}</p>`;
    });
}
