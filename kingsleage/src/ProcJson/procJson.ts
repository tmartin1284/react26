fetch('./data/team.json')
  .then(response => {
    return response.json();
  })
  .then(jsondata => procesarJSON(jsondata));


function procesarJSON(jsondata) {