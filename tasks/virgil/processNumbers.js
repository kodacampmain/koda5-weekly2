export const processNumbers = (numbers) => {
  let data = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      console.log("1");
    } else {
      data = [...data, numbers[i]];
    }
  }
  const result = data.reduce((acc, item) => {
    return acc * item;
  }, 1);
  return result;
};
// gunakan reduce untuk mengeluarkan satu nilai
