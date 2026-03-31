let produtos = [
    {nome:"Camiseta", preco:50},
    {nome:"Calça", preco:100}
];

let carrinho = [];

function render(){
    let html="";
    produtos.forEach((p,i)=>{
        html += `<p>${p.nome} - R$ ${p.preco} 
        <button onclick="add(${i})">Adicionar</button></p>`;
    });
    document.getElementById("produtos").innerHTML = html;
}

function add(i){
    carrinho.push(produtos[i]);
    atualizar();
}

function atualizar(){
    let html="";
    let total=0;

    carrinho.forEach(p=>{
        html += `<p>${p.nome} - R$ ${p.preco}</p>`;
        total += p.preco;
    });

    document.getElementById("carrinho").innerHTML = html;
    document.getElementById("total").innerText = total;
}

function finalizar(){
    fetch("http://localhost:3000/pagar", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(carrinho)
    })
    .then(res=>res.json())
    .then(data=>{
        window.location.href = data.link;
    });
}

render();