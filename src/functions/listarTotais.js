const { app } = require('@azure/functions');
const sql = require('mssql');

app.http('listarTotais', {
    methods: ['GET'],
    authLevel: 'anonymous',
    handler: async (request, context) => {

        try {
            const pool = await sql.connect(process.env.SqlConnectionString);
            const resultado = await pool.request()
                .query('SELECT * FROM RECIBO');

            return {
                status: 200,
                jsonBody: {
                    totais: resultado.recordset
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