// seleção de elementos (capturando elementos do HTML para o JS)
const sessaoLogin = document.querySelector("#sessao-login"); //seção de login inteira
const painelControle = document.querySelector("#painel-controle"); //dashboard
const formulario = document.querySelector("#formulario-login");//form de login
const imagemProduto = document.querySelector("#foto-produto");//a tag<img> do produto
const campoStatus = document.querySelector("#status-sistema");//div para mensagens de feedback

//banco de dados Local (simulado imagens para o slideshow)
const listaImagens = [
    "https://picsum.photos/id/1/500/350", //imagem 0
    "https://picsum.photos/id/2/500/350", //imagem 1
    "https://picsum.photos/id/3/500/350", //imagem 2
];

let ponteiroImagem = 0; //variável que controla qual imagem está ativa no momento
//validação de formulario e login
//adicionamos um escutador de 'submit' no formulário
formulario.addEventListener("submit", function(evento){
    evento.preventDefault();//impede que a pagina recarregue ao clicar no botao
})
