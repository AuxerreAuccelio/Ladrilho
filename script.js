// const url = `https://picsum.photos/v2/list`; //url retirada do site
// const body = document.querySelector('body');
// const main = document.querySelector('main');

// async function getDados(url){
//     const dados = await ((await fetch(url)).json()); // aguarda o fetch buscar os dados da url e 
//                                                     // após isso precisa ser transformado em json, então aguarda novamente
//     filtrar_dados(dados);
//     // console.table(dados);
// }

// getDados(url); //inicia a função com url como parâmetro

// function filtrar_dados(dados){
//     const url_img = dados.forEach( (elemento) => {
//         // console.log(elemento.url);
//         inserir_img(elemento.download_url);
//     } );
// }

// function estilizar_mural (){
//     body.className = "flex items-center justify-center";
//     main.classList.add("columns-3", "gap-5", "mt-25", "ml-5", "mr-5", "mb-5");
// }

// estilizar_mural();


// function inserir_img(url){
//     // criar o elemento img para de forma dinâmica lá no html possa ser feita a alocação das imagens necessárias
//     let img = document.createElement('img');
//     img.src = url;

//     main.appendChild(img);
// }






function modo_escuro(){
        const nav = document.querySelector('nav');
        const lua = document.querySelector('img');
        nav.className = "bg-green-800 w-vh h-50 flex items-center justify-center";
        lua.className = "w-vh h-50 flex justify-end";
}

modo_escuro();