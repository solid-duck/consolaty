console.log("Inizia la battaglia!");

let vitaBoss = 250;
let turno = 1;

while (vitaBoss > 0) {

    prompt("Premi INVIO per attaccare");

    console.clear();
    console.log("⚔️ TURNO " + turno);

    let totaleTurno = 0;
    let dadi = [];

    for (let i = 0; i < 3; i++) {

        let dado = Math.floor(Math.random() * 20) + 1;
        dadi.push(dado);

        if (dado <= 10) {
            // niente danno
        } else if (dado <= 18) {
            totaleTurno += dado;
        } else {
            totaleTurno += dado * 3;
        }
    }

    console.log("Hai tirato: [" + dadi.join(", ") + "] → Attacco totale: " + totaleTurno);

    vitaBoss -= totaleTurno;

    if (vitaBoss < 0) vitaBoss = 0;

    console.log("Vita boss: " + vitaBoss);

    turno++;
}

console.log("💀 Il boss è caduto...");
console.log("🏆 Hai sconfitto il boss!");