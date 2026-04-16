# AV-02 - Azure Functions

Projeto de Azure Functions para análise de recibos com Document Intelligence.

## Funções

### POST /api/analisarupload
Recebe uma imagem de recibo, analisa com o Azure Document Intelligence, extrai o total e envia para uma fila.

### GET /api/listartotais
Lista todos os totais de recibos armazenados no banco de dados.

## Tecnologias
- Azure Functions (Node.js)
- Azure Document Intelligence
- Azure Storage Queue
- Azure SQL Database

## Links
- **Analisar recibo:** https://app-functions-20260415225142.azurewebsites.net/api/analisarupload
- **Listar totais:** https://app-functions-20260415225142.azurewebsites.net/api/listartotais
