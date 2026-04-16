const { app } = require('@azure/functions');
const multipart = require('parse-multipart-data');
const axios = require('axios');
const { QueueServiceClient } = require('@azure/storage-queue');

app.http('analisarUpload', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request, context) => {

        function sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        try {
            const CHAVE_API_KEY = process.env.DOC_INTELLIGENCE_KEY;
            const endpoint = "https://brazilsouth.api.cognitive.microsoft.com/";

            // Pega body como buffer
            const bodyBuffer = Buffer.from(await request.arrayBuffer());

            // Extrai boundary do multipart
            const contentType = request.headers.get('content-type');
            const boundary = contentType.split('boundary=')[1];

            // Parse multipart
            const parts = multipart.parse(bodyBuffer, boundary);

            if (!parts.length) {
                return {
                    status: 400,
                    jsonBody: { erro: "Nenhum arquivo enviado." }
                };
            }

            const arquivo = parts[0];

            // Envia para o Document Intelligence
            context.log('Enviando para processamento');
            const response = await axios.post(
                `${endpoint}documentintelligence/documentModels/prebuilt-receipt:analyze?api-version=2024-11-30`,
                arquivo.data,
                {
                    headers: {
                        'Ocp-Apim-Subscription-Key': CHAVE_API_KEY,
                        'Content-Type': 'application/octet-stream'
                    }
                }
            );

            context.log(`Imagem em processamento: ${response.headers['operation-location']}`);

            // Aguarda o resultado
            let analise = await axios.get(
                response.headers['operation-location'],
                { headers: { 'Ocp-Apim-Subscription-Key': CHAVE_API_KEY } }
            );

            while (analise.data.status === 'running') {
                await sleep(5000);
                analise = await axios.get(
                    response.headers['operation-location'],
                    { headers: { 'Ocp-Apim-Subscription-Key': CHAVE_API_KEY } }
                );
                context.log(analise.data.status);
            }

            // Extrai o Total
            const total = analise.data.analyzeResult.documents[0].fields.Total?.content;
            context.log(`Total extraído: ${total}`);

            // Envia o total para a fila
            const storageConnStr = process.env.AzureWebJobsStorage;
            const queueServiceClient = QueueServiceClient.fromConnectionString(storageConnStr);
            const queueClient = queueServiceClient.getQueueClient('fila-totais');
            const mensagem = Buffer.from(JSON.stringify({ total })).toString('base64');
            await queueClient.sendMessage(mensagem);
            context.log('Total enviado para a fila');

            return {
                status: 200,
                jsonBody: {
                    resultado: analise.data.analyzeResult.documents[0].fields
                }
            };

        } catch (err) {
            return {
                status: 500,
                jsonBody: { erro: err.message }
            };
        }
    }
});