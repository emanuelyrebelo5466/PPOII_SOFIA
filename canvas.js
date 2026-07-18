const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const video = document.getElementById("video");
const videoInput = document.getElementById("videoInput");
const RAIO_PONTO = 8;
const MAX_LINHAS = 4;


// linhas

let linhas = [

    {
        id:1,

        x1:150,
        y1:180,

        x2:950,
        y2:180,

        esquerda:0,
        direita:0
    },

    {
        id:2,

        x1:150,
        y1:360,

        x2:950,
        y2:360,

        esquerda:0,
        direita:0
    }

];

// Desenha uma reta

function desenharLinha(linha){

    ctx.beginPath();

    ctx.moveTo(
        linha.x1,
        linha.y1
    );

    ctx.lineTo(
        linha.x2,
        linha.y2
    );

    ctx.lineWidth = 4;

    ctx.strokeStyle = "#2563eb";

    ctx.stroke();

}

// Desenha os pontinhos

function desenharPonto(x,y){

    ctx.beginPath();

    ctx.arc(

        x,
        y,

        RAIO_PONTO,

        0,

        Math.PI*2

    );

    ctx.fillStyle="#2563eb";

    ctx.fill();

}

//Escreve nome da linhaa

function escreverNome(linha){

    ctx.fillStyle="#111";

    ctx.font="18px Arial";

    ctx.fillText(

        "Linha " + linha.id,

        linha.x1,

        linha.y1-15

    );

}

//videoInput.addEventListener("change", function(e){

   // const arquivo = e.target.files[0];

    //if(!arquivo) return;

   // const url = URL.createObjectURL(arquivo);

   // video.src = url;

   // video.load();

   // video.play();

//});

// Desenha...

function desenhar(){

    ctx.clearRect(

        0,
        0,

        canvas.width,

        canvas.height

    );

    // Fundo cinza enquanto não há vídeo

    ctx.fillStyle="#ddd";

    ctx.fillRect(

        0,
        0,

        canvas.width,

        canvas.height

    );

    // Caso exista vídeo

  // if(video.readyState >= 2){

    //ctx.drawImage(

      //  video,

       // 0,

      //  0,

      //  canvas.width,

       // canvas.height

   // );

//}

    // Desenha todas as retas

    linhas.forEach(function(linha){

        desenharLinha(linha);

        desenharPonto(

            linha.x1,

            linha.y1

        );

        desenharPonto(

            linha.x2,

            linha.y2

        );

        escreverNome(linha);

    });

    requestAnimationFrame(

        desenhar

    );

}

desenhar();

let pontoSelecionado = null;

canvas.addEventListener("mousedown", function(e){

    const rect = canvas.getBoundingClientRect();

    const mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
    const mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);

    linhas.forEach(function(linha){

        const d1 = Math.sqrt(
            (mouseX - linha.x1) ** 2 +
            (mouseY - linha.y1) ** 2
        );

        if(d1 <= RAIO_PONTO + 3){

            pontoSelecionado = {
                linha: linha,
                ponto: 1
            };

            return;
        }

        const d2 = Math.sqrt(
            (mouseX - linha.x2) ** 2 +
            (mouseY - linha.y2) ** 2
        );

        if(d2 <= RAIO_PONTO + 3){

            pontoSelecionado = {
                linha: linha,
                ponto: 2
            };

        }

    });

});

canvas.addEventListener("mousemove", function(e){

    if(!pontoSelecionado) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
    const mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);

    if(pontoSelecionado.ponto === 1){

        pontoSelecionado.linha.x1 = mouseX;
        pontoSelecionado.linha.y1 = mouseY;

    }else{

        pontoSelecionado.linha.x2 = mouseX;
        pontoSelecionado.linha.y2 = mouseY;

    }

});

canvas.addEventListener("mouseup", function(){

    pontoSelecionado = null;

});

canvas.addEventListener("mouseleave", function(){

    pontoSelecionado = null;

});

const btnAdicionar = document.getElementById("btnAdicionar");
const btnRemover = document.getElementById("btnRemover");
const btnSalvar = document.getElementById("btnSalvar");

btnAdicionar.addEventListener("click", function(){

    if(linhas.length >= MAX_LINHAS){

        alert("Você pode adicionar no máximo 4 linhas.");
        return;

    }

    const y = 180 + (linhas.length * 120);

    linhas.push({

        id: linhas.length + 1,

        x1:150,
        y1:y,

        x2:950,
        y2:y,

        esquerda:0,
        direita:0

    });

});

btnRemover.addEventListener("click", function(){

    if(linhas.length <= 2){

        alert("As duas primeiras linhas são obrigatórias.");
        return;

    }

    linhas.pop();

});

btnSalvar.addEventListener("click", function(){

    localStorage.setItem(
        "linhas",
        JSON.stringify(linhas)
    );

    alert("Configuração salva com sucesso!");

});