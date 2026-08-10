function mostrarMensagem(atividade){

    let texto = document.getElementById("mensagem");

    texto.innerHTML =
    "⭐ Os escoteiros participam de " + atividade +
    " para desenvolver habilidades, amizade e espírito de equipe!";

}


// Efeito de saudação ao abrir o site

window.onload = function(){

    console.log("Bem-vindo ao site de Escotismo!");

};
