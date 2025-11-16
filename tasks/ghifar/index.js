import buatRentan from "./buatRentang.js";
import { asyncAwait, thenCatch } from "./fetchData,.js";
import { getDataFromServer, processData } from "./getDataFromServer.js";
import { prosesNumber } from "./processNumber.js";
import { triangle } from "./triangle.js";

const func = {
  triangle,
  buatRentan,
  prosesNumber,
  thenCatch,
  asyncAwait,
  getDataFromServer,
  processData,
};
export default func;