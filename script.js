
// FORMULÁRIO DE ENCOMENDAS

const formulario = document.getElementById("encomenda-form");


// NÚMERO QUE RECEBERÁ OS PEDIDOS
// Aqui mantive o número que você já utilizava nos links.

const numeroAdministrador = "5541992339207";


// QUANDO O ALUNO ENVIAR O FORMULÁRIO

formulario.addEventListener("submit", function(event) {

    event.preventDefault();


    // PEGAR OS DADOS

    const whatsapp = document.getElementById("whatsapp").value.trim();

    const turmaNome = document.getElementById("turma-nome").value.trim();

    const salgado = document.getElementById("salgado").value;

    const quantidade = document.getElementById("quantidade").value;


    // VERIFICAR OS CAMPOS

    if (!whatsapp || !turmaNome || !salgado || !quantidade) {

        alert("Preencha todos os campos!");

        return;

    }


    if (Number(quantidade) < 1) {

        alert("Informe uma quantidade válida!");

        return;

    }


    // DEFINIR O PREÇO

    let preco = 0;

    if (salgado === "Dogão") {
        preco = 7.50;
    }

    if (salgado === "Coxinha") {
        preco = 5.00;
    }


    const total = preco * Number(quantidade);

    const totalFormatado = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });


    // MONTAR A MENSAGEM

    const mensagem = `
NOVA ENCOMENDA - 3º ADM

WhatsApp: ${whatsapp}

Turma e nome: ${turmaNome}

Salgado: ${salgado}

Quantidade: ${quantidade}

Valor total: ${totalFormatado}

Pedido realizado pelo Portal 3º ADM.
    `;


    // CRIAR O LINK

    const link = `https://wa.me/${numeroAdministrador}?text=${encodeURIComponent(mensagem)}`;


    // ABRIR O WHATSAPP

    window.open(link, "_blank");

});
