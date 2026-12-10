let numeri: number[] = [];
let risultato: HTMLElement | null = document.getElementById("risultato");
let messaggio: HTMLElement | null = document.getElementById("messaggio");

function carica(): void {
    if (risultato == null || messaggio == null) {
        alert("Errore, elemento HTML non trovato");
        return;
    }

    numeri = [];
    for (let i: number = 0; i < 100; i++) {
        numeri[i] = Math.floor(Math.random() * 100) + 1;
    }

    risultato.innerHTML = "";

    for (let i: number = 0; i < numeri.length; i++) {
        risultato.innerHTML += numeri[i] + " - ";
    }
}

function consecutivi(): void {
    if (risultato == null || messaggio == null) {
        alert("Errore, elemento HTML non trovato");
        return;
    }
    if (numeri.length != 100) {
        messaggio.innerHTML = "Errore, caricare prima il vettore";
        return;
    }

    messaggio.innerHTML = "";
    risultato.innerHTML = "";

    let contatore: number = 0;
    for (let i: number = 0; i < numeri.length - 1; i++) {
        if (numeri[i] == numeri[i + 1]) {
            contatore++;
            risultato.innerHTML += "Numero uguale consecutivo: " + numeri[i] + "<br>";
        }
    }
    risultato.innerHTML += "<br>Totale coppie uguali consecutive: " + contatore;
}

function incrementa(): void {
    if (risultato == null || messaggio == null) {
        alert("Errore, elemento HTML non trovato");
        return;
    }
    if (numeri.length != 100) {
        messaggio.innerHTML = "Errore, caricare prima il vettore";
        return;
    }

    messaggio.innerHTML = "";

    for (let i: number = 0; i < numeri.length; i++) {
        if (i % 2 == 0) {
            numeri[i] = numeri[i] * 1.10;
        }
    }

    risultato.innerHTML = "Vettore aggiornato:<br><br>";

    for (let i: number = 0; i < numeri.length; i++) {
        risultato.innerHTML += numeri[i].toFixed(2) + " - ";
    }
}
