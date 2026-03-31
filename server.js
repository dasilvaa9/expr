const express = require("express");
const cors = require("cors");
const mercadopago = require("mercadopago");

const app = express();
app.use(cors());
app.use(express.json());

mercadopago.configure({
    access_token: "SEU_ACCESS_TOKEN_AQUI"
});

app.post("/pagar", async (req, res) => {
    const itens = req.body;

    let preference = {
        items: itens.map(p => ({
            title: p.nome,
            unit_price: p.preco,
            quantity: 1
        }))
    };

    try {
        const resposta = await mercadopago.preferences.create(preference);
        res.json({ link: resposta.body.init_point });
    } catch (erro) {
        res.status(500).send("Erro no pagamento");
    }
});

app.listen(3000, () => console.log("Rodando..."));