//Utilitários -------------------------------------------------------------------------------------------------
const pegarElemento = (id) => document.getElementById(id);
const alterarTextoPermanencia = (tempo) => document.getElementById("tempo").textContent = `Seu tempo de permanência é de ${tempo} minutos`;
const pegarValor = (id) => parseFloat(document.getElementById(id).value);

const reset = () =>{
    pegarElemento("valor").selectedIndex = 0;
    pegarElemento("cedula").selectedIndex = 0;
};

class Cedula{
    deposito(){
        const cedulaAPagar = pegarValor("cedula");
        const valorAPagar = pegarValor("valor");
        if (cedulaAPagar < valorAPagar){
            pegarElemento("mensagem").textContent = "Erro. Seus fundos são insuficientes.";
            reset();
            return;
        }
        const troco = cedulaAPagar - valorAPagar;
        document.getElementById("troco").textContent = `Pegue o seu troco no valor de R$ ${((troco).toFixed(2)).replace(".", ",")}`;

    }
};

//Calcular tempo de permanencia conforme o valor selecionado ---------------------------------------------------------------
class Parkimetro{
    permanencia(){
        const valorParkimetro = pegarValor("valor");
        if (valorParkimetro === 1){
            alterarTextoPermanencia(30);
        } else if (valorParkimetro === 1.75){
            alterarTextoPermanencia(60);
        } else if (valorParkimetro === 3){
            alterarTextoPermanencia(120);
        }
    }
};


//Função------------------------------------------------------------------------------------------------------------
const parkimetro = new Parkimetro();
const pagamento = new Cedula();

function acionarCodigo(){
    testeValorParkimetro = parseFloat(document.getElementById("valor").value);
    if (testeValorParkimetro === 0){
        alert("Selecione uma opção");
        reset();
        return;
    }
    testeValorCedula = parseFloat(document.getElementById("cedula").value);
    if (testeValorCedula === 0){
        alert("Selecione uma opção");
        reset();
        return;
    }
    
    pagamento.deposito();
    parkimetro.permanencia();
    reset();
    
    
};
