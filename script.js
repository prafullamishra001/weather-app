const gl=document.getElementById("getlocation")
const info=document.getElementById("info")

async function getData(lat,long){
const response= await fetch(`http://api.weatherapi.com/v1/current.json?key=0d1404eb411a457cb2821739253010&q=${lat},${long}&aqi=yes`)
return await response.json()
}

async function gotlocation(position){
    const lat=position.coords.latitude;
    const long=position.coords.longitude;
    const result = await getData(lat,long);
    info.innerText=`${result.location.name},${result.location.region} - ${result.location.country}`

}

function failed(){
    console.log("some error occured in between")
}

gl.addEventListener('click',async()=>{
navigator.geolocation.getCurrentPosition(gotlocation,failed)
})