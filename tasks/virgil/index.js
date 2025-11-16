import { triangle } from "./triangle.js";
import { buatRentang } from "./buatRentang.js";
import { processNumbers } from "./processNumbers.js";
import { fetchAsync, thenCatch } from "./fetchData.js";
import { getDataFromServer, processData } from "./getDataFromServer.js";

const func = {
  triangle,
  buatRentang,
  processNumbers,
  thenCatch,
  fetchAsync,
  getDataFromServer,
  processData,
};

export default func;
