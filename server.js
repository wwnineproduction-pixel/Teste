import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { OpenAI } from 'openai';

const app = express();
app.use(cors());
app.use(express.json());

// Configuração da OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/generate', async (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: 'O título é obrigatório.' });
    }

    try {
        const prompt = `
        Crie um roteiro de vídeo profissional para o título: "${title}"
        
        Siga rigorosamente esta estrutura:
        🎬 ROTEIRO:
        Hook: (Gancho inicial de 3 segundos para prender a atenção)
        Parte 1: (Introdução do conceito)
        Parte 2: (Desenvolvimento principal)
        Parte 3: (Conclusão e Call to Action)

        🎥 CENAS + BUSCAS:
        Cena 1: (Descrição da cena)
        Busca: (Termo de busca para banco de imagens/vídeos em inglês)
        Cena 2: (Descrição da cena)
        Busca: (Termo de busca para banco de imagens/vídeos em inglês)
        Cena 3: (Descrição da cena)
        Busca: (Termo de busca para banco de imagens/vídeos em inglês)

        🎯 ESTRATÉGIA:
        - retenção: (Técnica usada para manter o público assistindo)
        - cortes: (Sugestão de ritmo de edição)
        - emoção: (Sentimento que o vídeo deve passar)
        `;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "Você é um roteirista de vídeos virais especialista em retenção e YouTube SEO." },
                { role: "user", content: prompt }
            ],
            temperature: 0.7,
        });

        const result = response.choices[0].message.content;
        res.json({ result });

    } catch (error) {
        console.error('Erro na API da OpenAI:', error);
        res.status(500).json({ error: 'Falha ao gerar roteiro. Verifique sua API Key e saldo.' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:3000`);
});