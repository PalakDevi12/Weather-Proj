import { createContext, useState ,useContext,useEffect} from "react";
import Authcontext from "./Authcontext";

const Locationcontext = createContext();

export const LocationProvider =({children})=>{

  const [location, setLocation] = useState({});
  const [address, setAddress] = useState({});
  const [weather, setWeather] = useState({});
  const [explore, setexplore] = useState([]);   // FIXED

  const { isLoggedIn } = useContext(Authcontext);
   
  const getLocation = async () =>
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const long = position.coords.longitude;

        setLocation({
          latitude: lat,
          longitude: long,
        });

        const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${long}&localityLanguage=en`;

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&hourly=temperature_2m,wind_speed_10m,wind_direction_10m,rain,weather_code`;

        const exploreUrl = `https://api.geoapify.com/v2/places?categories=accommodation.hotel,airport.international,commercial.chemist,commercial.clothing.women&filter=circle:${long},${lat},3000&apiKey=dd08ffe7b861455abd35fcc6f6cc5949`; // FIXED (removed space)

        // -------- Address --------
        (async () => {
          const response = await fetch(url);
          const data = await response.json();

          setAddress({
            city: data.city,
            country: data.countryName,
          });
        })();

        // -------- Weather --------
        (async () => {
          const response = await fetch(weatherUrl);
          const weatherData = await response.json();

          const weatherCode = weatherData.current_weather.weathercode;
          const temperature = weatherData.hourly.temperature_2m[0];

          setWeather({
            weatherCode: weatherCode,
            temperature: temperature,
          });
        })();

        // -------- Explore --------
        const getexplore = async () => {
          try {
            const response = await fetch(exploreUrl);
            const exploreData = await response.json();

            setexplore(exploreData.features || []); // FIXED
            console.log(exploreData);
          } catch (error) {
            console.log("error");
          }
        };

        getexplore();
      },

      (error) => {
        console.log(error);
      }
    );

  useEffect(() => {
    console.log(weather);
  }, [weather, explore]);

  return (
    <Locationcontext.Provider
      value={{ getLocation, location, address, weather, explore }}
    >
      {children}
    </Locationcontext.Provider>
  );
};

export default Locationcontext;
