require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

//routes
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const siswaRoutes = require('./routes/siswaRoutes');

//middleware global
//CORS - izinkan frontend (beda port/domain) akses API ini
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map(origin => origin.trim());
app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));
app.use(express.json());

//mount routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/siswa', siswaRoutes);

//basic error handle simple
app.use((err, req, res, next) =>{
    console.error(err);
    res.status(err.status || 500).json({error : err.message || ' Internal Server Error'});
})

//start
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server berjalan pada port ${PORT}`);
})