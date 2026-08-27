const botaAbrir = document.getElementById("btnAbrirModal");
const modalContainer = document.getElementById("modalContainer");

botaoAbrir.addEventListener("click"; function(){
    modalContainer.innerHTML = `
            <div class="modal-fundo">
                <div class="modal-caixa">
                    <h2>aviso!</h2>
                    <p> este modal inteiro foi criado pelo javaScript.</p>
                    <button id="btnFechaModal">Fecha</button>
                </div>
            </div>`;

            const botaofechar = document.getElementById("btnFechaModal");
            botaofechar.addEventListener("clik",function(){   
                modalContainer.innerHTML = "";
            });
})

