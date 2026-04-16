const axios = require('axios');
const FormData = require('form-data');

async function enviarImagem() {
    const URL = "https://app-functions-20260415225142.azurewebsites.net/api/analisarupload";

    // Baixa a imagem direto do GitHub
    const imagemUrl = "https://raw.githubusercontent.com/Azure-Samples/document-intelligence-code-samples/main/Data/receipt/contoso-receipt.png";
    const imagemResponse = await axios.get(imagemUrl, { responseType: 'arraybuffer' });

    const form = new FormData();
    form.append('file', Buffer.from(imagemResponse.data), {
        filename: 'contoso-receipt.png',
        contentType: 'image/png'
    });

    const response = await axios.post(URL, form, { headers: form.getHeaders() });
    return response.data;
}

enviarImagem()
    .then(res => console.log(JSON.stringify(res, null, 2)))
    .catch(console.error);