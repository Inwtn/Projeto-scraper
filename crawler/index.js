const puppeteer = require('puppeteer');
const { Client } = require('pg');


const dbClient = new Client({
    user: 'root',
    host: 'localhost',
    database: 'scraper_db',
    password: 'rootpassword',
    port: 5432,
});

async function iniciarCrawler() {
    try {
        
        await dbClient.connect();
        console.log("🟢 Conectado ao PostgreSQL!");

        console.log("🌐 Abrindo o navegador...");
        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();

        
        await page.goto('https://news.ycombinator.com/jobs');
        
        
        console.log("🔍 Lendo os dados da página...");
        const vagasExtraidas = await page.evaluate(() => {
            
            const linhas = document.querySelectorAll('.athing');
            const dados = [];

            linhas.forEach(linha => {
                const linkElemento = linha.querySelector('.titleline > a');
                if (linkElemento) {
                    dados.push({
                        titulo: linkElemento.innerText,
                        empresa: 'Hacker News', 
                        link: linkElemento.href
                    });
                }
            });
            
            return dados;
        });

        console.log(`✅ Foram encontradas ${vagasExtraidas.length} vagas. Salvando no banco...`);

        
        for (const vaga of vagasExtraidas) {
            
            const query = `
                INSERT INTO vagas (titulo, empresa, link) 
                VALUES ($1, $2, $3) 
                ON CONFLICT (link) DO NOTHING
            `;
            
            await dbClient.query(query, [vaga.titulo, vaga.empresa, vaga.link]);
        }

        console.log("💾 Todos os dados foram salvos com sucesso!");

    
        await browser.close();
        await dbClient.end();

    } catch (erro) {
        console.error("❌ Ocorreu um erro:", erro);
    }
}

iniciarCrawler();