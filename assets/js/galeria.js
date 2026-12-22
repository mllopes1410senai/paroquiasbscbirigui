var comunidades = [
    "comunidades01.JPG",
    "comunidades02.jpg",
    "comunidades03.jpg",
    "comunidades04.jpg",
    "comunidades05.JPG",
    "comunidades06.jpeg",
    "comunidades07.jpeg",
    "comunidades08.jpeg",
    "comunidades09.jpeg",
    "comunidades10.jpeg",
    "comunidades11.jpeg",
    "comunidades12.jpeg",
    "comunidades13.jpg",
    "comunidades14.jpg",
    "comunidades15.jpg",
    "comunidades16.jpg",
    "comunidades17.JPG",
    "comunidades18.JPG",
    "comunidades19.JPG",
    "comunidades20.JPG",
    "comunidades21.JPG",
    "comunidades22.JPG",
    "comunidades23.JPG",
    "comunidades24.JPG",
    "comunidades25.JPG",
    "comunidades26.JPG",
    "comunidades27.JPG",
    "comunidades28.JPG",
    "comunidades29.JPG",
    "comunidades30.JPG",
    "comunidades31.JPG",
    "comunidades32.JPG",
    "comunidades33.JPG",
    "comunidades34.jpeg",
    "comunidades35.JPG",
    "comunidades36.JPG",
    "comunidades37.JPG",
    "comunidades38.JPG",
    "comunidades39.JPG",
    "comunidades40.JPG",
    "comunidades41.JPG",
    "comunidades42.JPG",
    "comunidades43.JPG",
    "comunidades44.JPG",
    "comunidades45.JPG",
    "comunidades46.JPG",
    "comunidades47.JPG",
    "comunidades48.JPG",
    "comunidades49.JPG",
    "comunidades50.JPG",
    "comunidades51.JPG",
    "comunidades52.JPG",
    "comunidades53.JPG",
    "comunidades54.JPG",
    "comunidades55.JPG",
    "comunidades56.JPG",
    "comunidades57.JPG",
    "comunidades58.JPG",
    "comunidades59.JPG",
    "comunidades60.JPG"
]


var matriz = [
    "matriz01.jpg",
    "matriz02.jpg",
    "matriz03.jpg",
    "matriz04.jpg",
    "matriz05.jpg",
    "matriz06.jpg",
    "matriz07.jpg",
    "matriz08.jpg",
    "matriz09.jpg",
    "matriz10.jpg",
    "matriz11.jpg",
    "matriz12.jpg",
    "matriz13.jpg",
    "matriz14.jpg",
    "matriz15.jpg",
    "matriz16.jpg",
    "matriz17.jpg",
    "matriz18.jpg",
    "matriz19.jpg",
    "matriz20.jpg",
    "matriz21.jpg",
    "matriz22.jpg",
    "matriz23.jpg",
    "matriz24.jpg",
    "matriz25.JPG",
    "matriz26.JPG",
    "matriz27.JPG",
    "matriz28.JPG",
    "matriz29.JPG",
    "matriz30.JPG",
    "matriz31.JPG",
    "matriz32.JPG",
    "matriz33.JPG",
    "matriz34.JPG",
    "matriz35.JPG",
    "matriz36.JPG",
    "matriz37.JPG",
    "matriz38.JPG",
    "matriz39.JPG",
    "matriz40.JPG",
    "matriz41.JPG",
    "matriz42.JPG",
    "matriz43.JPG",
    "matriz44.JPG",
    "matriz45.JPG",
    "matriz46.JPG",
    "matriz47.JPG",
    "matriz48.JPG",
    "matriz49.JPG",
    "matriz50.JPG",
    "matriz51.JPG",
    "matriz52.jpg",
    "matriz53.jpg",
    "matriz54.jpg"
]


var sacramentos = [
    "sacramentos.jpeg",
    "sacramentos01.jpeg",
    "sacramentos03.jpg",
    "sacramentos04.jpg",
    "sacramentos05.jpg",
    "sacramentos06.jpg",
    "sacramentos07.jpg",
    "sacramentos08.jpg",
    "sacramentos09.jpg",
    "sacramentos10.jpg",
    "sacramentos11.jpg",
    "sacramentos12.jpg",
    "sacramentos13.jpg",
    "sacramentos14.jpg",
    "sacramentos15.jpg",
    "sacramentos16.jpg",
    "sacramentos17.jpg",
    "sacramentos18.jpg",
    "sacramentos19.jpg"
]


