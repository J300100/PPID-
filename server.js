const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Helper function to read JSON files
const readJSON = (filename) => {
  try {
    const data = fs.readFileSync(path.join(__dirname, 'data', filename), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
};

// API Routes
app.get('/api/berita', (req, res) => {
  const berita = readJSON('berita.json');
  res.json(berita);
});

app.get('/api/regulasi', (req, res) => {
  const regulasi = readJSON('regulasi.json');
  res.json(regulasi);
});

app.get('/api/informasi/berkala', (req, res) => {
  const data = readJSON('informasi-berkala.json');
  res.json(data);
});

app.get('/api/informasi/serta-merta', (req, res) => {
  const data = readJSON('informasi-serta-merta.json');
  res.json(data);
});

app.get('/api/informasi/setiap-saat', (req, res) => {
  const data = readJSON('informasi-setiap-saat.json');
  res.json(data);
});

app.get('/api/penilaian', (req, res) => {
  const data = readJSON('indikator-penilaian.json');
  res.json(data);
});

app.post('/api/permohonan', (req, res) => {
  console.log('=== PERMOHONAN INFORMASI PUBLIK ===');
  console.log('Waktu:', new Date().toISOString());
  console.log('Data:', req.body);
  console.log('=====================================');
  
  res.json({ 
    success: true, 
    message: 'Terima kasih! Permohonan Anda akan segera diproses oleh PPID Kanwil Kemenag Aceh.' 
  });
});

app.post('/api/saran', (req, res) => {
  console.log('=== SARAN/MASUKAN PUBLIK ===');
  console.log('Waktu:', new Date().toISOString());
  console.log('Data:', req.body);
  console.log('============================');
  
  res.json({ 
    success: true, 
    message: 'Terima kasih atas saran Anda!' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server PPID Kemenag Aceh berjalan di http://localhost:${PORT}`);
  console.log(`📁 Serving static files from: ${path.join(__dirname, 'public')}`);
});