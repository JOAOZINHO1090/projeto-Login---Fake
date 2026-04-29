function entrar () {
    let usuario = document.getElementById("usuario").value;

    let senha = document.getElementById("senha").value;
    //bom peguei os ID dos dois inputs que criei no HTML, e usei o codigo .value;, para extrair o valor do que o usuario digitar no imput

    if(usuario === "admin" && senha === "1234"){
        document.getElementById("mensagem").innerText = "Login realizado com sucesso!";
    ////bom criei duas condições if e else, no if eu defini o nome do usuario e senha  com === que compara valor e tipo, se o usuario digitar o nome e a senha correto, mostra login realizado com sucesso
    } 
    
    else {
        document.getElementById("mensagem").innerText = "Usuario ou senha invalidos";
        //agora o else, e se o usuario digitar errado, vai aparecer  usuario ou senha invalidos
        //if e else são duas condições
        //&& significa "E" ou seja usuario ADMIN E SENHA 1234
    }
}
