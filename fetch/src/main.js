// fetch('https://chabloz.eu/sw/info.php?id=18')
//   .then(resp => resp.json())
//   .then(client => console.log(client));
// console.log('test');

async function loadClient(id) {
  const resp = await fetch('https://chabloz.eu/sw/info.php?id=' + id);
  const client = await resp.json();
  return client;
  // test
}

loadClient(17).then(client => console.log(client));
loadClient(18).then(client => console.log(client));
loadClient(19).then(client => console.log(client));
console.log('test');


