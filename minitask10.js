// filter

const ages = [32, 33, 16, 40];

const data = (age) => {
  return age >= 18;
};
const datas = ages.filter(data);

console.log(datas);

//

let result = []; // ini wajib bikin di luar loop

for (let i = 0; i < ages.length; i++) {
  if (ages[i] >= 18) {
    result = [...result, ages[i]];
  }
}

console.log(result);
