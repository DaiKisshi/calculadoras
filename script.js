function mostrarCalc(num) {
    // Oculta ambas calculadoras
    document.getElementById("calc1").style.display = "none";
    document.getElementById("calc2").style.display = "none";

    // Muestra la calculadora seleccionada
    document.getElementById("calc" + num).style.display = "block";
}

function formatNumber(input) {
    let value = input.value.replace(/\D/g, '');
    input.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Calculadora general: 1 = transferencia, 2 = monto neto
function calcular(num) {
    if (num === 1) {
        // Transferencia
        let saldo = parseFloat(document.getElementById("saldo1").value.replace(/\./g, ''));
        let limite = parseFloat(document.getElementById("limite1").value.replace(/\./g, ''));
        let impuesto = parseFloat(document.getElementById("impuesto1").value) / 100;

        if(isNaN(saldo) || isNaN(limite) || isNaN(impuesto)) {
            document.getElementById("resultado1").innerText = "Por favor, ingresa todos los valores.";
            return;
        }

        let monto = (limite - saldo) / (1 - impuesto);
        monto = Math.ceil(monto);
        let montoFormateado = monto.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

        document.getElementById("resultado1").innerText = 
            `Debes transferir: ${montoFormateado}`;

    } else if (num === 2) {
        // Monto neto
        let venta = parseFloat(document.getElementById("venta2").value.replace(/\./g, ''));
        let impuesto = parseFloat(document.getElementById("impuesto2").value) / 100;

        if(isNaN(venta) || isNaN(impuesto)) {
            document.getElementById("resultado2").innerText = "Por favor, ingresa todos los valores.";
            return;
        }

        let neto = venta * (1 - impuesto);
        neto = Math.floor(neto);
        let netoFormateado = neto.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

        document.getElementById("resultado2").innerText =
            `Recibirás: ${netoFormateado}`;
    }
}