var solenidades = [
    "solenidades.jpg",
    "solenidades01.jpg",
    "solenidades02.jpg",
    "solenidades03.jpg",
    "solenidades04.jpg",
    "solenidades05.jpg",
    "solenidades07.jpg",
    "solenidades08.jpg",
    "solenidades09.jpg",
    "solenidades10.jpg",
    "solenidades11.jpg",
<<<<<<< HEAD
    "solenidades12.jpg",
    "solenidades13.jpg",
    "solenidades14.jpg",
    "solenidades15.jpg",
    "solenidades16.jpg",
    "solenidades17.jpg",
    "solenidades18.jpg",
    "solenidades19.jpg",
    "solenidades20.jpg",
    "solenidades21.jpg",
    "solenidades22.jpg",
    "solenidades23.jpg"
=======
    "solenidades12.JPG",
    "solenidades13.JPG",
    "solenidades14.JPG",
    "solenidades15.JPG",
    "solenidades16.JPG",
    "solenidades17.JPG",
    "solenidades18.JPG",
    "solenidades19.JPG",
    "solenidades20.JPG",
    "solenidades21.jpg"
>>>>>>> e9e5de949426114e8cf2d7ebc42495952ffa645a
]


function criarGaleria(lista, nome){

    lista = lista.slice().reverse()

    var galeria = document.querySelector("#" + nome)

    var contador = 0


    for(var i = 0; i < lista.length; i += 4){

        var grupo = document.createElement("div")


        if(contador > 0){
            grupo.className = "fotos-escondidas"
        }


        for(var j = i; j < i + 4 && j < lista.length; j++){

            var imagem = document.createElement("img")

            imagem.src = "assets/img/" + lista[j]

            imagem.alt = "Imagem da galeria"


            imagem.onclick = function(){

                var nomeImagem = this.src.substring(this.src.lastIndexOf("/") + 1)

                var indice = lista.indexOf(nomeImagem)

                abrirImagem(lista, indice)

            }


            grupo.appendChild(imagem)

        }


        galeria.appendChild(grupo)

        contador++

    }

}


function mostrarFotos(nome, botao){

    var galeria = document.querySelector("#" + nome)

    var fotos = galeria.querySelectorAll(".fotos-escondidas")


    if(botao.innerHTML == "VER TUDO"){

        for(var i = 0; i < fotos.length; i++){

            fotos[i].style.display = "flex"

        }

        botao.innerHTML = "RECOLHER"

    }
    else{

        for(var i = 0; i < fotos.length; i++){

            fotos[i].style.display = "none"

        }

        botao.innerHTML = "VER TUDO"

    }

}


function abrirImagem(lista, indice){

    var fundo = document.createElement("div")

    fundo.className = "imagem-aberta"


    var imagemGrande = document.createElement("img")

    imagemGrande.src = "assets/img/" + lista[indice]

    imagemGrande.alt = "Imagem da galeria"


    var botaoEsquerda = document.createElement("button")

    botaoEsquerda.className = "botao-imagem botao-esquerda"

    botaoEsquerda.innerHTML = "‹"


    var botaoDireita = document.createElement("button")

    botaoDireita.className = "botao-imagem botao-direita"

    botaoDireita.innerHTML = "›"


    var fechar = document.createElement("button")

    fechar.className = "fechar-imagem"

    fechar.innerHTML = "X"


    botaoEsquerda.onclick = function(event){

        event.stopPropagation()

        if(indice == 0){

            indice = lista.length - 1

        }
        else{

            indice--

        }

        imagemGrande.src = "assets/img/" + lista[indice]

    }


    botaoDireita.onclick = function(event){

        event.stopPropagation()

        if(indice == lista.length - 1){

            indice = 0

        }
        else{

            indice++

        }

        imagemGrande.src = "assets/img/" + lista[indice]

    }


    fechar.onclick = function(event){

        event.stopPropagation()

        fundo.remove()

    }


    fundo.onclick = function(){

        fundo.remove()

    }


    fundo.appendChild(imagemGrande)

    fundo.appendChild(botaoEsquerda)

    fundo.appendChild(botaoDireita)

    fundo.appendChild(fechar)

    document.body.appendChild(fundo)

}


criarGaleria(comunidades, "comunidades")

criarGaleria(matriz, "matriz")

criarGaleria(sacramentos, "sacramentos")

criarGaleria(solenidades, "solenidades")
