const { app } = require('@azure/functions');
const sql = require('mssql');

app.storageQueue('processarFila', {
    queueName: 'fila-totais',
    connection: 'AzureWebJobsStorage',
    handler: async (message, context) => {

        context.log('Mensagem recebida da fila:', JSON.stringify(message));

        try {
            // Azure Functions já decodifica a mensagem automaticamente
            const total = message.total;

            context.log(`Inserindo total no banco: ${total}`);

            const pool = await sql.connect(process.env.SqlConnectionString);
            await pool.request()
                .input('total', sql.NVarChar(20), total)
                .query('INSERT INTO RECIBO (TOTAL) VALUES (@total)');

            context.log('Total inserido com sucesso!');

        } catch (err) {
            context.log('Erro ao processar fila:', err.message);
            throw err;
        }
    }
});