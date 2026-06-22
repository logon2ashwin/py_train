let ipStrs = ["eat","tea","tan","ate","nat","bat"]
let result = []


// const checkAnagram = (map, string) => {
//   string.split("").forEach(element => {
//     if(map[element]) map[element]--;
//   });

//   return Object.keys(map).every(el => map[el] == 0);
// };

// const groupAnagram = (array) => {
//   let [ currentStr  ] = array.splice(0,1);
//   let currentSubset = [currentStr];

//   let currentStrMap = currentStr.split("").reduce((acc,val) => {
//     acc[val] === undefined ? acc[val] = 1 : acc[val]++; 
//     return acc;
//   }, {});

//   let anagramIndexes = []
//   array.forEach((el, i) => {
//     if(checkAnagram({...currentStrMap}, el))  {
//       currentSubset.push(el);
//       anagramIndexes.push(i);
//     }
//   }
// )

//   if(anagramIndexes.length) {
//     anagramIndexes.forEach(e => array.splice(e,1))
//   }
//   if(currentSubset.length) result.push(currentSubset);
//   if (array.length) groupAnagram(array);
// }

// groupAnagram(ipStrs);
// console.log(result);



const groupAnagrams = (arr) => {
  const groupedMap = {};
  arr.forEach(a => {
    let sorted = a.split("").sort().join();
    if(groupedMap[sorted]) {
      groupedMap[sorted].push(a)
    }
    else {
      groupedMap[sorted] = [a]
    }
  })
  console.log(Object.values(groupedMap));
}

groupAnagrams(ipStrs);