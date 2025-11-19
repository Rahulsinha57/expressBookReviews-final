const axios = require('axios');

const isbn = "1"; // replace with any book ISBN

axios.get(`http://localhost:5000/books/isbn/${isbn}`)
     .then(response => console.log(response.data))
     .catch(err => console.error(err));
