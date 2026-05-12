# AV-02 — Azure Functions: Análise de Recibos

Projeto serverless com Azure Functions (Node.js) para análise automática de recibos utilizando Azure Document Intelligence. Extrai o valor total do recibo, envia para uma fila e armazena no banco de dados em nuvem.

---

## 🏗️ Arquitetura

```
Imagem do recibo
      ↓
POST /api/analisarupload
      ↓
Azure Document Intelligence (extração com IA)
      ↓
Azure Storage Queue → Azure SQL Database

GET /api/listartotais → Lista todos os totais armazenados
```

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| Azure Functions (Node.js) | Serverless compute |
| Azure Document Intelligence | Extração de dados de documentos com IA |
| Azure Storage Queue | Fila de mensagens assíncrona |
| Azure SQL Database | Banco de dados relacional em nuvem |

---

## 🚀 Endpoints em produção

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/analisarupload` | Recebe imagem de recibo e analisa com IA |
| GET | `/api/listartotais` | Lista todos os totais armazenados |

🔗 **Base URL:** `https://app-functions-20260415225142.azurewebsites.net`

---

## ⚙️ Como rodar localmente

**Pré-requisitos:**
- Node.js 18+
- Azure Functions Core Tools
- Conta Azure com os serviços configurados

**Passos:**

```bash
git clone https://github.com/andrezzahfreire/av-02-azure-functions.git
cd av-02-azure-functions
npm install
func start
```

---

## 🔑 Variáveis de ambiente

Crie um arquivo `local.settings.json` com as seguintes chaves:

```json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "...",
    "DOCUMENT_INTELLIGENCE_ENDPOINT": "...",
    "DOCUMENT_INTELLIGENCE_KEY": "...",
    "STORAGE_CONNECTION_STRING": "...",
    "SQL_CONNECTION_STRING": "..."
  }
}
```

> ⚠️ **Nunca versione o `local.settings.json` com credenciais reais.** Ele já está no `.gitignore`.

---

## 📄 Licença

MIT License — veja [LICENSE](./LICENSE)
