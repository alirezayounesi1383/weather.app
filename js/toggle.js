function toggle() {
  let light = document.querySelector(".light");
  let dark = document.querySelector(".dark");
  let body = document.querySelector("body");
  let toggle = document.querySelector("div.toggle");
  let main = document.querySelector("div.city");

  toggle.addEventListener("click", function () {
    body.classList.toggle("night");
    let flag = body.classList.contains("night");
    if (flag) {
      dark.style.scale = "1";
      light.style.scale = "0";
      
    } else {
      dark.style.scale = "0";
      light.style.scale = "1";
      
    }
  });
}
export { toggle };
