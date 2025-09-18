import axios from "axios";

const URl = "https://restcountries.com/v3.1";

export const getCountriesByRegion = (region = "europe") =>
  axios
    .get(
      `${URl}/region/${region} ? fields = name,capital,population,region,flags,cca3`
    )
    .then((r) => r.data);

export const getCountryByName = (name) =>
  axios
    .get(`${URl}/name/${encodeURIComponent(name)} ? fullText = True`)
    .then((r) => r.data[0]);
