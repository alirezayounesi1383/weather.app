let res;
function api() {
  let search = document.querySelector("#search");
  search.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      btn.click();
    }
  });
  let btn = document.querySelector("#btn");
  let key = "fdae8c0ead838c43bc2099f6e232a3f3";
  let body = document.querySelector("main.body");
  let foot = document.querySelector("footer.foot");
  let windspeed = document.querySelector("footer.foot>section.wind>div.txt");
  let humidity = document.querySelector("footer.foot>section.hum>div.txt");
  let week = document.querySelector("div.sevendays");
  let date = document.querySelector("div.time");
  let loading = document.querySelector(".loading");

  const update = `<span>
          <div class="green"></div>
          updated just now
        </span>`;
  btn.addEventListener("click", function createReq() {
    let cityName = search.value.trim();

    if (!cityName) return;

    btn.disabled = true;
    loading.style.display = "flex";
    let xhr = new XMLHttpRequest();
    xhr.timeout = 10000; // 10 seconds
    xhr.open(
      "get",
      `https://api.openweathermap.org/data/2.5/forecast?q=${search.value}&appid=${key}&units=metric`,
    );

    xhr.onload = () => {
      loading.style.display = "none";
      btn.disabled = false;

      if (xhr.status === 200) {
        let res = JSON.parse(xhr.response);

        let city = res.city.name;
        let country = res.city.country;
        let temp = res.list[0].main.temp;
        let hum = res.list[0].main.humidity;
        let wind = res.list[0].wind.speed;
        let weather = res.list[0].weather[0].description;

        let time = res.list[0].dt_txt;

        let dailyWeather = res.list.filter(function (item) {
          return item.dt_txt.includes("12:00:00");
        });
        search.value = "";
        body.style.display = "flex";
        foot.style.display = "flex";
        body.innerHTML = `
       <div class="city glass">
        <h2 class="name">${city}(${country})</h2>
       
        <h1 class="temp">${temp} c<sup>.</sup></h1>
        <h3 class="status">${weather}</h3>
        ${update}
      </div>
    `;
        date.innerHTML = `
    ${time}`;
        humidity.innerHTML = `
       
   <p class="title">humidity</p>
          <span>${hum}%</span>
         
   `;
        windspeed.innerHTML = `
      
          <p class="title">wind</p>
          <p class="speed">
           ${wind}
            <span>m/s</span>
          </p>
      
   `;
        week.innerHTML = "";
        dailyWeather.map((day) => {
          week.innerHTML += `
    <div class="days">
            <span class="name">${day.dt_txt}</span>
            <img
              src="./assets/img/weather-icon/${day.weather[0].icon}@2x.png"
              alt="stat"
              class="stat"
            />
            <p class="temp">${day.main.temp}c<sup>.</sup></p>
          </div>
    `;
        });
      } else {
        let error = JSON.parse(xhr.response);
        alert(error.message || "Something went wrong!");
      }
    };
    xhr.onerror = function () {
      loading.style.display = "none";
      btn.disabled = false;

      alert("Connection error! Please try again.");
    };
    xhr.ontimeout = function () {
      loading.style.display = "none";
      btn.disabled = false;

      alert("Request timed out! Please try again.");
    };
    xhr.send();
  });
}
export { api, res };
