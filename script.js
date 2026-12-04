
function calcularIMC() {

    let peso = Number(document.getElementById("pesoIMC").value);
    let altura = Number(document.getElementById("alturaIMC").value);

    if (peso <= 0 || altura <= 0) {
        alert("Informe um peso e uma altura válidos!");
        return;
    }

    let imc = peso / (altura * altura);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } 
    else if (imc < 25) {
        classificacao = "Peso normal";
    } 
    else if (imc < 30) {
        classificacao = "Sobrepeso";
    } 
    else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } 
    else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } 
    else {
        classificacao = "Obesidade grau III";
    }

    document.getElementById("resultadoIMC").innerHTML =
        "Seu IMC: " + imc.toFixed(2) +
        "<br>Classificação: " + classificacao;
}


function calcularTMB() {

    let peso = Number(document.getElementById("pesoTMB").value);
    let altura = Number(document.getElementById("alturaTMB").value);
    let idade = Number(document.getElementById("idadeTMB").value);
    let sexo = document.getElementById("sexoTMB").value;

    if (peso <= 0 || altura <= 0 || idade <= 0 || sexo === "") {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let tmb;

    if (sexo === "masculino") {
        tmb = (10 * peso) + (6.25 * altura) - (5 * idade) + 5;
    } 
    else {
        tmb = (10 * peso) + (6.25 * altura) - (5 * idade) - 161;
    }

    document.getElementById("resultadoTMB").innerHTML =
        "Sua taxa metabólica basal é de aproximadamente " +
        tmb.toFixed(0) + " kcal por dia.";
}


function calcularINSS(salario) {

    let desconto = 0;

    if (salario > 4354.27) {
        desconto += (salario - 4354.27) * 0.14;
        salario = 4354.27;
    }

    if (salario > 2902.84) {
        desconto += (salario - 2902.84) * 0.12;
        salario = 2902.84;
    }

    if (salario > 1621) {
        desconto += (salario - 1621) * 0.09;
        salario = 1621;
    }

    desconto += salario * 0.075;

    return desconto;
}


function calcularIRRF(base, salario) {

    let imposto = 0;

    if (base <= 2428.80) {
        imposto = 0;
    }
    else if (base <= 2826.65) {
        imposto = (base * 0.075) - 182.16;
    }
    else if (base <= 3751.05) {
        imposto = (base * 0.15) - 394.16;
    }
    else if (base <= 4664.68) {
        imposto = (base * 0.225) - 675.49;
    }
    else {
        imposto = (base * 0.275) - 908.73;
    }

    let reducao = 0;

    if (salario <= 5000) {
        reducao = 312.89;
    }
    else if (salario <= 7350) {
        reducao = 978.62 - (0.133145 * salario);
    }

    imposto = Math.max(0, imposto - reducao);

    return Math.max(0, imposto);
}


function calcularSalario() {

    let salario = Number(document.getElementById("salarioBruto").value);
    let outros = Number(document.getElementById("outrosDescontos").value);

    if (salario <= 0 || outros < 0) {
        alert("Informe valores válidos!");
        return;
    }

    let baseINSS = Math.min(salario, 8475.55);
    let inss = calcularINSS(baseINSS);

    let deducaoSimplificada = Math.min(salario, 607.20);
    let deducao = Math.max(inss, deducaoSimplificada);

    let baseIRRF = Math.max(0, salario - deducao);

    let irrf = calcularIRRF(baseIRRF, salario);

    let salarioLiquido = salario - inss - irrf - outros;

    document.getElementById("resultadoSalario").innerHTML =
        "Salário bruto: R$ " + salario.toFixed(2) +
        "<br>INSS: R$ " + inss.toFixed(2) +
        "<br>IRRF: R$ " + irrf.toFixed(2) +
        "<br>Outros descontos: R$ " + outros.toFixed(2) +
        "<br><br>Salário líquido: R$ " + salarioLiquido.toFixed(2);
}


document.getElementById("btnIMC").addEventListener("click", calcularIMC);

document.getElementById("btnTMB").addEventListener("click", calcularTMB);

document.getElementById("btnSalario").addEventListener("click", calcularSalario);
