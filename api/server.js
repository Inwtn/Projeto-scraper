const express = require('express');
const cors = require('cors');
const { Client } = require('pg');

const app = express();
const porta = 3000;


app.use(cors());

app.use(express.json());


const dbClient = new Client({
    user: 'root',
    host: 'localhost',
    database: 'scraper_db',
    password: 'rootpassword',
    port: 5432,
});


dbClient.connect()
    .then(() => console.log("🟢 Conectado ao PostgreSQL (API)!"))
    .catch(err => console.error("❌ Erro ao conectar no banco:", err));


app.get('/vagas', async (req, res) => {
    try {
        console.log("📥 Requisição recebida em /vagas");
        
        const resultado = await dbClient.query('SELECT * FROM vagas ORDER BY id DESC');
        
        
        res.json(resultado.rows);
    } catch (erro) {
        console.error("Erro na busca:", erro);
        res.status(500).json({ erro: "Erro ao buscar as vagas no banco de dados" });
    }
});


app.listen(porta, () => {
    console.log(`🚀 API rodando em http://localhost:${porta}`);
});