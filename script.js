
  const container = document.querySelector("#toolsContainer");
  const all = document.querySelector(".all");
  const active = document.querySelector(".actives");
  const inactive = document.querySelector(".inactive");
function cardContent(data){
      const card = document.createElement("div");
      card.className = "tool-card";

      card.innerHTML = 
            `
        <div class="tool-cont">
          <div>
            <img src="${data.logo}" alt="${data.name} logo" />
          </div>
          <div class="tool-info">
            <h3>${data.name}</h3>
            <p>${data.description}</p>
          </div>
          </div>
          <div class="toggle">
            <div>
            <button class="tool-btn">Remove</button>
            </div>
            <div>
            <label class="switch">
                <input type="checkbox" ${data.isActive ? "checked" : ""}>
                <span class="slider"></span>
            </label>
          </div>
        </div>
            `
      container.appendChild(card)            
}

// .......... Fetching the JSON data ...............
async function fetchJsonData(url) {
  try {
    const result = await fetch ("data.json");
    const data = await result.json();
    // console.log(data)
    data.forEach(item => {
      cardContent(item)
    })

    all.addEventListener("click", (e)=>{
      container.innerHTML = " "
      data.forEach(item => {
        cardContent(item)
      })
    })
    inactive.addEventListener("click", (e)=>{
      container.innerHTML = " "
      data.forEach(item =>{
        if(!item.isActive) cardContent(item)
      })
    })
    active.addEventListener("click", (e)=>{
      container.innerHTML = " "
      data.forEach(item => {
        if(item.isActive) cardContent(item)
      })
    })

  } catch (error) {
    console.log(error)
  }
}
fetchJsonData()

let lightmode = localStorage.getItem("lightmode");
const themeSwitch = document.querySelector(".mode");

const enableLightmode = () =>{
  document.body.classList.add("lightmode")
  localStorage.setItem("lightmode", "active")
}

const disableLightmode = () => {
  document.body.classList.remove('lightmode')
  localStorage.setItem("lightmode", null)
}

if(lightmode === "active") enableLightmode()

themeSwitch.addEventListener("click", ()=>{
  lightmode = localStorage.getItem("lightmode")
  lightmode !== "active" ? enableLightmode() : disableLightmode()
})