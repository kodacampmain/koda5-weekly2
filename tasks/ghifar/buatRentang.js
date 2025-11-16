export default function buatRentan(num1, num2) {
  let result = "";
  for (let y = num1; y <= num2; y++) {
    if (y === num2) {
      result += y;
    } else {
      result += `${y}, `;
    }
  }
  return result;
}
// buatRentan(1, 5);
