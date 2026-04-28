const express = require("express");
const mysql = require("mysql2");

const app = express();
const port = 3000;

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'tabelphp'
});

db.connect((err) => {
    if (err) throw err;
    console.log('berhasil terkoneksi dengan database');
}) 

app.get('/api/mahasiswa', (req, res) =>  {
    const sql = "SELECT * FROM mahasiswa";
    db.query(sql, (err, results) => {
        if(err){
            return res.status(500).json({ error: err.message});
        } 
        res.status(200).json({
            message: "data mahasiswa berhasil ditampilkan",
            data: results
        });
    }); 
});

app.post('/api/mahasiswa', (req, res) => {
    const {nim, nama, fakultas, jurusan, kelamin} = req.body;

    if (!nama || !nim || !fakultas || !jurusan || !kelamin){
        return res.status(400).json({message: "semua kolom wajib diisi"});
    }
    const sql = "INSERT INTO mahasiswa (nim, nama, fakultas, jurusan, kelamin) VALUES (?,?,?,?,?)";

    db.query(sql, [nim, nama, fakultas, jurusan, kelamin], (err, result) => {
        if (err){
            return res.status(500).json({error: err.message});
        }
        res.status(200).json({
            message: "data mahasiswa berhasil disimpan",
            nim_terdaftar: nim
        });
    }); 
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});