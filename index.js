//weather app
const weatherform=document.querySelector(".weatherform")
const cityinput = document.querySelector(".cityinput");
const card = document.querySelector(".card");
const apikey="d2ef26175c540fe30480358769c244ab";
weatherform.addEventListener("submit", async event => {
event.preventDefault();
const city=cityinput.value;
if (city){
    try{const weatherData = await getweatherData(city);
displayweatherinfo(weatherData);
    }
catch(error){
    console.error(error);
    DisplayError(error)
}
}
else{
    DisplayError("please enter a city")
}
});
async function getweatherData(city) {
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`
    const response=await fetch(apiurl);
    console.log(response)
    if(!response.ok){
        throw new Error("could not fetch weather data")
    }
        return await response.json();
    
}
function displayweatherinfo(data){
    const { name: city, main: { temp, humidity }, weather } = data;
const { description, id } = weather[0]; // Extract first weather object

    card.textContent="";
    card.style.display="flex";
const cityDisplay=document.createElement("h1")
const tempDisplay=document.createElement("p")
const humidityDisplay=document.createElement("p")
const descDisplay=document.createElement("p")
const weatherEmoji=document.createElement("p")
cityDisplay.textContent = city;
tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°c`;
humidityDisplay.textContent=`Humidity:${humidity}%`;
descDisplay.textContent = description;
weatherEmoji.textContent=getweatheremoji(id)

cityDisplay.classList.add("citydisplay")
tempDisplay.classList.add("tempdisplay")
humidityDisplay.classList.add("humiditydisplay")
descDisplay.classList.add("descdisplay")
weatherEmoji.classList.add("weatheremoji")
card.appendChild(cityDisplay)
card.appendChild(tempDisplay)
card.appendChild(humidityDisplay)
card.appendChild(descDisplay)
card.appendChild(weatherEmoji)
}
function getweatheremoji(weatherid){
    switch(true){
        case(weatherid>=200 && weatherid < 300 ):
        return "⛈";
         case(weatherid>=300 && weatherid < 400 ):
        return "🌧";
         case(weatherid>=500 && weatherid < 600 ):
        return "⛈";
         case(weatherid>=600 && weatherid < 700 ):
        return "❄";
         case(weatherid>=700 && weatherid < 800 ):
        return "🌫";
         case(weatherid===800  ):
        return "🌞";
         case(weatherid>=801 && weatherid < 810 ):
        return "☁";
        default:
            return "?";
    }

}
function DisplayError(message){
const errorDisplay=document.createElement("p")
errorDisplay.textContent=message;
errorDisplay.classList.add("errordisplay");
card.textContent=""
card.style.display="flex"
card.appendChild(errorDisplay);
}