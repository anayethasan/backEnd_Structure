const app = require('./app');
const config = require('./config/config');
const port = config.app.port || 5001;


app.listen(port, () =>{
    console.log(`Servar is running at http://localhost:${port}`);
});