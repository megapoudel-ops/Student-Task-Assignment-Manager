const app = require('./app');
const connectDB = require('./config/database');
const port = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(port, () => console.log(`Server running on ${port}`));
}).catch(err => { console.error(err); process.exit(1); });
