console.log("Questa è la storia di un gruppo di 3 scemi, fessi e babbioni, che la Domenica al posto di arrostire con la fornacella, se ne vanno per boschi a uccidere i demoni... \n Durante il loro urbex domenicale, PER PURO CASO, si imbattono nell' Overlord Oscuro Supremo +4 60fps 120hz Prime Premium Edizione Platino Shiny, che si stava facendo beatamente i ca**i suoi. \n Ovvimante la prima cosa che fanno tutti quanti è venire alle mani, pero in modo garbato: A TURNI!");

let game = {
    players: [
        { name: 'Guerriero Manesco', dmg: [200], wpn: ['Miracle Blade serie 3', 60] },
        { name: 'Bardo Neomelodico', dmg: [220], wpn: ['Disco di Maria Nazionale', 40] },
        { name: 'Mago del Trading', dmg: [150], wpn: ['Corso di Trading con profitti certi', 31] },
    ],
    boss: [{
        name: 'Overlord Oscuro Supremo +4 60fps 120hz Prime Premium Edizione Platino Shiny',
        hp: [9999]}
    ]},

    //turni:
    setTurns: function(turni) {
        for (let i = 0; i < turni; i++) {
            console.log(`\n-- Turno ${i + 1} ---`);

            // Ogni giocatore colpisce:
            this.players.forEach((player) => {
                let danno = Math.floor(Math.random() * player.dmg[0]) + 1; // +1 per evitare danno 0
                console.log(`${player.name} infligge ${danno} danni`);
                this.boss.hp[0] -= danno;
            });

            console.log(`HP BOSS: ${this.boss.hp[0]}`);

            //se il boss è morto
            if (this.boss.hp[0] <= 0) {
                console.log("\n🎉 L'Overlord Oscuro Supremo +4 60fps 120hz Prime Premium Edizione Platino Shiny è STATO SCONFITTO!");
                return; // Esce dalla funzione immediatamente
            } else {
                console.log("L'Overlord Oscuro Supremo è ANCORA VIVO, IMPEGNATI AL POSTO DI CAZZEGGIARE!!!");
            }
        }

        // Se il boss è ancora vivo:
        if (this.boss.hp[0] > 0) {
            console.log("\n😔 Troppi turni, ma il boss è ancora in piedi... avventura fallita.");
        }
    },

    // Metodo per stampare lo stato del boss:
    getStatus: function() {
        return `HP attuali del boss: ${this.boss.hp[0]}`;
    }
};

// Avvia il gioco per un massimo di 100 turni (o finché il boss non muore)
console.log('Ecco gli "EROI" di questa storia strana: ');
console.log(game.players);
console.log('E questo è il povero Cristo ceh gli è capitato a tiro:');
console.log(game.boss);



game.setTurns(100);
console.log(game.getStatus());