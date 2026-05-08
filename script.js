document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const copyBtn = document.getElementById('copyBtn');
    const videoTitle = document.getElementById('videoTitle');
    const loading = document.getElementById('loading');
    const resultContainer = document.getElementById('resultContainer');
    const output = document.getElementById('output');

    generateBtn.addEventListener('click', async () => {
        const title = videoTitle.value.trim();

        if (!title) {
            alert('Por favor, digite um título.');
            return;
        }

        // UI State
        loading.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        generateBtn.disabled = true;

        try {
            const response = await fetch('http://127.0.0.1:3000/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title })
            });

            const data = await response.json();

            if (data.error) {
                alert(data.error);
            } else {
                output.textContent = data.result;
                resultContainer.classList.remove('hidden');
            }
        } catch (error) {
            alert('Erro ao conectar com o servidor. Certifique-se que o backend está rodando.');
        } finally {
            loading.classList.add('hidden');
            generateBtn.disabled = false;
        }
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(output.textContent);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copiado!';
        setTimeout(() => copyBtn.textContent = originalText, 2000);
    });
});