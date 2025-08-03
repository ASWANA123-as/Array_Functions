function product() {
  const numberArray = [1, 2, 3, 4];
  return numberArray.reduce((acc, curr) => {
    return acc * curr;
  }, 1);
}

console.log(product());