// Prisma - Gestionale Ristorazione
// Demo con dati fittizi completamente funzionante

// Initialize modals
const modalPrenotazione = new Modal('modal-nuova-prenotazione');
const modalPiatto = new Modal('modal-nuovo-piatto');
const modalOrdine = new Modal('modal-nuovo-ordine');
const modalMenuUtente = new Modal('modal-menu-utente');
const modalPrenotazioneUtente = new Modal('modal-prenotazione-utente');
const modalFidelityUtente = new Modal('modal-fidelity-utente');
const modalDettaglioPiatto = new Modal('modal-dettaglio-piatto');
const modalAllergene = new Modal('modal-allergene');
const modalAvviso = new Modal('modal-avviso');
const modalDettaglioOrdine = new Modal('modal-dettaglio-ordine');
const modalDettaglioCliente = new Modal('modal-dettaglio-cliente');
const modalRiscattaPremio = new Modal('modal-riscatta-premio');
const modalNuovoCliente = new Modal('modal-nuovo-cliente');
const modalModificaPremio = new Modal('modal-modifica-premio');
const modalNuovoPremio = new Modal('modal-nuovo-premio');
const modalModificaLivello = new Modal('modal-modifica-livello');
const modalNuovoLivello = new Modal('modal-nuovo-livello');
const modalNuovoDipendente = new Modal('modal-nuovo-dipendente');
const modalNuovoProdotto = new Modal('modal-nuovo-prodotto');

// Impostazioni ristorante
let impostazioniRistorante = {
    nome: 'Ristorante Demo',
    logoUrl: '../../LOGOTIPO_PRISMA_BIANCO (3).svg',
    // Orari per giorno della settimana (0=Domenica, 1=Lunedì, ..., 6=Sabato)
    orariPerGiorno: {
        0: { aperto: false, pranzo: { attivo: false, inizio: '12:00', fine: '15:00' }, cena: { attivo: false, inizio: '19:00', fine: '23:00' } }, // Domenica chiuso
        1: { aperto: true, pranzo: { attivo: true, inizio: '12:00', fine: '15:00' }, cena: { attivo: true, inizio: '19:00', fine: '23:00' } }, // Lunedì
        2: { aperto: true, pranzo: { attivo: true, inizio: '12:00', fine: '15:00' }, cena: { attivo: true, inizio: '19:00', fine: '23:00' } }, // Martedì
        3: { aperto: true, pranzo: { attivo: true, inizio: '12:00', fine: '15:00' }, cena: { attivo: true, inizio: '19:00', fine: '23:00' } }, // Mercoledì
        4: { aperto: true, pranzo: { attivo: true, inizio: '12:00', fine: '15:00' }, cena: { attivo: true, inizio: '19:00', fine: '23:00' } }, // Giovedì
        5: { aperto: true, pranzo: { attivo: true, inizio: '12:00', fine: '15:00' }, cena: { attivo: true, inizio: '19:00', fine: '23:00' } }, // Venerdì
        6: { aperto: true, pranzo: { attivo: true, inizio: '12:00', fine: '15:00' }, cena: { attivo: true, inizio: '19:00', fine: '23:00' } }  // Sabato
    },
    // Compatibilità retroattiva - usati da altre parti del codice
    orariApertura: {
        pranzo: { attivo: true, inizio: '12:00', fine: '15:00' },
        cena: { attivo: true, inizio: '19:00', fine: '23:00' }
    },
    giorniChiusura: [], // es: ['2025-11-30', '2025-12-25'] - giorni specifici di chiusura
    giorniSettimanaChiusi: [0], // 0 = Domenica - per compatibilità
    slotDurata: 30, // minuti per slot
    tavoliTotali: 22
};

// Funzione helper per ottenere orari del giorno
function getOrariGiorno(dataString) {
    const data = new Date(dataString);
    const giornoSettimana = data.getDay();
    return impostazioniRistorante.orariPerGiorno[giornoSettimana];
}

// Funzione helper per verificare se un giorno è chiuso
function isGiornoChiuso(dataString) {
    const data = new Date(dataString);
    const giornoSettimana = data.getDay();
    const orariGiorno = impostazioniRistorante.orariPerGiorno[giornoSettimana];
    return !orariGiorno.aperto || impostazioniRistorante.giorniChiusura.includes(dataString);
}

// Funzione per generare prenotazioni dinamiche
function generaPrenotazioniDinamiche() {
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    
    const nomiCliente = [
        'Marco Bianchi', 'Laura Verdi', 'Giuseppe Rossi', 'Anna Neri', 'Paolo Ferrari',
        'Giulia Romano', 'Andrea Colombo', 'Francesca Ricci', 'Stefano Marino', 'Valentina Greco',
        'Roberto Conti', 'Chiara Bruno', 'Matteo Gallo', 'Elena Fontana', 'Luca Barbieri',
        'Sara Lombardi', 'Davide Moretti', 'Alessia Santoro', 'Federico Caruso', 'Martina Ferraro'
    ];
    
    const orariPranzo = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'];
    const orariCena = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'];
    
    const prenotazioniGenerate = [];
    let idCounter = 1;
    
    // Genera prenotazioni per i prossimi 14 giorni
    for (let i = 0; i < 14; i++) {
        const data = new Date(oggi);
        data.setDate(data.getDate() + i);
        const dataString = data.toISOString().split('T')[0];
        const giornoSettimana = data.getDay();
        
        // Salta i giorni di chiusura
        if (isGiornoChiuso(dataString)) {
            continue;
        }
        
        // Numero casuale di prenotazioni per giorno (3-8)
        const numPrenotazioni = Math.floor(Math.random() * 6) + 3;
        
        for (let j = 0; j < numPrenotazioni; j++) {
            // Sceglie casualmente pranzo o cena
            const servizio = Math.random() > 0.5 ? 'pranzo' : 'cena';
            const orari = servizio === 'pranzo' ? orariPranzo : orariCena;
            
            // Verifica che il servizio sia attivo
            if ((servizio === 'pranzo' && !impostazioniRistorante.orariApertura.pranzo.attivo) ||
                (servizio === 'cena' && !impostazioniRistorante.orariApertura.cena.attivo)) {
                continue;
            }
            
            const prenotazione = {
                id: idCounter++,
                nome: nomiCliente[Math.floor(Math.random() * nomiCliente.length)],
                telefono: `333-${Math.floor(1000000 + Math.random() * 9000000)}`,
                data: dataString,
                ora: orari[Math.floor(Math.random() * orari.length)],
                persone: Math.floor(Math.random() * 6) + 2, // 2-7 persone
                tavolo: String(Math.floor(Math.random() * 20) + 1), // tavoli 1-20
                stato: Math.random() > 0.3 ? 'Confermata' : 'In Attesa' // 70% confermate
            };
            
            prenotazioniGenerate.push(prenotazione);
        }
    }
    
    return prenotazioniGenerate;
}

// Funzione per aggiornare le prenotazioni automaticamente
function aggiornaPrenotazioniAutomatiche() {
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    const oggiString = oggi.toISOString().split('T')[0];
    
    // Rimuovi prenotazioni passate (più vecchie di ieri)
    const ieri = new Date(oggi);
    ieri.setDate(ieri.getDate() - 1);
    const ieriString = ieri.toISOString().split('T')[0];
    
    prenotazioni = prenotazioni.filter(p => p.data > ieriString);
    
    // Controlla se abbiamo prenotazioni per almeno 14 giorni nel futuro
    const dataMax = new Date(oggi);
    dataMax.setDate(dataMax.getDate() + 13);
    const dataMaxString = dataMax.toISOString().split('T')[0];
    
    const haPrenotazioniFuture = prenotazioni.some(p => p.data >= dataMaxString);
    
    if (!haPrenotazioniFuture) {
        // Rigenera tutte le prenotazioni
        prenotazioni = generaPrenotazioniDinamiche();
        // Aggiorna la vista se siamo nella tab prenotazioni
        if (window.currentModule === 'ristorazione' && document.querySelector('.prenotazioni-container')) {
            renderPrenotazioni();
        }
    }
}

// Sample data - Genera prenotazioni all'avvio
let prenotazioni = generaPrenotazioniDinamiche();

// Controlla e aggiorna prenotazioni ogni minuto
setInterval(aggiornaPrenotazioniAutomatiche, 60000);

let menuPiatti = [
    { id: 1, nome: 'Bruschetta al Pomodoro', categoria: 'Antipasti', prezzo: 6.50, descrizione: 'Pane tostato con pomodori freschi', disponibile: true, foto: null },
    { id: 2, nome: 'Carpaccio di Manzo', categoria: 'Antipasti', prezzo: 12.00, descrizione: 'Carne cruda con rucola e grana', disponibile: true, foto: null },
    { id: 3, nome: 'Spaghetti alla Carbonara', categoria: 'Primi', prezzo: 11.00, descrizione: 'Ricetta tradizionale romana', disponibile: true, foto: null },
    { id: 4, nome: 'Risotto ai Funghi', categoria: 'Primi', prezzo: 13.00, descrizione: 'Risotto cremoso con funghi porcini', disponibile: true, foto: null },
    { id: 5, nome: 'Tagliata di Manzo', categoria: 'Secondi', prezzo: 18.00, descrizione: 'Con rucola e grana', disponibile: true, foto: null },
    { id: 6, nome: 'Branzino al Forno', categoria: 'Secondi', prezzo: 16.00, descrizione: 'Con patate al rosmarino', disponibile: true, foto: null },
    { id: 7, nome: 'Insalata Mista', categoria: 'Contorni', prezzo: 5.00, descrizione: 'Verdure fresche di stagione', disponibile: true, foto: null },
    { id: 8, nome: 'Tiramisù', categoria: 'Dessert', prezzo: 6.00, descrizione: 'Classico tiramisù della casa', disponibile: true, foto: null },
    { id: 9, nome: 'Panna Cotta', categoria: 'Dessert', prezzo: 5.50, descrizione: 'Con coulis ai frutti di bosco', disponibile: true, foto: null }
];

let bevande = [
    { id: 101, nome: 'Acqua Naturale', categoria: 'Bevande', prezzo: 2.00, disponibile: true },
    { id: 102, nome: 'Acqua Frizzante', categoria: 'Bevande', prezzo: 2.00, disponibile: true },
    { id: 103, nome: 'Coca Cola', categoria: 'Bevande', prezzo: 3.50, disponibile: true },
    { id: 104, nome: 'Birra Media', categoria: 'Bevande', prezzo: 4.50, disponibile: true },
    { id: 105, nome: 'Vino Rosso (Calice)', categoria: 'Bevande', prezzo: 5.00, disponibile: true },
    { id: 106, nome: 'Vino Bianco (Calice)', categoria: 'Bevande', prezzo: 5.00, disponibile: true },
    { id: 107, nome: 'Prosecco (Calice)', categoria: 'Bevande', prezzo: 6.00, disponibile: true },
    { id: 108, nome: 'Caffè', categoria: 'Bevande', prezzo: 1.50, disponibile: true },
    { id: 109, nome: 'Amaro', categoria: 'Bevande', prezzo: 4.00, disponibile: true }
];

// Carrello ordine in corso
let carrelloOrdine = [];

// Funzione per generare ordini dinamici
function generaOrdiniDinamici() {
    const oggi = new Date().toISOString().split('T')[0];
    return [
        { 
            id: 1, 
            tavolo: '2', 
            cameriere: 'Mario Rossi', 
            data: oggi, 
            ora: '20:15', 
            totale: 45.50, 
            stato: 'Servito',
            piatti: [
                { nome: 'Bruschetta al Pomodoro', quantita: 2, prezzo: 6.50 },
                { nome: 'Spaghetti alla Carbonara', quantita: 2, prezzo: 11.00 },
                { nome: 'Tiramisù', quantita: 1, prezzo: 6.00 }
            ],
            note: 'Senza aglio nelle bruschette'
        },
        { 
            id: 2, 
            tavolo: '1', 
            cameriere: 'Laura Bianchi', 
            data: oggi, 
            ora: '20:30', 
            totale: 32.00, 
            stato: 'In Cucina',
            piatti: [
                { nome: 'Carpaccio di Manzo', quantita: 1, prezzo: 12.00 },
                { nome: 'Risotto ai Funghi', quantita: 1, prezzo: 13.00 },
                { nome: 'Insalata Mista', quantita: 1, prezzo: 5.00 }
            ],
            note: ''
        },
        { 
            id: 3, 
            tavolo: '4', 
            cameriere: 'Giuseppe Verdi', 
            data: oggi, 
            ora: '21:00', 
            totale: 78.50, 
            stato: 'In Attesa',
            piatti: [
                { nome: 'Bruschetta al Pomodoro', quantita: 4, prezzo: 6.50 },
                { nome: 'Tagliata di Manzo', quantita: 2, prezzo: 18.00 },
                { nome: 'Branzino al Forno', quantita: 1, prezzo: 16.00 },
                { nome: 'Panna Cotta', quantita: 2, prezzo: 5.50 }
            ],
            note: 'Tagliata al sangue'
        },
        { 
            id: 4, 
            tavolo: '3', 
            cameriere: 'Mario Rossi', 
            data: oggi, 
            ora: '19:45', 
            totale: 56.00, 
            stato: 'Completato',
            piatti: [
                { nome: 'Carpaccio di Manzo', quantita: 2, prezzo: 12.00 },
                { nome: 'Spaghetti alla Carbonara', quantita: 1, prezzo: 11.00 },
                { nome: 'Risotto ai Funghi', quantita: 1, prezzo: 13.00 },
                { nome: 'Tiramisù', quantita: 2, prezzo: 6.00 }
            ],
            note: 'Cliente abituale'
        }
    ];
}

let ordini = generaOrdiniDinamici();

let clientiFedelta = [
    { id: 1, nome: 'Marco Bianchi', email: 'marco.bianchi@email.it', telefono: '333-1234567', punti: 250, livello: 'Livello 3', visite: 15, dataIscrizione: '2024-06-15', ultimaVisita: '2025-11-20', totalSpeso: 675.00 },
    { id: 2, nome: 'Laura Verdi', email: 'laura.verdi@email.it', telefono: '333-7654321', punti: 120, livello: 'Livello 2', visite: 8, dataIscrizione: '2024-09-10', ultimaVisita: '2025-11-18', totalSpeso: 320.00 },
    { id: 3, nome: 'Giuseppe Rossi', email: 'g.rossi@email.it', telefono: '333-9876543', punti: 450, livello: 'Livello 4', visite: 28, dataIscrizione: '2024-03-22', ultimaVisita: '2025-11-25', totalSpeso: 1260.00 },
    { id: 4, nome: 'Anna Neri', email: 'anna.neri@email.it', telefono: '333-5555555', punti: 80, livello: 'Livello 1', visite: 5, dataIscrizione: '2025-08-05', ultimaVisita: '2025-11-15', totalSpeso: 200.00 },
    { id: 5, nome: 'Roberto Ferrari', email: 'r.ferrari@email.it', telefono: '333-6666666', punti: 310, livello: 'Livello 3', visite: 19, dataIscrizione: '2024-05-12', ultimaVisita: '2025-11-22', totalSpeso: 855.00 },
    { id: 6, nome: 'Silvia Colombo', email: 'silvia.colombo@email.it', telefono: '333-7777777', punti: 45, livello: 'Livello 1', visite: 3, dataIscrizione: '2025-10-01', ultimaVisita: '2025-11-10', totalSpeso: 135.00 }
];

// Premi fedeltà disponibili
let premiFedelta = [
    { id: 1, nome: 'Caffè Omaggio', puntiRichiesti: 50, categoria: 'Bevande', disponibile: true, descrizione: 'Un caffè offerto dalla casa' },
    { id: 2, nome: 'Antipasto Gratuito', puntiRichiesti: 100, categoria: 'Cibo', disponibile: true, descrizione: 'Un antipasto a scelta dal menu' },
    { id: 3, nome: 'Sconto 10%', puntiRichiesti: 150, categoria: 'Sconto', disponibile: true, descrizione: 'Sconto del 10% sul conto totale' },
    { id: 4, nome: 'Bottiglia di Vino', puntiRichiesti: 200, categoria: 'Bevande', disponibile: true, descrizione: 'Una bottiglia di vino della casa' },
    { id: 5, nome: 'Dolce Omaggio', puntiRichiesti: 80, categoria: 'Cibo', disponibile: true, descrizione: 'Un dessert a scelta dal menu' },
    { id: 6, nome: 'Sconto 20%', puntiRichiesti: 300, categoria: 'Sconto', disponibile: true, descrizione: 'Sconto del 20% sul conto totale' },
    { id: 7, nome: 'Cena per Due', puntiRichiesti: 500, categoria: 'Speciale', disponibile: true, descrizione: 'Menu completo per due persone' }
];

// Livelli fedeltà configurabili
let livelliFedelta = [
    { 
        id: 1, 
        nome: 'Livello 1', 
        puntiMin: 0, 
        puntiMax: 99, 
        colore: '#cd7f32',
        vantaggi: [
            '1 punto ogni €2 spesi',
            'Accesso ai premi base del catalogo',
            'Newsletter mensile con offerte'
        ]
    },
    { 
        id: 2, 
        nome: 'Livello 2', 
        puntiMin: 100, 
        puntiMax: 199, 
        colore: '#c0c0c0',
        vantaggi: [
            '1.5 punti ogni €2 spesi',
            'Sconto del 5% sul compleanno',
            'Priorità nelle prenotazioni',
            'Accesso a premi esclusivi'
        ]
    },
    { 
        id: 3, 
        nome: 'Livello 3', 
        puntiMin: 200, 
        puntiMax: 399, 
        colore: '#ffd700',
        vantaggi: [
            '2 punti ogni €2 spesi',
            'Sconto del 10% sul compleanno',
            'Tavolo riservato disponibile',
            'Benvenuto con aperitivo offerto',
            'Eventi esclusivi'
        ]
    },
    { 
        id: 4, 
        nome: 'Livello 4', 
        puntiMin: 400, 
        puntiMax: 9999, 
        colore: '#e5e4e2',
        vantaggi: [
            '2.5 punti ogni €2 spesi',
            'Sconto del 15% sempre attivo',
            'Tavolo riservato garantito',
            'Menu degustazione esclusivo',
            'Inviti a eventi privati dello chef',
            'Possibilità di personalizzare il menu'
        ]
    }
];

let personale = [
    { id: 1, nome: 'Mario Rossi', ruolo: 'Cameriere', turno: 'Serale', telefono: '333-1111111', email: 'mario.rossi@ristorante.it', stato: 'Attivo' },
    { id: 2, nome: 'Laura Bianchi', ruolo: 'Cameriere', turno: 'Serale', telefono: '333-2222222', email: 'laura.bianchi@ristorante.it', stato: 'Attivo' },
    { id: 3, nome: 'Giuseppe Verdi', ruolo: 'Chef', turno: 'Serale', telefono: '333-3333333', email: 'giuseppe.verdi@ristorante.it', stato: 'Attivo' },
    { id: 4, nome: 'Paola Neri', ruolo: 'Sous Chef', turno: 'Pranzo', telefono: '333-4444444', email: 'paola.neri@ristorante.it', stato: 'Ferie' },
    { id: 5, nome: 'Franco Bianchi', ruolo: 'Barista', turno: 'Serale', telefono: '333-5555555', email: 'franco.bianchi@ristorante.it', stato: 'Attivo' }
];

let magazzino = [
    { id: 1, prodotto: 'Pasta Spaghetti', categoria: 'Pasta', quantita: 50, unitaMisura: 'kg', scadenza: '2026-06-15', fornitore: 'Pasta Italiana SRL', sogliaBassa: 20, sogliaCritica: 10, statoScorte: 'ok' },
    { id: 2, prodotto: 'Pomodori San Marzano', categoria: 'Verdure', quantita: 25, unitaMisura: 'kg', scadenza: '2025-12-01', fornitore: 'Ortofrutta Bio', sogliaBassa: 15, sogliaCritica: 5, statoScorte: 'ok' },
    { id: 3, prodotto: 'Olio Extra Vergine', categoria: 'Condimenti', quantita: 15, unitaMisura: 'lt', scadenza: '2026-03-20', fornitore: 'Oleificio Toscano', sogliaBassa: 10, sogliaCritica: 3, statoScorte: 'ok' },
    { id: 4, prodotto: 'Parmigiano Reggiano', categoria: 'Formaggi', quantita: 8, unitaMisura: 'kg', scadenza: '2026-01-10', fornitore: 'Caseificio Emiliano', sogliaBassa: 12, sogliaCritica: 5, statoScorte: 'basso' },
    { id: 5, prodotto: 'Carne di Manzo', categoria: 'Carni', quantita: 20, unitaMisura: 'kg', scadenza: '2025-11-28', fornitore: 'Macelleria Rossi', sogliaBassa: 15, sogliaCritica: 5, statoScorte: 'ok' },
    { id: 6, prodotto: 'Pesce Fresco', categoria: 'Pesce', quantita: 5, unitaMisura: 'kg', scadenza: '2025-11-27', fornitore: 'Pescheria Mare Blu', sogliaBassa: 10, sogliaCritica: 5, statoScorte: 'critico' },
    { id: 7, prodotto: 'Vino Rosso', categoria: 'Bevande', quantita: 40, unitaMisura: 'bottiglie', scadenza: '2028-12-31', fornitore: 'Cantina del Chianti', sogliaBassa: 20, sogliaCritica: 10, statoScorte: 'ok' }
];

// Informazioni generiche del menu
let informazioniMenu = {
    noteGenerali: 'Tutti i nostri piatti sono preparati con ingredienti freschi e di stagione. Possibilità di variazioni su richiesta.',
    allergeniComuni: [
        { nome: 'Glutine', descrizione: 'Presente in pasta, pane e prodotti da forno' },
        { nome: 'Lattosio', descrizione: 'Presente in formaggi e prodotti caseari' },
        { nome: 'Uova', descrizione: 'Presente in pasta fresca e dolci' },
        { nome: 'Pesce', descrizione: 'Presente nei piatti di mare' },
        { nome: 'Frutta a guscio', descrizione: 'Possibili tracce in dolci e condimenti' }
    ],
    avvisiSpeciali: [
        'I prezzi sono da intendersi IVA inclusa',
        'Coperto: €2.50 a persona',
        'Servizio non incluso'
    ],
    orariServizio: 'Pranzo: 12:00 - 15:00 | Cena: 19:00 - 23:00'
};

let tabMenuAttiva = 'menu-completo'; // 'menu-completo' o 'informazioni-menu'

// Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        const module = this.dataset.module;
        loadModule(module);
    });
});

// Load module content
function loadModule(module) {
const titles = {
    'prenotazioni': 'Sistema Prenotazioni',
    'menu': 'Menu Digitale',
    'ordini': 'Gestione Ordini',
    'fidelity': 'Programma Fedeltà',
    'personale': 'Gestione Personale',
    'magazzino': 'Controllo Magazzino'
};    
    document.getElementById('module-title').textContent = titles[module];
    
    // Reset della data quando si carica il modulo prenotazioni
    if (module === 'prenotazioni') {
        resetDataCorrente();
    }
    
    const contentArea = document.getElementById('content-area');
    
    switch(module) {
        case 'prenotazioni':
            renderPrenotazioni();
            break;
        case 'menu':
            renderMenu();
            break;
        case 'ordini':
            renderOrdini();
            break;
        case 'fidelity':
            renderFedelta();
            break;
        case 'personale':
            renderPersonale();
            break;
        case 'magazzino':
            renderMagazzino();
            break;
    }
}

// MODULO: Sistema Prenotazioni
// VERSIONE FILE: 2025-11-27-v2 - Forza reload della cache
let dataSelezionata = new Date().toISOString().split('T')[0];
let meseVisualizzato = new Date(); // Per navigazione calendario
let tabPrenotazioniAttiva = 'prenotazioni'; // 'prenotazioni' o 'gestione-slot'

console.log('🟢 INIZIALIZZAZIONE v2 - dataSelezionata:', dataSelezionata);
console.log('� Data corrente del sistema:', new Date().toLocaleDateString('it-IT'));

// Funzione per ottenere sempre la data corrente
function getDataCorrente() {
    const oggi = new Date().toISOString().split('T')[0];
    console.log('📆 getDataCorrente() ritorna:', oggi);
    return oggi;
}

// Funzione per validare e correggere una data
function validaData(data) {
    const oggi = getDataCorrente();
    if (!data || data < oggi) {
        console.warn('⚠️ Data non valida o passata:', data, '- Reset a:', oggi);
        return oggi;
    }
    return data;
}

// Funzione per resettare la data alla data corrente
function resetDataCorrente() {
    const oggi = new Date().toISOString().split('T')[0];
    dataSelezionata = oggi;
    dataSelezionataUtente = null;
    meseCorrente = new Date();
    console.log('🔄 Date resetted to:', oggi);
    return oggi;
}

function renderPrenotazioni() {
    const contentArea = document.getElementById('content-area');
    
    // Forza la data corrente quando si carica il modulo
    dataSelezionata = validaData(dataSelezionata);
    
    contentArea.innerHTML = `
        <div class="tabs-container">
            <div class="tabs-header">
                <button class="tab-btn ${tabPrenotazioniAttiva === 'prenotazioni' ? 'active' : ''}" 
                    onclick="cambiaTabPrenotazioni('prenotazioni')">
                    Prenotazioni
                </button>
                <button class="tab-btn ${tabPrenotazioniAttiva === 'gestione-slot' ? 'active' : ''}" 
                    onclick="cambiaTabPrenotazioni('gestione-slot')">
                    Gestione Slot Orari
                </button>
                <button class="tab-btn ${tabPrenotazioniAttiva === 'orari-settimanali' ? 'active' : ''}" 
                    onclick="cambiaTabPrenotazioni('orari-settimanali')">
                    Orari Settimanali
                </button>
            </div>
            <div class="tabs-content" id="tab-content-prenotazioni">
                <!-- Contenuto dinamico -->
            </div>
        </div>
    `;
    
    renderTabPrenotazioni();
}

function cambiaTabPrenotazioni(tab) {
    tabPrenotazioniAttiva = tab;
    
    // Reset date quando si cambia tab
    if (tab === 'prenotazioni') {
        dataSelezionata = getDataCorrente();
    } else if (tab === 'gestione-slot') {
        dataSelezionataUtente = getDataCorrente();
        meseCorrente = new Date();
    }
    
    // Aggiorna UI tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    renderTabPrenotazioni();
}

function renderTabPrenotazioni() {
    const tabContent = document.getElementById('tab-content-prenotazioni');
    
    if (tabPrenotazioniAttiva === 'prenotazioni') {
        renderListaPrenotazioni(tabContent);
    } else if (tabPrenotazioniAttiva === 'gestione-slot') {
        renderGestioneSlot(tabContent);
    } else if (tabPrenotazioniAttiva === 'orari-settimanali') {
        renderOrariSettimanali(tabContent);
    }
}

function renderListaPrenotazioni(container) {
    // Assicurati che la data selezionata non sia nel passato
    dataSelezionata = validaData(dataSelezionata);
    const oggi = getDataCorrente();
    
    console.log('📅 Rendering prenotazioni - Oggi:', oggi, 'Selezionata:', dataSelezionata);
    
    // Calculate stats per OGGI (non per data selezionata)
    const prenotazioniOggi = prenotazioni.filter(p => p.data === oggi);
    const copertiOggi = prenotazioniOggi.reduce((sum, p) => sum + parseInt(p.persone), 0);
    const prenotazioniConfermate = prenotazioniOggi.filter(p => p.stato === 'Confermata').length;
    const prenotazioniInAttesa = prenotazioniOggi.filter(p => p.stato === 'In Attesa').length;
    
    // Prenotazioni per la data selezionata (per la tabella)
    const prenotazioniData = prenotazioni.filter(p => p.data === dataSelezionata);
    
    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Prenotazioni Oggi</div>
                <div class="stat-value">${prenotazioniOggi.length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Coperti Totali</div>
                <div class="stat-value">${copertiOggi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Confermate</div>
                <div class="stat-value">${prenotazioniConfermate}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">In Attesa</div>
                <div class="stat-value">${prenotazioniInAttesa}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Prenotazioni</h3>
            </div>
            <div class="card-body">
                <!-- Navigazione Data Migliorata -->
                <div class="date-navigation-improved" style="margin-bottom: 16px;">
                    <button type="button" class="btn-nav-date-big" onclick="cambiaDataPrenotazioni(-1)" title="Giorno precedente">
                        ←
                    </button>
                    
                    <input type="date" 
                        value="${dataSelezionata}" 
                        onchange="cambiaDataFiltro(this.value)" 
                        class="date-input-improved">
                    
                    <button type="button" class="btn-nav-date-big" onclick="cambiaDataPrenotazioni(1)" title="Giorno successivo">
                        →
                    </button>
                </div>

                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Ora</th>
                                <th>Nome</th>
                                <th>Telefono</th>
                                <th>Persone</th>
                                <th>Tavolo</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${prenotazioniData.length > 0 ? prenotazioniData.sort((a, b) => a.ora.localeCompare(b.ora)).map(p => `
                                <tr>
                                    <td><strong>${p.ora}</strong></td>
                                    <td>${p.nome}</td>
                                    <td>${p.telefono}</td>
                                    <td>${p.persone}</td>
                                    <td>Tavolo ${p.tavolo}</td>
                                    <td><span class="badge ${p.stato === 'Confermata' ? 'badge-success' : 'badge-warning'}">${p.stato}</span></td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="confermaPrenotazione(${p.id})">Conferma</button>
                                        <button class="btn btn-sm btn-secondary" onclick="eliminaPrenotazione(${p.id})">Elimina</button>
                                    </td>
                                </tr>
                            `).join('') : '<tr><td colspan="7" style="text-align: center; padding: 40px;">Nessuna prenotazione per questa data</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    
    // Inizializza icone Lucide solo se disponibile
    setTimeout(() => {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }, 100);
}

function cambiaDataPrenotazioni(giorni) {
    const dataCorrente = new Date(dataSelezionata);
    dataCorrente.setDate(dataCorrente.getDate() + giorni);
    dataSelezionata = dataCorrente.toISOString().split('T')[0];
    renderTabPrenotazioni();
}

function selezionaPrestoOggi() {
    dataSelezionata = getDataCorrente();
    renderTabPrenotazioni();
}

function selezionaPresotDomani() {
    const domani = new Date();
    domani.setDate(domani.getDate() + 1);
    dataSelezionata = domani.toISOString().split('T')[0];
    renderTabPrenotazioni();
}

function selezionaTraSettimana() {
    const settimana = new Date();
    settimana.setDate(settimana.getDate() + 7);
    dataSelezionata = settimana.toISOString().split('T')[0];
    renderTabPrenotazioni();
}

function renderGestioneSlot(container) {
    // Reset alla data corrente quando si carica questa tab
    dataSelezionataUtente = validaData(dataSelezionataUtente);
    renderGestioneSlotConData(container, dataSelezionataUtente);
}

// Nuova funzione per gestire orari settimanali
function renderOrariSettimanali(container) {
    // Array con Lunedì come primo giorno
    const giorniNome = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
    // Mappa gli indici: Lunedì (idx 0) → orariPerGiorno[1], Domenica (idx 6) → orariPerGiorno[0]
    const mappaIndici = [1, 2, 3, 4, 5, 6, 0];
    
    container.innerHTML = `
        <div class="card" style="margin-bottom: 20px;">
            <div class="card-header">
                <h3 class="card-title">Configurazione Orari Settimanali</h3>
                <p style="margin: 8px 0 0 0; font-size: 0.9rem; color: var(--color-text-secondary);">
                    Configura gli orari di apertura per ogni giorno della settimana
                </p>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
            ${giorniNome.map((nomeGiorno, idx) => {
                const giornoIdx = mappaIndici[idx]; // Ottieni l'indice corretto nell'array orariPerGiorno
                const orari = impostazioniRistorante.orariPerGiorno[giornoIdx];
                return `
                    <div class="card">
                        <div class="card-header">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <h3 class="card-title" style="margin: 0;">${nomeGiorno}</h3>
                                <button type="button" 
                                    onclick="toggleAperturaGiorno(${giornoIdx}, ${!orari.aperto})"
                                    style="padding: 6px 16px; border-radius: 6px; border: 1px solid ${orari.aperto ? '#4CAF50' : '#ccc'}; background: ${orari.aperto ? '#4CAF50' : '#f5f5f5'}; color: ${orari.aperto ? 'white' : '#666'}; font-size: 0.85rem; font-weight: 600; cursor: pointer; transition: all 0.3s ease; margin-left: 16px;">
                                    ${orari.aperto ? 'Aperto' : 'Chiuso'}
                                </button>
                            </div>
                        </div>
                        
                        ${orari.aperto ? `
                        <div class="card-body">
                            <!-- Pranzo -->
                            <div style="margin-bottom: 16px; padding: 12px; background: #f9f9f9; border-radius: 8px;">
                                <div style="display: flex; justify-content: space-between; align-items: center; ${orari.pranzo.attivo ? 'margin-bottom: 10px;' : ''}">
                                    <h4 style="margin: 0; font-size: 0.9rem; font-weight: 600;">Pranzo</h4>
                                    <label class="switch">
                                        <input type="checkbox" ${orari.pranzo.attivo ? 'checked' : ''} 
                                            onchange="toggleServizioGiorno(${giornoIdx}, 'pranzo', this.checked)">
                                        <span class="slider"></span>
                                    </label>
                                </div>
                                ${orari.pranzo.attivo ? `
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                                    <div>
                                        <label style="font-size: 0.75rem; color: #666; display: block; margin-bottom: 4px;">Inizio</label>
                                        <input type="time" value="${orari.pranzo.inizio}" 
                                            onchange="aggiornaOrarioGiorno(${giornoIdx}, 'pranzo', 'inizio', this.value)"
                                            style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                                    </div>
                                    <div>
                                        <label style="font-size: 0.75rem; color: #666; display: block; margin-bottom: 4px;">Fine</label>
                                        <input type="time" value="${orari.pranzo.fine}" 
                                            onchange="aggiornaOrarioGiorno(${giornoIdx}, 'pranzo', 'fine', this.value)"
                                            style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                                    </div>
                                </div>
                                ` : ''}
                            </div>

                            <!-- Cena -->
                            <div style="padding: 12px; background: #f9f9f9; border-radius: 8px;">
                                <div style="display: flex; justify-content: space-between; align-items: center; ${orari.cena.attivo ? 'margin-bottom: 10px;' : ''}">
                                    <h4 style="margin: 0; font-size: 0.9rem; font-weight: 600;">Cena</h4>
                                    <label class="switch">
                                        <input type="checkbox" ${orari.cena.attivo ? 'checked' : ''} 
                                            onchange="toggleServizioGiorno(${giornoIdx}, 'cena', this.checked)">
                                        <span class="slider"></span>
                                    </label>
                                </div>
                                ${orari.cena.attivo ? `
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                                    <div>
                                        <label style="font-size: 0.75rem; color: #666; display: block; margin-bottom: 4px;">Inizio</label>
                                        <input type="time" value="${orari.cena.inizio}" 
                                            onchange="aggiornaOrarioGiorno(${giornoIdx}, 'cena', 'inizio', this.value)"
                                            style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                                    </div>
                                    <div>
                                        <label style="font-size: 0.75rem; color: #666; display: block; margin-bottom: 4px;">Fine</label>
                                        <input type="time" value="${orari.cena.fine}" 
                                            onchange="aggiornaOrarioGiorno(${giornoIdx}, 'cena', 'fine', this.value)"
                                            style="width: 100%; padding: 6px; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                                    </div>
                                </div>
                                ` : ''}
                            </div>
                        </div>
                        ` : `
                        <div class="card-body">
                            <p style="text-align: center; color: #999; padding: 20px 0;">
                                Giorno di chiusura
                            </p>
                        </div>
                        `}
                    </div>
                `;
            }).join('')}
        </div>

        <div class="card" style="margin-top: 20px; background: #e3f2fd; border: 2px solid #2196F3;">
            <div class="card-body">
                <div style="display: flex; align-items: start; gap: 12px;">
                    <i data-lucide="calendar" style="width: 24px; height: 24px; color: #2196F3; margin-top: 2px;"></i>
                    <div>
                        <strong style="display: block; margin-bottom: 4px; color: #1976D2;">Configurazione Settimanale</strong>
                        <span style="font-size: 0.9rem; color: #424242;">
                            Questi orari si applicano a tutti i giorni della settimana. Ad esempio, se chiudi la domenica, tutte le domeniche saranno chiuse. Per chiudere slot specifici in un giorno particolare, usa la tab "Gestione Slot Orari".
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }, 100);
}







function cambiaDataGestioneSlot(nuovaData) {
    dataSelezionata = nuovaData;
    renderTabPrenotazioni();
}

function selezionaDataSlot(dataString) {
    // Crea una versione speciale di renderGestioneSlot per la data selezionata
    dataSelezionataUtente = dataString;
    const container = document.getElementById('tab-content-prenotazioni');
    if (container) {
        renderGestioneSlotConData(container, dataString);
    }
}

// Nuova funzione che accetta una data specifica
function renderGestioneSlotConData(container, dataSpecifica) {
    if (!container) {
        container = document.getElementById('tab-gestione-slot');
    }
    
    // Usa la data specifica se fornita, altrimenti quella corrente
    const dataGestioneSlot = dataSpecifica || getDataCorrente();
    console.log('🕐 Rendering gestione slot - Data:', dataGestioneSlot);
    
    // Ottieni orari specifici per il giorno selezionato
    const orariGiorno = getOrariGiorno(dataGestioneSlot);
    const dataObj = new Date(dataGestioneSlot);
    const giornoSettimana = dataObj.getDay();
    const giorniNome = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
    
    // Genera tutti gli slot disponibili per pranzo e cena BASATI SUL GIORNO
    const slotsPranzo = orariGiorno.pranzo.attivo ? 
        generaSlots(orariGiorno.pranzo) : [];
    const slotsCena = orariGiorno.cena.attivo ? 
        generaSlots(orariGiorno.cena) : [];
    
    // Conta slot chiusi per la data selezionata
    const slotChiusiOggi = slotChiusi.filter(sc => sc.data === dataGestioneSlot).length;
    
    container.innerHTML = `
        <div class="stats-grid" style="margin-bottom: 24px;">
            <div class="stat-card">
                <div class="stat-label">Data Selezionata</div>
                <div class="stat-value" style="font-size: 1.2rem;">
                    <input type="date" value="${dataGestioneSlot}" 
                        onchange="selezionaDataSlot(this.value)" 
                        style="border: none; background: transparent; font-size: 1.2rem; font-weight: 600; color: var(--color-text); width: 100%;">
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Slot Pranzo</div>
                <div class="stat-value">${slotsPranzo.length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Slot Cena</div>
                <div class="stat-value">${slotsCena.length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Slot Chiusi Oggi</div>
                <div class="stat-value">${slotChiusiOggi}</div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <!-- Slot Pranzo a sinistra -->
            ${orariGiorno.pranzo.attivo ? `
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Slot Pranzo</h3>
                        <span style="font-size: 0.85rem; color: var(--color-text-secondary);">
                            ${orariGiorno.pranzo.inizio} - ${orariGiorno.pranzo.fine}
                        </span>
                    </div>
                    <div class="card-body">
                        <div class="slots-grid-improved">
                            ${slotsPranzo.map(slot => {
                                const isChiuso = slotChiusi.some(sc => 
                                    sc.data === dataGestioneSlot && 
                                    sc.servizio === 'pranzo' && 
                                    sc.orario === slot
                                );
                                return `
                                    <button type="button" class="slot-btn-clean ${isChiuso ? 'chiuso' : 'disponibile'}" 
                                        onclick="toggleSlotChiuso('${dataGestioneSlot}', 'pranzo', '${slot}')">
                                        ${slot}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            ` : `
                <div class="card">
                    <div class="card-body" style="text-align: center; padding: 40px; color: #999;">
                        Servizio pranzo non attivo per ${giorniNome[giornoSettimana]}
                    </div>
                </div>
            `}

            <!-- Slot Cena a destra -->
            ${orariGiorno.cena.attivo ? `
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Slot Cena</h3>
                        <span style="font-size: 0.85rem; color: var(--color-text-secondary);">
                            ${orariGiorno.cena.inizio} - ${orariGiorno.cena.fine}
                        </span>
                    </div>
                    <div class="card-body">
                        <div class="slots-grid-improved">
                            ${slotsCena.map(slot => {
                                const isChiuso = slotChiusi.some(sc => 
                                    sc.data === dataGestioneSlot && 
                                    sc.servizio === 'cena' && 
                                    sc.orario === slot
                                );
                                return `
                                    <button type="button" class="slot-btn-clean ${isChiuso ? 'chiuso' : 'disponibile'}" 
                                        onclick="toggleSlotChiuso('${dataGestioneSlot}', 'cena', '${slot}')">
                                        ${slot}
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            ` : `
                <div class="card">
                    <div class="card-body" style="text-align: center; padding: 40px; color: #999;">
                        Servizio cena non attivo per ${giorniNome[giornoSettimana]}
                    </div>
                </div>
            `}
        </div>
    `;
    
    // Inizializza icone Lucide
    setTimeout(() => lucide.createIcons(), 100);
}

function cambiaDataSlot(giorni) {
    // Usa dataSelezionataUtente per la gestione slot
    const dataBase = dataSelezionataUtente || getDataCorrente();
    const dataCorrente = new Date(dataBase);
    dataCorrente.setDate(dataCorrente.getDate() + giorni);
    
    // Non permettere date passate
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    if (dataCorrente < oggi) {
        Toast.show('Non puoi selezionare date passate', 'warning');
        return;
    }
    
    dataSelezionataUtente = dataCorrente.toISOString().split('T')[0];
    renderTabPrenotazioni();
}

function getDatiOggi() {
    return new Date().toISOString().split('T')[0];
}

function getDatiDomani() {
    const domani = new Date();
    domani.setDate(domani.getDate() + 1);
    return domani.toISOString().split('T')[0];
}

function getDatiTraUnaSett() {
    const settimana = new Date();
    settimana.setDate(settimana.getDate() + 7);
    return settimana.toISOString().split('T')[0];
}

function getProssimoSabato() {
    const oggi = new Date();
    const giornoSettimana = oggi.getDay(); // 0 = domenica, 6 = sabato
    
    // Calcola quanti giorni mancano al prossimo sabato
    let giorniAlSabato = 6 - giornoSettimana;
    if (giorniAlSabato <= 0) giorniAlSabato += 7;
    
    const sabato = new Date(oggi);
    sabato.setDate(sabato.getDate() + giorniAlSabato);
    return sabato.toISOString().split('T')[0];
}

function selezionaProssimoWeekend() {
    const oggi = new Date();
    const giornoSettimana = oggi.getDay();
    
    // Calcola il prossimo sabato
    let giorniAlSabato = 6 - giornoSettimana;
    if (giorniAlSabato <= 0) giorniAlSabato += 7;
    
    const sabato = new Date(oggi);
    sabato.setDate(sabato.getDate() + giorniAlSabato);
    
    dataSelezionata = sabato.toISOString().split('T')[0];
    renderTabPrenotazioni();
}



function toggleSlotChiuso(data, servizio, orario) {
    const index = slotChiusi.findIndex(sc => 
        sc.data === data && 
        sc.servizio === servizio && 
        sc.orario === orario
    );
    
    if (index > -1) {
        // Rimuovi (riapri)
        slotChiusi.splice(index, 1);
        Toast.show(`Slot ${orario} riaperto`, 'success');
    } else {
        // Aggiungi (chiudi)
        slotChiusi.push({ data, servizio, orario });
        Toast.show(`Slot ${orario} chiuso`, 'success');
    }
    
    renderTabPrenotazioni();
}

function cambiaDataFiltro(nuovaData) {
    dataSelezionata = nuovaData;
    renderTabPrenotazioni();
}

function toggleServizio(servizio, attivo) {
    impostazioniRistorante.orariApertura[servizio].attivo = attivo;
    Toast.show(`Servizio ${servizio} ${attivo ? 'attivato' : 'disattivato'}`, 'success');
}

// Nuove funzioni per gestione orari per giorno della settimana
function toggleAperturaGiorno(giornoSettimana, aperto) {
    impostazioniRistorante.orariPerGiorno[giornoSettimana].aperto = aperto;
    
    // Aggiorna anche la proprietà di compatibilità giorniSettimanaChiusi
    if (aperto) {
        // Se si apre il giorno, rimuovi da giorniSettimanaChiusi
        impostazioniRistorante.giorniSettimanaChiusi = impostazioniRistorante.giorniSettimanaChiusi.filter(g => g !== giornoSettimana);
    } else {
        // Se si chiude il giorno, aggiungi a giorniSettimanaChiusi (se non già presente)
        if (!impostazioniRistorante.giorniSettimanaChiusi.includes(giornoSettimana)) {
            impostazioniRistorante.giorniSettimanaChiusi.push(giornoSettimana);
        }
    }
    
    const giorni = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
    Toast.show(`${giorni[giornoSettimana]}: ${aperto ? 'Aperto' : 'Chiuso'}`, 'success');
    // Rigenera solo la tab corrente
    const container = document.getElementById('tab-content-prenotazioni');
    if (container && tabPrenotazioniAttiva === 'orari-settimanali') {
        renderOrariSettimanali(container);
    } else if (container && tabPrenotazioniAttiva === 'gestione-slot') {
        renderGestioneSlot(container);
    }
}

function toggleServizioGiorno(giornoSettimana, servizio, attivo) {
    impostazioniRistorante.orariPerGiorno[giornoSettimana][servizio].attivo = attivo;
    Toast.show(`Servizio ${servizio} ${attivo ? 'attivato' : 'disattivato'}`, 'success');
    // Rigenera solo la tab corrente
    const container = document.getElementById('tab-content-prenotazioni');
    if (container && tabPrenotazioniAttiva === 'orari-settimanali') {
        renderOrariSettimanali(container);
    } else if (container && tabPrenotazioniAttiva === 'gestione-slot') {
        renderGestioneSlot(container);
    }
}

function aggiornaOrarioGiorno(giornoSettimana, servizio, campo, valore) {
    impostazioniRistorante.orariPerGiorno[giornoSettimana][servizio][campo] = valore;
    Toast.show('Orario aggiornato', 'success');
    // Rigenera solo la tab corrente
    const container = document.getElementById('tab-content-prenotazioni');
    if (container && tabPrenotazioniAttiva === 'orari-settimanali') {
        renderOrariSettimanali(container);
    } else if (container && tabPrenotazioniAttiva === 'gestione-slot') {
        renderGestioneSlot(container);
    }
}

function aggiornaOrario(servizio, campo, valore) {
    impostazioniRistorante.orariApertura[servizio][campo] = valore;
    Toast.show('Orario aggiornato', 'success');
}

function toggleGiornoSettimana(giorno, chiuso) {
    if (chiuso) {
        if (!impostazioniRistorante.giorniSettimanaChiusi.includes(giorno)) {
            impostazioniRistorante.giorniSettimanaChiusi.push(giorno);
        }
    } else {
        impostazioniRistorante.giorniSettimanaChiusi = impostazioniRistorante.giorniSettimanaChiusi.filter(g => g !== giorno);
    }
    const giorni = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
    Toast.show(`${giorni[giorno]}: ${chiuso ? 'chiuso' : 'aperto'}`, 'success');
}

function salvaPrenotazione() {
    const form = document.getElementById('form-prenotazione');
    const formData = new FormData(form);
    
    const nuovaPrenotazione = {
        id: prenotazioni.length + 1,
        nome: formData.get('nome'),
        telefono: formData.get('telefono'),
        data: formData.get('data'),
        ora: formData.get('ora'),
        persone: parseInt(formData.get('persone')),
        tavolo: formData.get('tavolo'),
        stato: 'In Attesa'
    };
    
    prenotazioni.push(nuovaPrenotazione);
    modalPrenotazione.close();
    form.reset();
    renderPrenotazioni();
    Toast.show('Prenotazione aggiunta con successo!', 'success');
}

function confermaPrenotazione(id) {
    const prenotazione = prenotazioni.find(p => p.id === id);
    if (prenotazione) {
        prenotazione.stato = 'Confermata';
        renderPrenotazioni();
        Toast.show('Prenotazione confermata', 'success');
    }
}

function eliminaPrenotazione(id) {
    prenotazioni = prenotazioni.filter(p => p.id !== id);
    renderPrenotazioni();
    Toast.show('Prenotazione eliminata', 'info');
}

// MODULO: Menu Digitale
function renderMenu() {
    const contentArea = document.getElementById('content-area');
    
    const categorie = [...new Set(menuPiatti.map(p => p.categoria))];
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Piatti Totali</div>
                <div class="stat-value">${menuPiatti.length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Categorie</div>
                <div class="stat-value">${categorie.length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Piatti Disponibili</div>
                <div class="stat-value">${menuPiatti.filter(p => p.disponibile).length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Prezzo Medio</div>
                <div class="stat-value">€${(menuPiatti.reduce((sum, p) => sum + p.prezzo, 0) / menuPiatti.length).toFixed(2)}</div>
            </div>
        </div>

        <div class="tabs-container">
            <div class="tabs-header">
                <button class="tab-btn ${tabMenuAttiva === 'menu-completo' ? 'active' : ''}" 
                    onclick="cambiaTabMenu('menu-completo')">
                    Menu Completo
                </button>
                <button class="tab-btn ${tabMenuAttiva === 'informazioni-menu' ? 'active' : ''}" 
                    onclick="cambiaTabMenu('informazioni-menu')">
                    Informazioni Menu
                </button>
            </div>
            <div class="tabs-content" id="tab-content-menu">
                <!-- Contenuto dinamico -->
            </div>
        </div>
    `;
    
    renderTabMenu();
}

function cambiaTabMenu(tab) {
    tabMenuAttiva = tab;
    
    // Aggiorna UI tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    renderTabMenu();
}

function renderTabMenu() {
    const tabContent = document.getElementById('tab-content-menu');
    
    if (tabMenuAttiva === 'menu-completo') {
        renderMenuCompleto(tabContent);
    } else if (tabMenuAttiva === 'informazioni-menu') {
        renderInformazioniMenu(tabContent);
    }
}

function renderMenuCompleto(container) {
    const categorie = [...new Set(menuPiatti.map(p => p.categoria))];
    
    container.innerHTML = `
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Menu Completo</h3>
                <button class="btn btn-primary" onclick="modalPiatto.open()">+ Aggiungi Piatto</button>
            </div>
            <div class="card-body">
                ${categorie.map(cat => `
                    <div style="margin-bottom: 2rem;">
                        <h3 style="margin-bottom: 1rem; color: var(--color-accent); font-size: 1.2rem;">${cat}</h3>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Piatto</th>
                                        <th>Descrizione</th>
                                        <th>Prezzo</th>
                                        <th>Disponibilità</th>
                                        <th>Azioni</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${menuPiatti.filter(p => p.categoria === cat).map(p => `
                                        <tr onclick="apriDettagliPiatto(${p.id}, event)" style="cursor: pointer;">
                                            <td><strong>${p.nome}</strong></td>
                                            <td>${p.descrizione || '-'}</td>
                                            <td>€${p.prezzo.toFixed(2)}</td>
                                            <td>
                                                <span class="badge ${p.disponibile ? 'badge-success' : 'badge-error'}">
                                                    ${p.disponibile ? 'Disponibile' : 'Non Disponibile'}
                                                </span>
                                            </td>
                                            <td class="table-actions" onclick="event.stopPropagation()">
                                                <button class="btn btn-sm btn-secondary" onclick="toggleDisponibilita(${p.id})">Non Disponibile</button>
                                                <button class="btn btn-sm btn-secondary" onclick="eliminaPiatto(${p.id})">Elimina</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderInformazioniMenu(container) {
    container.innerHTML = `
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Informazioni Generali Menu</h3>
            </div>
            <div class="card-body">
                <form id="form-info-menu">
                    <div class="form-group">
                        <label class="form-label">Note Generali</label>
                        <textarea class="form-textarea" id="note-generali" rows="4" placeholder="Informazioni generali sul menu...">${informazioniMenu.noteGenerali}</textarea>
                        <p style="font-size: 0.85rem; color: var(--color-text-secondary); margin-top: 4px;">
                            Queste note appariranno nella visualizzazione utente del menu
                        </p>
                    </div>
                </form>
                
                <div style="margin-top: 16px; text-align: right;">
                    <button class="btn btn-primary" onclick="salvaInformazioniMenu()">Salva Note Generali</button>
                </div>
            </div>
        </div>

        <div class="card" style="margin-top: 20px;">
            <div class="card-header">
                <h3 class="card-title">Allergeni Comuni</h3>
                <button class="btn btn-primary" onclick="aggiungiAllergene()">+ Aggiungi Allergene</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome Allergene</th>
                                <th>Descrizione</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${informazioniMenu.allergeniComuni.length > 0 ? informazioniMenu.allergeniComuni.map((a, idx) => `
                                <tr>
                                    <td><strong>${a.nome}</strong></td>
                                    <td>${a.descrizione}</td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="modificaAllergene(${idx})">Modifica</button>
                                        <button class="btn btn-sm btn-secondary" onclick="eliminaAllergene(${idx})">Elimina</button>
                                    </td>
                                </tr>
                            `).join('') : '<tr><td colspan="3" style="text-align: center; padding: 40px; color: #999;">Nessun allergene configurato</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="card" style="margin-top: 20px;">
            <div class="card-header">
                <h3 class="card-title">Avvisi Speciali</h3>
                <button class="btn btn-primary" onclick="aggiungiAvviso()">+ Aggiungi Avviso</button>
            </div>
            <div class="card-body">
                ${informazioniMenu.avvisiSpeciali.length > 0 ? `
                    <ul style="list-style: none; padding: 0; margin: 0;">
                        ${informazioniMenu.avvisiSpeciali.map((avviso, idx) => `
                            <li style="display: flex; align-items: center; gap: 12px; padding: 12px; background: #f9f9f9; border-radius: 8px; margin-bottom: 8px;">
                                <span style="flex: 1;">${avviso}</span>
                                <button class="btn btn-sm btn-secondary" onclick="modificaAvviso(${idx})">Modifica</button>
                                <button class="btn btn-sm btn-secondary" onclick="eliminaAvviso(${idx})">Elimina</button>
                            </li>
                        `).join('')}
                    </ul>
                ` : '<p style="text-align: center; padding: 40px; color: #999; margin: 0;">Nessun avviso configurato</p>'}
            </div>
        </div>
    `;
}

// Funzioni per gestire le informazioni del menu
function salvaInformazioniMenu() {
    informazioniMenu.noteGenerali = document.getElementById('note-generali').value;
    Toast.show('Informazioni menu salvate!', 'success');
}

function aggiungiAllergene() {
    // Reset form
    document.getElementById('allergene-index').value = '-1';
    document.getElementById('allergene-nome').value = '';
    document.getElementById('allergene-descrizione').value = '';
    document.getElementById('titolo-modal-allergene').textContent = 'Aggiungi Allergene';
    
    modalAllergene.open();
}

function modificaAllergene(idx) {
    const allergene = informazioniMenu.allergeniComuni[idx];
    
    // Popola form
    document.getElementById('allergene-index').value = idx;
    document.getElementById('allergene-nome').value = allergene.nome;
    document.getElementById('allergene-descrizione').value = allergene.descrizione;
    document.getElementById('titolo-modal-allergene').textContent = 'Modifica Allergene';
    
    modalAllergene.open();
}

function salvaAllergene() {
    const nome = document.getElementById('allergene-nome').value.trim();
    const descrizione = document.getElementById('allergene-descrizione').value.trim();
    const index = parseInt(document.getElementById('allergene-index').value);
    
    if (!nome || !descrizione) {
        Toast.show('Compila tutti i campi', 'warning');
        return;
    }
    
    if (index === -1) {
        // Aggiungi nuovo
        informazioniMenu.allergeniComuni.push({ nome, descrizione });
        Toast.show('Allergene aggiunto!', 'success');
    } else {
        // Modifica esistente
        informazioniMenu.allergeniComuni[index] = { nome, descrizione };
        Toast.show('Allergene modificato!', 'success');
    }
    
    modalAllergene.close();
    renderTabMenu();
}

function eliminaAllergene(idx) {
    if (confirm('Sei sicuro di voler eliminare questo allergene?')) {
        informazioniMenu.allergeniComuni.splice(idx, 1);
        renderTabMenu();
        Toast.show('Allergene eliminato!', 'info');
    }
}

function aggiungiAvviso() {
    // Reset form
    document.getElementById('avviso-index').value = '-1';
    document.getElementById('avviso-testo').value = '';
    document.getElementById('titolo-modal-avviso').textContent = 'Aggiungi Avviso';
    
    modalAvviso.open();
}

function modificaAvviso(idx) {
    const avviso = informazioniMenu.avvisiSpeciali[idx];
    
    // Popola form
    document.getElementById('avviso-index').value = idx;
    document.getElementById('avviso-testo').value = avviso;
    document.getElementById('titolo-modal-avviso').textContent = 'Modifica Avviso';
    
    modalAvviso.open();
}

function salvaAvviso() {
    const testo = document.getElementById('avviso-testo').value.trim();
    const index = parseInt(document.getElementById('avviso-index').value);
    
    if (!testo) {
        Toast.show('Inserisci il testo dell\'avviso', 'warning');
        return;
    }
    
    if (index === -1) {
        // Aggiungi nuovo
        informazioniMenu.avvisiSpeciali.push(testo);
        Toast.show('Avviso aggiunto!', 'success');
    } else {
        // Modifica esistente
        informazioniMenu.avvisiSpeciali[index] = testo;
        Toast.show('Avviso modificato!', 'success');
    }
    
    modalAvviso.close();
    renderTabMenu();
}

function eliminaAvviso(idx) {
    if (confirm('Sei sicuro di voler eliminare questo avviso?')) {
        informazioniMenu.avvisiSpeciali.splice(idx, 1);
        renderTabMenu();
        Toast.show('Avviso eliminato!', 'info');
    }
}

function salvaPiatto() {
    const form = document.getElementById('form-piatto');
    const formData = new FormData(form);
    
    const nuovoPiatto = {
        id: menuPiatti.length + 1,
        nome: formData.get('nome'),
        categoria: formData.get('categoria'),
        prezzo: parseFloat(formData.get('prezzo')),
        descrizione: formData.get('descrizione'),
        disponibile: true,
        foto: null
    };
    
    // Gestione foto per nuovo piatto
    const inputFoto = document.getElementById('input-foto-nuovo-piatto');
    if (inputFoto.files && inputFoto.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            nuovoPiatto.foto = e.target.result;
            menuPiatti.push(nuovoPiatto);
            modalPiatto.close();
            form.reset();
            // Reset anche preview foto
            const preview = document.getElementById('preview-foto-nuovo-piatto');
            preview.innerHTML = '<span style="color: #999; font-size: 0.85rem; text-align: center; padding: 8px;">Nessuna foto</span>';
            inputFoto.value = '';
            renderMenu();
            Toast.show('Piatto aggiunto al menu!', 'success');
        };
        reader.readAsDataURL(inputFoto.files[0]);
    } else {
        // Nessuna foto, salva direttamente
        menuPiatti.push(nuovoPiatto);
        modalPiatto.close();
        form.reset();
        renderMenu();
        Toast.show('Piatto aggiunto al menu!', 'success');
    }
}

function toggleDisponibilita(id) {
    const piatto = menuPiatti.find(p => p.id === id);
    if (piatto) {
        piatto.disponibile = !piatto.disponibile;
        renderMenu();
        Toast.show(`${piatto.nome} ${piatto.disponibile ? 'disponibile' : 'non disponibile'}`, 'info');
    }
}

function eliminaPiatto(id) {
    menuPiatti = menuPiatti.filter(p => p.id !== id);
    renderMenu();
    Toast.show('Piatto rimosso dal menu', 'info');
}

// Funzione per aprire il modal con i dettagli del piatto
function apriDettagliPiatto(id, event) {
    // Previeni la propagazione del click
    if (event) {
        event.stopPropagation();
    }
    
    const piatto = menuPiatti.find(p => p.id === id);
    if (!piatto) return;
    
    // Popola il form con i dati del piatto
    document.getElementById('dettaglio-piatto-id').value = piatto.id;
    document.getElementById('dettaglio-piatto-nome').value = piatto.nome;
    document.getElementById('dettaglio-piatto-categoria').value = piatto.categoria;
    document.getElementById('dettaglio-piatto-prezzo').value = piatto.prezzo;
    document.getElementById('dettaglio-piatto-descrizione').value = piatto.descrizione || '';
    document.getElementById('dettaglio-piatto-disponibile').checked = piatto.disponibile;
    
    // Aggiorna label disponibilità
    aggiornaLabelDisponibilita();
    
    // Mostra preview foto se presente
    const preview = document.getElementById('preview-foto-piatto');
    if (piatto.foto) {
        preview.innerHTML = `<img src="${piatto.foto}" style="width: 100%; height: 100%; object-fit: cover;">`;
    } else {
        preview.innerHTML = '<span style="color: #999; font-size: 0.85rem; text-align: center; padding: 8px;">Nessuna foto</span>';
    }
    
    modalDettaglioPiatto.open();
}

// Funzione per preview della foto (modal dettaglio)
function previewFotoPiatto(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('preview-foto-piatto');
            preview.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;">`;
        };
        reader.readAsDataURL(file);
    }
}

// Funzione per rimuovere la foto (modal dettaglio)
function rimuoviFotoPiatto() {
    document.getElementById('input-foto-piatto').value = '';
    const preview = document.getElementById('preview-foto-piatto');
    preview.innerHTML = '<span style="color: #999; font-size: 0.85rem; text-align: center; padding: 8px;">Nessuna foto</span>';
}

// Funzione per preview della foto (modal nuovo piatto)
function previewFotoNuovoPiatto(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('preview-foto-nuovo-piatto');
            preview.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;">`;
        };
        reader.readAsDataURL(file);
    }
}

// Funzione per rimuovere la foto (modal nuovo piatto)
function rimuoviFotoNuovoPiatto() {
    document.getElementById('input-foto-nuovo-piatto').value = '';
    const preview = document.getElementById('preview-foto-nuovo-piatto');
    preview.innerHTML = '<span style="color: #999; font-size: 0.85rem; text-align: center; padding: 8px;">Nessuna foto</span>';
}

// Funzione per salvare le modifiche al piatto
function salvaDettagliPiatto() {
    const id = parseInt(document.getElementById('dettaglio-piatto-id').value);
    const piatto = menuPiatti.find(p => p.id === id);
    
    if (!piatto) return;
    
    // Aggiorna i dati del piatto
    piatto.nome = document.getElementById('dettaglio-piatto-nome').value;
    piatto.categoria = document.getElementById('dettaglio-piatto-categoria').value;
    piatto.prezzo = parseFloat(document.getElementById('dettaglio-piatto-prezzo').value);
    piatto.descrizione = document.getElementById('dettaglio-piatto-descrizione').value;
    piatto.disponibile = document.getElementById('dettaglio-piatto-disponibile').checked;
    
    // Gestione foto
    const inputFoto = document.getElementById('input-foto-piatto');
    if (inputFoto.files && inputFoto.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            piatto.foto = e.target.result;
            modalDettaglioPiatto.close();
            renderMenu();
            Toast.show('Piatto aggiornato con successo!', 'success');
        };
        reader.readAsDataURL(inputFoto.files[0]);
    } else {
        // Se non c'è una nuova foto, controlla se è stata rimossa
        const preview = document.getElementById('preview-foto-piatto');
        if (preview.querySelector('span')) {
            piatto.foto = null;
        }
        modalDettaglioPiatto.close();
        renderMenu();
        Toast.show('Piatto aggiornato con successo!', 'success');
    }
}

// Aggiorna label disponibilità quando cambia lo switch
document.addEventListener('DOMContentLoaded', function() {
    const switchDisponibile = document.getElementById('dettaglio-piatto-disponibile');
    if (switchDisponibile) {
        switchDisponibile.addEventListener('change', aggiornaLabelDisponibilita);
    }
});

function aggiornaLabelDisponibilita() {
    const isDisponibile = document.getElementById('dettaglio-piatto-disponibile').checked;
    const label = document.getElementById('dettaglio-piatto-disponibile-label');
    if (label) {
        label.textContent = isDisponibile ? 'Disponibile' : 'Non Disponibile';
        label.style.color = isDisponibile ? 'var(--color-success)' : 'var(--color-error)';
    }
}

// MODULO: Gestione Ordini
function renderOrdini() {
    const contentArea = document.getElementById('content-area');
    
    const ordiniOggi = ordini.length;
    const totaleIncassi = ordini.reduce((sum, o) => sum + o.totale, 0);
    const ordiniAttivi = ordini.filter(o => o.stato !== 'Completato').length;
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Ordini Oggi</div>
                <div class="stat-value">${ordiniOggi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Totale Incassi</div>
                <div class="stat-value">€${totaleIncassi.toFixed(2)}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Ordini Attivi</div>
                <div class="stat-value">${ordiniAttivi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Scontrino Medio</div>
                <div class="stat-value">€${(totaleIncassi / ordiniOggi).toFixed(2)}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Ordini in Corso</h3>
                <button class="btn btn-primary" onclick="apriNuovoOrdine()">+ Nuovo Ordine</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Tavolo</th>
                                <th>Ora</th>
                                <th>Totale</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${ordini.map(o => `
                                <tr onclick="apriDettaglioOrdine(${o.id})" style="cursor: pointer;">
                                    <td>#${o.id}</td>
                                    <td>Tavolo ${o.tavolo}</td>
                                    <td>${o.ora}</td>
                                    <td>€${o.totale.toFixed(2)}</td>
                                    <td>
                                        <span class="badge ${
                                            o.stato === 'Completato' ? 'badge-success' :
                                            o.stato === 'Servito' ? 'badge-info' :
                                            o.stato === 'In Cucina' ? 'badge-warning' :
                                            'badge-error'
                                        }">${o.stato}</span>
                                    </td>
                                    <td class="table-actions" onclick="event.stopPropagation()">
                                        ${o.stato !== 'Completato' ? `<button class="btn btn-sm btn-success" onclick="avanzaStatoOrdine(${o.id})">Avanza</button>` : ''}
                                        <button class="btn btn-sm btn-secondary" onclick="eliminaOrdine(${o.id})">Elimina</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

// Funzione per aprire il modal nuovo ordine
function apriNuovoOrdine() {
    carrelloOrdine = [];
    document.getElementById('ordine-tavolo').value = '';
    document.getElementById('ordine-note').value = '';
    
    // Popola le categorie
    popolaCategoriaPiatti('ordine-antipasti', 'Antipasti');
    popolaCategoriaPiatti('ordine-primi', 'Primi');
    popolaCategoriaPiatti('ordine-secondi', 'Secondi');
    popolaCategoriaPiatti('ordine-contorni', 'Contorni');
    popolaCategoriaPiatti('ordine-dessert', 'Dessert');
    popolaCategoriaBevande();
    
    aggiornaRiepilogoOrdine();
    modalOrdine.open();
}

function popolaCategoriaPiatti(containerId, categoria) {
    const container = document.getElementById(containerId);
    const piattiCategoria = menuPiatti.filter(p => p.categoria === categoria && p.disponibile);
    
    if (piattiCategoria.length === 0) {
        container.innerHTML = '<p style="color: var(--color-text-secondary); font-style: italic; margin: 0;">Nessun piatto disponibile</p>';
        return;
    }
    
    container.innerHTML = piattiCategoria.map(piatto => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px; background: white; border-radius: 6px; margin-bottom: 8px; border: 1px solid #e0e0e0;">
            <div style="flex: 1;">
                <strong style="display: block; margin-bottom: 4px;">${piatto.nome}</strong>
                <span style="color: var(--color-accent); font-weight: 600;">€${piatto.prezzo.toFixed(2)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <button type="button" onclick="rimuoviDalCarrello(${piatto.id})" class="btn btn-sm" style="width: 32px; height: 32px; padding: 0; background: #f44336; color: white;">−</button>
                <span id="qty-${piatto.id}" style="min-width: 24px; text-align: center; font-weight: 600;">0</span>
                <button type="button" onclick="aggiungiAlCarrello(${piatto.id}, '${piatto.nome}', ${piatto.prezzo})" class="btn btn-sm btn-primary" style="width: 32px; height: 32px; padding: 0;">+</button>
            </div>
        </div>
    `).join('');
}

function popolaCategoriaBevande() {
    const container = document.getElementById('ordine-bevande');
    
    container.innerHTML = bevande.filter(b => b.disponibile).map(bevanda => `
        <div style="display: flex; align-items: center; justify-content: space-between; padding: 12px; background: white; border-radius: 6px; margin-bottom: 8px; border: 1px solid #e0e0e0;">
            <div style="flex: 1;">
                <strong style="display: block; margin-bottom: 4px;">${bevanda.nome}</strong>
                <span style="color: var(--color-accent); font-weight: 600;">€${bevanda.prezzo.toFixed(2)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
                <button type="button" onclick="rimuoviDalCarrello(${bevanda.id})" class="btn btn-sm" style="width: 32px; height: 32px; padding: 0; background: #f44336; color: white;">−</button>
                <span id="qty-${bevanda.id}" style="min-width: 24px; text-align: center; font-weight: 600;">0</span>
                <button type="button" onclick="aggiungiAlCarrello(${bevanda.id}, '${bevanda.nome}', ${bevanda.prezzo})" class="btn btn-sm btn-primary" style="width: 32px; height: 32px; padding: 0;">+</button>
            </div>
        </div>
    `).join('');
}

function aggiungiAlCarrello(id, nome, prezzo) {
    const itemEsistente = carrelloOrdine.find(item => item.id === id);
    
    if (itemEsistente) {
        itemEsistente.quantita++;
    } else {
        carrelloOrdine.push({ id, nome, prezzo, quantita: 1 });
    }
    
    aggiornaQuantita(id);
    aggiornaRiepilogoOrdine();
}

function rimuoviDalCarrello(id) {
    const itemEsistente = carrelloOrdine.find(item => item.id === id);
    
    if (itemEsistente) {
        itemEsistente.quantita--;
        if (itemEsistente.quantita <= 0) {
            carrelloOrdine = carrelloOrdine.filter(item => item.id !== id);
        }
    }
    
    aggiornaQuantita(id);
    aggiornaRiepilogoOrdine();
}

function aggiornaQuantita(id) {
    const qtyElement = document.getElementById(`qty-${id}`);
    if (qtyElement) {
        const item = carrelloOrdine.find(i => i.id === id);
        qtyElement.textContent = item ? item.quantita : 0;
    }
}

function aggiornaRiepilogoOrdine() {
    const riepilogoContainer = document.getElementById('riepilogo-ordine');
    const totaleElement = document.getElementById('totale-ordine');
    
    if (carrelloOrdine.length === 0) {
        riepilogoContainer.innerHTML = '<p style="color: var(--color-text-secondary); margin: 0;">Nessun piatto selezionato</p>';
        totaleElement.textContent = '€0.00';
        return;
    }
    
    const totale = carrelloOrdine.reduce((sum, item) => sum + (item.prezzo * item.quantita), 0);
    
    riepilogoContainer.innerHTML = carrelloOrdine.map(item => `
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid #dee2e6;">
            <span><strong>${item.quantita}x</strong> ${item.nome}</span>
            <span style="color: var(--color-accent); font-weight: 600;">€${(item.prezzo * item.quantita).toFixed(2)}</span>
        </div>
    `).join('');
    
    totaleElement.textContent = `€${totale.toFixed(2)}`;
}

function salvaOrdine() {
    const tavolo = document.getElementById('ordine-tavolo').value;
    const note = document.getElementById('ordine-note').value;
    
    if (!tavolo) {
        Toast.show('Seleziona un tavolo!', 'error');
        return;
    }
    
    if (carrelloOrdine.length === 0) {
        Toast.show('Aggiungi almeno un piatto all\'ordine!', 'error');
        return;
    }
    
    const totale = carrelloOrdine.reduce((sum, item) => sum + (item.prezzo * item.quantita), 0);
    
    const nuovoOrdine = {
        id: ordini.length + 1,
        tavolo: tavolo,
        data: new Date().toISOString().split('T')[0],
        ora: new Date().toTimeString().substr(0, 5),
        totale: totale,
        stato: 'In Attesa',
        piatti: carrelloOrdine.map(item => ({
            nome: item.nome,
            quantita: item.quantita,
            prezzo: item.prezzo
        })),
        note: note || ''
    };
    
    ordini.push(nuovoOrdine);
    modalOrdine.close();
    carrelloOrdine = [];
    renderOrdini();
    Toast.show('Ordine creato con successo!', 'success');
}

function avanzaStatoOrdine(id) {
    const ordine = ordini.find(o => o.id === id);
    if (ordine) {
        const stati = ['In Attesa', 'In Cucina', 'Servito', 'Completato'];
        const currentIndex = stati.indexOf(ordine.stato);
        if (currentIndex < stati.length - 1) {
            ordine.stato = stati[currentIndex + 1];
            renderOrdini();
            Toast.show(`Ordine aggiornato: ${ordine.stato}`, 'success');
        }
    }
}

function eliminaOrdine(id) {
    ordini = ordini.filter(o => o.id !== id);
    renderOrdini();
    Toast.show('Ordine eliminato', 'info');
}

function apriDettaglioOrdine(id) {
    const ordine = ordini.find(o => o.id === id);
    if (!ordine) return;
    
    const dettaglioContent = document.getElementById('dettaglio-ordine-content');
    
    dettaglioContent.innerHTML = `
        <div style="margin-bottom: 24px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-bottom: 16px;">
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Ordine</label>
                    <strong style="font-size: 1.1rem;">#${ordine.id}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Tavolo</label>
                    <strong style="font-size: 1.1rem;">Tavolo ${ordine.tavolo}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Ora</label>
                    <strong>${ordine.ora}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Stato</label>
                    <span class="badge ${
                        ordine.stato === 'Completato' ? 'badge-success' :
                        ordine.stato === 'Servito' ? 'badge-info' :
                        ordine.stato === 'In Cucina' ? 'badge-warning' :
                        'badge-error'
                    }">${ordine.stato}</span>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Totale</label>
                    <strong style="font-size: 1.2rem; color: var(--color-accent);">€${ordine.totale.toFixed(2)}</strong>
                </div>
            </div>
        </div>

        <div style="border-top: 2px solid var(--color-border); padding-top: 20px; margin-bottom: 20px;">
            <h4 style="margin: 0 0 16px 0; font-size: 1rem;">Piatti Ordinati</h4>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Piatto</th>
                            <th style="text-align: center;">Quantità</th>
                            <th style="text-align: right;">Prezzo</th>
                            <th style="text-align: right;">Subtotale</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ordine.piatti.map(p => `
                            <tr>
                                <td><strong>${p.nome}</strong></td>
                                <td style="text-align: center;">${p.quantita}</td>
                                <td style="text-align: right;">€${p.prezzo.toFixed(2)}</td>
                                <td style="text-align: right;"><strong>€${(p.quantita * p.prezzo).toFixed(2)}</strong></td>
                            </tr>
                        `).join('')}
                        <tr style="border-top: 2px solid var(--color-border); font-weight: bold; background: #f9f9f9;">
                            <td colspan="3" style="text-align: right; padding: 12px;">TOTALE:</td>
                            <td style="text-align: right; font-size: 1.1rem; color: var(--color-accent);">€${ordine.totale.toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        ${ordine.note ? `
            <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 12px; border-radius: 4px;">
                <strong style="display: block; margin-bottom: 4px; color: #856404;">📝 Note:</strong>
                <p style="margin: 0; color: #856404;">${ordine.note}</p>
            </div>
        ` : ''}
    `;
    
    modalDettaglioOrdine.open();
}

// MODULO: Programma Fedeltà
function renderFedelta(activeTab = 'clienti-fedelta') {
    const contentArea = document.getElementById('content-area');
    
    const totaleClienti = clientiFedelta.length;
    const totalePunti = clientiFedelta.reduce((sum, c) => sum + c.punti, 0);
    const clientiAttivi = clientiFedelta.filter(c => c.punti > 100).length;
    const mediaVisiteCliente = Math.round(clientiFedelta.reduce((sum, c) => sum + c.visite, 0) / totaleClienti);
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Clienti Iscritti</div>
                <div class="stat-value">${totaleClienti}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Punti in Circolazione</div>
                <div class="stat-value">${totalePunti}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Clienti Attivi</div>
                <div class="stat-value">${clientiAttivi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Visite Medie</div>
                <div class="stat-value">${mediaVisiteCliente}</div>
            </div>
        </div>

        <!-- Tabs per Programma Fedeltà -->
        <div class="tabs-container" style="margin-top: 24px;">
            <div class="tabs">
                <button class="tab-btn ${activeTab === 'clienti-fedelta' ? 'active' : ''}" data-tab="clienti-fedelta">Clienti</button>
                <button class="tab-btn ${activeTab === 'premi-fedelta' ? 'active' : ''}" data-tab="premi-fedelta">Catalogo Premi</button>
                <button class="tab-btn ${activeTab === 'livelli-fedelta' ? 'active' : ''}" data-tab="livelli-fedelta">Livelli & Vantaggi</button>
            </div>
        </div>

        <div class="tab-content-container">
            <!-- Tab Clienti -->
            <div id="clienti-fedelta" class="tab-content ${activeTab === 'clienti-fedelta' ? 'active' : ''}">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Clienti Fidelizzati</h3>
                        <button class="btn btn-primary" onclick="apriNuovoCliente()">+ Nuovo Cliente</button>
                    </div>
                    <div class="card-body">
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Cliente</th>
                                        <th>Contatti</th>
                                        <th>Punti</th>
                                        <th>Livello</th>
                                        <th>Visite</th>
                                        <th>Ultima Visita</th>
                                        <th>Azioni</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${clientiFedelta.map(c => `
                                        <tr onclick="apriDettaglioCliente(${c.id})" style="cursor: pointer;">
                                            <td>
                                                <strong>${c.nome}</strong>
                                                <small style="display: block; color: var(--color-text-secondary);">Iscritto dal ${formatDate(c.dataIscrizione)}</small>
                                            </td>
                                            <td>
                                                <div>${c.email}</div>
                                                <small style="color: var(--color-text-secondary);">${c.telefono}</small>
                                            </td>
                                            <td><strong style="color: var(--color-accent);">${c.punti} pts</strong></td>
                                            <td>
                                                <span class="badge ${getBadgeClassLivello(c.livello)}">${c.livello}</span>
                                            </td>
                                            <td>${c.visite}</td>
                                            <td>${formatDate(c.ultimaVisita)}</td>
                                            <td class="table-actions" onclick="event.stopPropagation()">
                                                <button class="btn btn-sm btn-primary" onclick="aggiungiPunti(${c.id})">+ Punti</button>
                                                <button class="btn btn-sm btn-secondary" onclick="riscattaPremio(${c.id})">Riscatta</button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tab Premi -->
            <div id="premi-fedelta" class="tab-content ${activeTab === 'premi-fedelta' ? 'active' : ''}">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Catalogo Premi</h3>
                        <button class="btn btn-primary" onclick="apriNuovoPremio()">+ Nuovo Premio</button>
                    </div>
                    <div class="card-body">
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">
                            ${premiFedelta.map(p => `
                                <div class="premio-card" style="background: ${p.disponibile ? 'white' : '#f5f5f5'}; border: 2px solid ${p.disponibile ? 'var(--color-border)' : '#d0d0d0'}; border-radius: 12px; padding: 20px; position: relative; ${p.disponibile ? '' : 'opacity: 0.6;'}">
                                    <div style="position: absolute; top: 12px; right: 12px;">
                                        <span class="badge ${p.categoria === 'Speciale' ? 'badge-success' : p.categoria === 'Sconto' ? 'badge-warning' : 'badge-info'}">${p.categoria}</span>
                                    </div>
                                    <h4 style="margin: 0 0 8px 0; font-size: 1.2rem; color: ${p.disponibile ? 'var(--color-primary)' : '#999'};">${p.nome}</h4>
                                    <p style="color: ${p.disponibile ? 'var(--color-text-secondary)' : '#aaa'}; margin: 0 0 16px 0; font-size: 0.9rem;">${p.descrizione}</p>
                                    <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 16px; border-top: 2px solid ${p.disponibile ? 'var(--color-border)' : '#e0e0e0'};">
                                        <div>
                                            <div style="font-size: 0.85rem; color: ${p.disponibile ? 'var(--color-text-secondary)' : '#aaa'};">Punti richiesti</div>
                                            <strong style="font-size: 1.5rem; color: ${p.disponibile ? 'var(--color-accent)' : '#999'};">${p.puntiRichiesti}</strong>
                                        </div>
                                        <button class="btn btn-sm btn-secondary" onclick="modificaPremio(${p.id})">Modifica</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tab Livelli -->
            <div id="livelli-fedelta" class="tab-content ${activeTab === 'livelli-fedelta' ? 'active' : ''}">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Livelli Fedeltà & Vantaggi</h3>
                        <button class="btn btn-primary" onclick="apriNuovoLivello()">+ Nuovo Livello</button>
                    </div>
                    <div class="card-body">
                        <div style="display: grid; gap: 16px;">
                            ${livelliFedelta.map(livello => `
                                <div style="background: white; border-left: 4px solid ${livello.colore}; border-radius: 8px; padding: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
                                        <div style="display: flex; align-items: center; gap: 12px;">
                                            <div style="width: 12px; height: 12px; border-radius: 50%; background: ${livello.colore};"></div>
                                            <h4 style="margin: 0; font-size: 1.3rem; color: var(--color-primary);">${livello.nome}</h4>
                                            <span style="background: #f0f0f0; padding: 4px 12px; border-radius: 12px; font-size: 0.9rem; color: var(--color-text-secondary);">
                                                ${livello.puntiMin} - ${livello.puntiMax === 9999 ? '∞' : livello.puntiMax} punti
                                            </span>
                                        </div>
                                        <button class="btn btn-sm btn-secondary" onclick="modificaLivello(${livello.id})">Modifica</button>
                                    </div>
                                    <div style="padding-left: 24px;">
                                        <p style="margin: 0 0 8px 0; font-size: 0.9rem; font-weight: 600; color: var(--color-text-secondary);">Vantaggi:</p>
                                        <ul style="margin: 0; padding-left: 20px; color: var(--color-text);">
                                            ${livello.vantaggi.map(v => `<li style="margin-bottom: 4px;">${v}</li>`).join('')}
                                        </ul>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Attiva i tab
    setupTabs();
}

function getBadgeClassLivello(livello) {
    switch(livello) {
        case 'Platinum': return 'badge-success';
        case 'Gold': return 'badge-warning';
        case 'Silver': return 'badge-info';
        case 'Bronze': return 'badge-error';
        default: return 'badge-secondary';
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Rimuovi active da tutti
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Aggiungi active al tab selezionato
            button.classList.add('active');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

function aggiungiPunti(id) {
    const cliente = clientiFedelta.find(c => c.id === id);
    if (cliente) {
        cliente.punti += 10;
        cliente.visite += 1;
        cliente.ultimaVisita = new Date().toISOString().split('T')[0];
        
        // Update level based on points
        if (cliente.punti >= 400) cliente.livello = 'Platinum';
        else if (cliente.punti >= 200) cliente.livello = 'Gold';
        else if (cliente.punti >= 100) cliente.livello = 'Silver';
        else cliente.livello = 'Bronze';
        
        renderFedelta();
        Toast.show(`10 punti aggiunti a ${cliente.nome}`, 'success');
    }
}

function apriDettaglioCliente(id) {
    const cliente = clientiFedelta.find(c => c.id === id);
    if (!cliente) return;
    
    document.getElementById('titolo-dettaglio-cliente').textContent = `Dettagli Cliente: ${cliente.nome}`;
    document.getElementById('dettaglio-cliente-content').innerHTML = `
        <div style="display: grid; gap: 20px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Nome Completo</label>
                    <strong>${cliente.nome}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Livello</label>
                    <span class="badge ${getBadgeClassLivello(cliente.livello)}">${cliente.livello}</span>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Email</label>
                    <strong>${cliente.email}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Telefono</label>
                    <strong>${cliente.telefono}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Punti Accumulati</label>
                    <strong style="font-size: 1.5rem; color: var(--color-accent);">${cliente.punti}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Visite Totali</label>
                    <strong style="font-size: 1.5rem;">${cliente.visite}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Data Iscrizione</label>
                    <strong>${formatDate(cliente.dataIscrizione)}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Ultima Visita</label>
                    <strong>${formatDate(cliente.ultimaVisita)}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Totale Speso</label>
                    <strong style="font-size: 1.3rem; color: var(--color-success);">€${cliente.totalSpeso.toFixed(2)}</strong>
                </div>
                <div>
                    <label style="font-size: 0.85rem; color: var(--color-text-secondary); display: block; margin-bottom: 4px;">Spesa Media</label>
                    <strong>€${(cliente.totalSpeso / cliente.visite).toFixed(2)}</strong>
                </div>
            </div>
            
            <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; border-left: 4px solid var(--color-accent);">
                <h4 style="margin: 0 0 12px 0; font-size: 1rem;">Premi Disponibili</h4>
                <div style="display: grid; gap: 8px;">
                    ${premiFedelta.filter(p => p.puntiRichiesti <= cliente.punti).map(p => `
                        <div style="display: flex; justify-content: space-between; align-items: center; background: white; padding: 12px; border-radius: 6px;">
                            <div>
                                <strong>${p.nome}</strong>
                                <span style="margin-left: 8px; color: var(--color-text-secondary); font-size: 0.9rem;">${p.puntiRichiesti} pts</span>
                            </div>
                            <span class="badge ${p.categoria === 'Speciale' ? 'badge-success' : 'badge-info'}">${p.categoria}</span>
                        </div>
                    `).join('') || '<p style="color: var(--color-text-secondary); margin: 0;">Nessun premio disponibile al momento</p>'}
                </div>
            </div>
        </div>
    `;
    modalDettaglioCliente.open();
}

function riscattaPremio(clienteId) {
    const cliente = clientiFedelta.find(c => c.id === clienteId);
    if (!cliente) return;
    
    const premiDisponibili = premiFedelta.filter(p => p.puntiRichiesti <= cliente.punti && p.disponibile);
    
    if (premiDisponibili.length === 0) {
        Toast.show('Nessun premio disponibile per questo cliente', 'error');
        return;
    }
    
    window.currentClienteRiscatto = clienteId; // Salva per confermaRiscatto
    
    document.getElementById('titolo-riscatta-premio').textContent = `Riscatta Premio - ${cliente.nome}`;
    document.getElementById('riscatta-premio-content').innerHTML = `
        <div style="margin-bottom: 16px; padding: 12px; background: #e3f2fd; border-radius: 6px;">
            <strong>Punti disponibili:</strong> <span style="font-size: 1.2rem; color: var(--color-accent);">${cliente.punti}</span>
        </div>
        
        <div style="display: grid; gap: 12px;">
            ${premiDisponibili.map(p => `
                <div onclick="confermaRiscatto(${p.id}, ${p.puntiRichiesti})" style="cursor: pointer; background: white; border: 2px solid var(--color-border); border-radius: 8px; padding: 16px; transition: all 0.2s;" onmouseover="this.style.borderColor='var(--color-accent)'" onmouseout="this.style.borderColor='var(--color-border)'">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <strong style="font-size: 1.1rem;">${p.nome}</strong>
                        <span class="badge ${p.categoria === 'Speciale' ? 'badge-success' : p.categoria === 'Sconto' ? 'badge-warning' : 'badge-info'}">${p.categoria}</span>
                    </div>
                    <p style="color: var(--color-text-secondary); margin: 0 0 12px 0; font-size: 0.9rem;">${p.descrizione}</p>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--color-accent); font-weight: 600;">${p.puntiRichiesti} punti</span>
                        <span style="font-size: 0.85rem; color: var(--color-text-secondary);">Rimangono: ${cliente.punti - p.puntiRichiesti} pts</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    modalRiscattaPremio.open();
}

function confermaRiscatto(premioId, puntiRichiesti) {
    const clienteId = window.currentClienteRiscatto;
    const cliente = clientiFedelta.find(c => c.id === clienteId);
    const premio = premiFedelta.find(p => p.id === premioId);
    
    if (cliente && premio) {
        cliente.punti -= puntiRichiesti;
        
        // Update level based on new points
        if (cliente.punti >= 400) cliente.livello = 'Platinum';
        else if (cliente.punti >= 200) cliente.livello = 'Gold';
        else if (cliente.punti >= 100) cliente.livello = 'Silver';
        else cliente.livello = 'Bronze';
        
        modalRiscattaPremio.close();
        renderFedelta();
        Toast.show(`${premio.nome} riscattato con successo!`, 'success');
    }
}

function apriNuovoCliente() {
    document.getElementById('form-nuovo-cliente').reset();
    modalNuovoCliente.open();
}

function salvaCliente() {
    const form = document.getElementById('form-nuovo-cliente');
    const formData = new FormData(form);
    
    const nuovoCliente = {
        id: clientiFedelta.length + 1,
        nome: formData.get('nome'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        punti: 0,
        livello: 'Bronze',
        visite: 0,
        dataIscrizione: new Date().toISOString().split('T')[0],
        ultimaVisita: new Date().toISOString().split('T')[0],
        totalSpeso: 0
    };
    
    clientiFedelta.push(nuovoCliente);
    modalNuovoCliente.close();
    renderFedelta();
    Toast.show(`Cliente ${nuovoCliente.nome} registrato con successo!`, 'success');
}

function apriNuovoPremio() {
    document.getElementById('form-nuovo-premio').reset();
    modalNuovoPremio.open();
}

function salvaPremio() {
    const form = document.getElementById('form-nuovo-premio');
    const formData = new FormData(form);
    
    const nuovoPremio = {
        id: premiFedelta.length + 1,
        nome: formData.get('nome'),
        descrizione: formData.get('descrizione'),
        puntiRichiesti: parseInt(formData.get('puntiRichiesti')),
        categoria: formData.get('categoria'),
        disponibile: true
    };
    
    premiFedelta.push(nuovoPremio);
    modalNuovoPremio.close();
    renderFedelta();
    Toast.show(`Premio "${nuovoPremio.nome}" creato con successo!`, 'success');
}

function modificaPremio(id) {
    const premio = premiFedelta.find(p => p.id === id);
    if (!premio) return;
    
    window.currentPremioId = id;
    document.getElementById('titolo-modifica-premio').textContent = `Modifica Premio: ${premio.nome}`;
    document.getElementById('premio-id').value = id;
    document.getElementById('premio-nome').value = premio.nome;
    document.getElementById('premio-descrizione').value = premio.descrizione;
    document.getElementById('premio-punti').value = premio.puntiRichiesti;
    document.getElementById('premio-categoria').value = premio.categoria;
    document.getElementById('premio-disponibile').checked = premio.disponibile;
    
    modalModificaPremio.open();
}

function aggiornaPremio() {
    const id = window.currentPremioId;
    const premio = premiFedelta.find(p => p.id === id);
    
    if (premio) {
        premio.nome = document.getElementById('premio-nome').value;
        premio.descrizione = document.getElementById('premio-descrizione').value;
        premio.puntiRichiesti = parseInt(document.getElementById('premio-punti').value);
        premio.categoria = document.getElementById('premio-categoria').value;
        premio.disponibile = document.getElementById('premio-disponibile').checked;
        
        modalModificaPremio.close();
        renderFedelta('premi-fedelta'); // Mantieni la tab Catalogo Premi
        Toast.show('Premio aggiornato con successo!', 'success');
    }
}

function eliminaPremioModal() {
    const id = window.currentPremioId;
    if (confirm('Sei sicuro di voler eliminare questo premio?')) {
        const index = premiFedelta.findIndex(p => p.id === id);
        if (index > -1) {
            premiFedelta.splice(index, 1);
            modalModificaPremio.close();
            renderFedelta();
            Toast.show('Premio eliminato', 'info');
        }
    }
}

function apriNuovoLivello() {
    document.getElementById('form-nuovo-livello').reset();
    modalNuovoLivello.open();
}

function salvaLivello() {
    const form = document.getElementById('form-nuovo-livello');
    const formData = new FormData(form);
    
    const nuovoLivello = {
        id: livelliFedelta.length + 1,
        nome: formData.get('nome'),
        puntiMin: parseInt(formData.get('puntiMin')),
        puntiMax: parseInt(formData.get('puntiMax')),
        colore: formData.get('colore'),
        vantaggi: formData.get('vantaggi').split('\n').filter(v => v.trim() !== '')
    };
    
    livelliFedelta.push(nuovoLivello);
    modalNuovoLivello.close();
    renderFedelta();
    Toast.show(`Livello "${nuovoLivello.nome}" creato con successo!`, 'success');
}

function modificaLivello(id) {
    const livello = livelliFedelta.find(l => l.id === id);
    if (!livello) return;
    
    window.currentLivelloId = id;
    document.getElementById('titolo-modifica-livello').textContent = `Modifica Livello: ${livello.nome}`;
    document.getElementById('livello-id').value = id;
    document.getElementById('livello-nome').value = livello.nome;
    document.getElementById('livello-punti-min').value = livello.puntiMin;
    document.getElementById('livello-punti-max').value = livello.puntiMax;
    document.getElementById('livello-colore').value = livello.colore;
    document.getElementById('livello-vantaggi').value = livello.vantaggi.join('\n');
    
    modalModificaLivello.open();
}

function aggiornaLivello() {
    const id = window.currentLivelloId;
    const form = document.getElementById('form-modifica-livello');
    const formData = new FormData(form);
    const livello = livelliFedelta.find(l => l.id === id);
    
    if (livello) {
        livello.nome = formData.get('nome');
        livello.puntiMin = parseInt(formData.get('puntiMin'));
        livello.puntiMax = parseInt(formData.get('puntiMax'));
        livello.colore = formData.get('colore');
        livello.vantaggi = formData.get('vantaggi').split('\n').filter(v => v.trim() !== '');
        
        modalModificaLivello.close();
        renderFedelta();
        Toast.show('Livello aggiornato con successo!', 'success');
    }
}

function eliminaLivelloModal() {
    const id = window.currentLivelloId;
    if (confirm('Sei sicuro di voler eliminare questo livello?')) {
        const index = livelliFedelta.findIndex(l => l.id === id);
        if (index > -1) {
            livelliFedelta.splice(index, 1);
            modalModificaLivello.close();
            renderFedelta();
            Toast.show('Livello eliminato', 'info');
        }
    }
}

// MODULO: Gestione Personale
function renderPersonale() {
    const contentArea = document.getElementById('content-area');
    
    const totalePersonale = personale.length;
    const personaleAttivo = personale.filter(p => p.stato === 'Attivo').length;
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Personale Totale</div>
                <div class="stat-value">${totalePersonale}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">In Servizio</div>
                <div class="stat-value">${personaleAttivo}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Turno Serale</div>
                <div class="stat-value">${personale.filter(p => p.turno === 'Serale').length}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Turno Pranzo</div>
                <div class="stat-value">${personale.filter(p => p.turno === 'Pranzo').length}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Elenco Personale</h3>
                <button class="btn btn-primary" onclick="apriNuovoDipendente()">+ Aggiungi Dipendente</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Ruolo</th>
                                <th>Turno</th>
                                <th>Telefono</th>
                                <th>Email</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${personale.map(p => `
                                <tr>
                                    <td><strong>${p.nome}</strong></td>
                                    <td>${p.ruolo}</td>
                                    <td>${p.turno}</td>
                                    <td>${p.telefono}</td>
                                    <td>${p.email}</td>
                                    <td>
                                        <span class="badge ${p.stato === 'Attivo' ? 'badge-success' : 'badge-warning'}">
                                            ${p.stato}
                                        </span>
                                    </td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="toggleStatoPersonale(${p.id})">Toggle</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function toggleStatoPersonale(id) {
    const dipendente = personale.find(p => p.id === id);
    if (dipendente) {
        dipendente.stato = dipendente.stato === 'Attivo' ? 'Ferie' : 'Attivo';
        renderPersonale();
        Toast.show(`Stato aggiornato: ${dipendente.stato}`, 'info');
    }
}

// MODULO: Controllo Magazzino
function renderMagazzino() {
    const contentArea = document.getElementById('content-area');
    
    const totaleProdotti = magazzino.length;
    const prodottiBassi = magazzino.filter(p => p.statoScorte === 'basso' || p.statoScorte === 'critico').length;
    const categorieMagazzino = [...new Set(magazzino.map(p => p.categoria))].length;
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Prodotti Totali</div>
                <div class="stat-value">${totaleProdotti}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Categorie</div>
                <div class="stat-value">${categorieMagazzino}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Scorte Basse</div>
                <div class="stat-value">${prodottiBassi}</div>
                <div class="stat-change negative">Richiede attenzione</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Fornitori</div>
                <div class="stat-value">${[...new Set(magazzino.map(p => p.fornitore))].length}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Inventario Magazzino</h3>
                <button class="btn btn-primary" onclick="apriNuovoProdotto()">+ Nuovo Prodotto</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Prodotto</th>
                                <th>Categoria</th>
                                <th>Quantità</th>
                                <th>Unità</th>
                                <th>Scadenza</th>
                                <th>Fornitore</th>
                                <th>Stato Scorte</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${magazzino.map(p => `
                                <tr>
                                    <td><strong>${p.prodotto}</strong></td>
                                    <td>${p.categoria}</td>
                                    <td>${p.quantita}</td>
                                    <td>${p.unitaMisura}</td>
                                    <td>${formatDate(p.scadenza)}</td>
                                    <td>${p.fornitore}</td>
                                    <td>
                                        <span class="badge ${
                                            p.statoScorte === 'ok' ? 'badge-success' :
                                            p.statoScorte === 'basso' ? 'badge-warning' :
                                            'badge-error'
                                        }">
                                            ${p.statoScorte === 'ok' ? 'OK' : p.statoScorte === 'basso' ? 'Basso' : 'Critico'}
                                        </span>
                                    </td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="riordina(${p.id})">Riordina</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function riordina(id) {
    const prodotto = magazzino.find(p => p.id === id);
    if (prodotto) {
        prodotto.quantita += 20;
        
        // Ricalcola stato scorte in base alle soglie personalizzate del prodotto
        if (prodotto.quantita <= prodotto.sogliaCritica) {
            prodotto.statoScorte = 'critico';
        } else if (prodotto.quantita <= prodotto.sogliaBassa) {
            prodotto.statoScorte = 'basso';
        } else {
            prodotto.statoScorte = 'ok';
        }
        
        renderMagazzino();
        Toast.show(`${prodotto.prodotto} riordinato con successo - Nuova quantità: ${prodotto.quantita} ${prodotto.unitaMisura}`, 'success');
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// USER VIEW FUNCTIONS
function apriPrenotazioneUtente() {
    const modalBody = document.getElementById('modal-prenotazione-utente-body');
    
    // Genera slot orari basati sulle impostazioni
    const slotsPranzo = generaSlots(impostazioniRistorante.orariApertura.pranzo);
    const slotsCena = generaSlots(impostazioniRistorante.orariApertura.cena);
    
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px;">
            <!-- Sinistra: Form prenotazione -->
            <div>
                <form id="form-prenotazione-pubblico">
                    <div class="form-group">
                        <label class="form-label">Nome e Cognome *</label>
                        <input type="text" name="nome" class="form-input" placeholder="Mario Rossi" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Telefono *</label>
                        <input type="tel" name="telefono" class="form-input" placeholder="+39 333 1234567" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Numero di Persone *</label>
                        <select name="persone" class="form-select" required>
                            <option value="">Seleziona</option>
                            ${[1,2,3,4,5,6,7,8].map(n => `<option value="${n}">${n} ${n === 1 ? 'persona' : 'persone'}</option>`).join('')}
                            <option value="9">9+ persone</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Note Speciali</label>
                        <textarea name="note" class="form-textarea" rows="4" placeholder="Allergie, occasioni speciali, preferenze..."></textarea>
                    </div>
                </form>
            </div>

            <!-- Destra: Selezione data e orario -->
            <div>
                <div class="form-group">
                    <label class="form-label">Seleziona Data *</label>
                    <div id="calendario-container" style="max-width: 380px;">
                        ${renderCalendarioCustom()}
                    </div>
                </div>

                <div class="form-group" style="margin-top: 16px;">
                    <label class="form-label">Servizio</label>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                        ${impostazioniRistorante.orariApertura.pranzo.attivo ? `
                            <button type="button" class="servizio-btn ${slotsPranzo.length > 0 ? '' : 'disabled'}" 
                                onclick="selezionaServizio('pranzo')" id="btn-servizio-pranzo">
                                <div style="font-size: 1.1rem; font-weight: 600;">Pranzo</div>
                                <div style="font-size: 0.85rem; color: #666; margin-top: 6px;">
                                    ${impostazioniRistorante.orariApertura.pranzo.inizio} - ${impostazioniRistorante.orariApertura.pranzo.fine}
                                </div>
                            </button>
                        ` : `
                            <div style="padding: 20px; background: #f5f5f5; border-radius: 8px; text-align: center; color: #999;">
                                Pranzo<br>Non disponibile
                            </div>
                        `}
                        
                        ${impostazioniRistorante.orariApertura.cena.attivo ? `
                            <button type="button" class="servizio-btn ${slotsCena.length > 0 ? '' : 'disabled'}" 
                                onclick="selezionaServizio('cena')" id="btn-servizio-cena">
                                <div style="font-size: 1.1rem; font-weight: 600;">Cena</div>
                                <div style="font-size: 0.85rem; color: #666; margin-top: 6px;">
                                    ${impostazioniRistorante.orariApertura.cena.inizio} - ${impostazioniRistorante.orariApertura.cena.fine}
                                </div>
                            </button>
                        ` : `
                            <div style="padding: 20px; background: #f5f5f5; border-radius: 8px; text-align: center; color: #999;">
                                Cena<br>Non disponibile
                            </div>
                        `}
                    </div>
                </div>

                <div id="slots-container" style="display: none; margin-top: 20px;">
                    <label class="form-label" style="margin-bottom: 12px; display: block;">Scegli Orario *</label>
                    <div id="slots-orari" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; max-height: 300px; overflow-y: auto; padding: 4px;">
                        <!-- Slots generati dinamicamente -->
                    </div>
                </div>

                <button type="button" class="btn btn-primary" id="btn-conferma-prenotazione" 
                    style="width: 100%; margin-top: 20px; display: none;"
                    onclick="confermaPrenotazioneUtente()">
                    Conferma Prenotazione
                </button>
            </div>
        </div>
    `;
    
    modalPrenotazioneUtente.open();
    // Inizializza icone Lucide nel calendario
    setTimeout(() => {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }, 100);
}

let servizioSelezionato = null;
let orarioSelezionato = null;
let dataSelezionataUtente = null;
let meseCorrente = new Date();
let slotChiusi = []; // Array di oggetti: { data: 'YYYY-MM-DD', servizio: 'pranzo/cena', orario: 'HH:MM' }

function renderCalendarioCustom() {
    const mese = meseCorrente.getMonth();
    const anno = meseCorrente.getFullYear();
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    
    const primoGiorno = new Date(anno, mese, 1);
    const ultimoGiorno = new Date(anno, mese + 1, 0);
    const giorniNelMese = ultimoGiorno.getDate();
    const primoGiornoSettimana = primoGiorno.getDay(); // 0 = domenica
    
    const nomiMesi = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 
                      'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    
    let html = `
        <div class="calendario-custom">
            <div class="calendario-header">
                <button type="button" onclick="cambiaMese(-1)" class="btn-nav-mese">
                    <i data-lucide="chevron-left"></i>
                </button>
                <div class="calendario-titolo">${nomiMesi[mese]} ${anno}</div>
                <button type="button" onclick="cambiaMese(1)" class="btn-nav-mese">
                    <i data-lucide="chevron-right"></i>
                </button>
            </div>
            <div class="calendario-giorni-settimana">
                <div>L</div><div>M</div><div>M</div><div>G</div><div>V</div><div>S</div><div>D</div>
            </div>
            <div class="calendario-griglia">
    `;
    
    // Celle vuote prima del primo giorno
    const offset = primoGiornoSettimana === 0 ? 6 : primoGiornoSettimana - 1;
    for (let i = 0; i < offset; i++) {
        html += '<div class="calendario-cella vuota"></div>';
    }
    
    // Giorni del mese
    for (let giorno = 1; giorno <= giorniNelMese; giorno++) {
        const dataCorrente = new Date(anno, mese, giorno);
        dataCorrente.setHours(0, 0, 0, 0);
        const dataString = `${anno}-${String(mese + 1).padStart(2, '0')}-${String(giorno).padStart(2, '0')}`;
        const giornoSettimana = dataCorrente.getDay();
        
        const isPassed = dataCorrente < oggi;
        const isToday = dataCorrente.getTime() === oggi.getTime();
        const isSelected = dataSelezionataUtente === dataString;
        const isChiuso = isGiornoChiuso(dataString);
        
        let classi = 'calendario-cella';
        if (isPassed) classi += ' passato';
        if (isToday) classi += ' oggi';
        if (isSelected) classi += ' selezionato';
        if (isChiuso) classi += ' chiuso';
        
        const disabled = isPassed || isChiuso;
        
        html += `
            <div class="${classi}" ${!disabled ? `onclick="selezionaData('${dataString}')"` : ''}>
                ${giorno}
            </div>
        `;
    }
    
    html += `
            </div>
        </div>
    `;
    
    return html;
}

function cambiaMese(direzione) {
    meseCorrente = new Date(meseCorrente.getFullYear(), meseCorrente.getMonth() + direzione, 1);
    const container = document.getElementById('calendario-container');
    container.innerHTML = renderCalendarioCustom();
    setTimeout(() => {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }, 50);
}

function selezionaData(dataString) {
    dataSelezionataUtente = dataString;
    const container = document.getElementById('calendario-container');
    container.innerHTML = renderCalendarioCustom();
    setTimeout(() => {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }, 50);
    
    // Reset servizio e orario quando cambia data
    servizioSelezionato = null;
    orarioSelezionato = null;
    document.querySelectorAll('.servizio-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('slots-container').style.display = 'none';
    document.getElementById('btn-conferma-prenotazione').style.display = 'none';
}

function generaSlots(orario) {
    if (!orario.attivo) return [];
    
    const slots = [];
    const [oreInizio, minutiInizio] = orario.inizio.split(':').map(Number);
    const [oreFine, minutiFine] = orario.fine.split(':').map(Number);
    
    let currentMinutes = oreInizio * 60 + minutiInizio;
    const endMinutes = oreFine * 60 + minutiFine;
    
    while (currentMinutes < endMinutes) {
        const ore = Math.floor(currentMinutes / 60);
        const minuti = currentMinutes % 60;
        slots.push(`${String(ore).padStart(2, '0')}:${String(minuti).padStart(2, '0')}`);
        currentMinutes += impostazioniRistorante.slotDurata;
    }
    
    return slots;
}

// GESTIONE PERSONALE
function apriNuovoDipendente() {
    document.getElementById('form-nuovo-dipendente').reset();
    modalNuovoDipendente.open();
}

function salvaDipendente() {
    const form = document.getElementById('form-nuovo-dipendente');
    const formData = new FormData(form);
    
    const nuovoDipendente = {
        id: personale.length + 1,
        nome: formData.get('nome'),
        ruolo: formData.get('ruolo'),
        turno: formData.get('turno'),
        telefono: formData.get('telefono'),
        email: formData.get('email'),
        stato: 'Attivo'
    };
    
    personale.push(nuovoDipendente);
    modalNuovoDipendente.close();
    renderPersonale();
    Toast.show(`Dipendente ${nuovoDipendente.nome} aggiunto con successo!`, 'success');
}

// GESTIONE MAGAZZINO
function apriNuovoProdotto() {
    document.getElementById('form-nuovo-prodotto').reset();
    modalNuovoProdotto.open();
}

function salvaProdotto() {
    const form = document.getElementById('form-nuovo-prodotto');
    const formData = new FormData(form);
    
    const quantita = parseFloat(formData.get('quantita'));
    const sogliaCritica = parseFloat(formData.get('sogliaCritica'));
    const sogliaBassa = parseFloat(formData.get('sogliaBassa'));
    
    // Calcola stato scorte in base alle soglie personalizzate
    let statoScorte = 'ok';
    if (quantita <= sogliaCritica) {
        statoScorte = 'critico';
    } else if (quantita <= sogliaBassa) {
        statoScorte = 'basso';
    }
    
    const nuovoProdotto = {
        id: magazzino.length + 1,
        prodotto: formData.get('prodotto'),
        categoria: formData.get('categoria'),
        quantita: quantita,
        unitaMisura: formData.get('unitaMisura'),
        scadenza: formData.get('scadenza'),
        fornitore: formData.get('fornitore'),
        sogliaBassa: sogliaBassa,
        sogliaCritica: sogliaCritica,
        statoScorte: statoScorte
    };
    
    magazzino.push(nuovoProdotto);
    modalNuovoProdotto.close();
    renderMagazzino();
    Toast.show(`Prodotto ${nuovoProdotto.prodotto} aggiunto con successo!`, 'success');
}

function selezionaServizio(servizio) {
    servizioSelezionato = servizio;
    
    if (!dataSelezionataUtente) {
        Toast.show('Seleziona prima una data dal calendario', 'warning');
        return;
    }
    
    // Update UI
    document.querySelectorAll('.servizio-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-servizio-${servizio}`).classList.add('active');
    
    // Mostra slots
    const slotsContainer = document.getElementById('slots-container');
    const slotsOrari = document.getElementById('slots-orari');
    
    // IMPORTANTE: Usa orari specifici del giorno selezionato
    const orariGiorno = getOrariGiorno(dataSelezionataUtente);
    const slots = servizio === 'pranzo' ? 
        generaSlots(orariGiorno.pranzo) :
        generaSlots(orariGiorno.cena);
    
    // Filtra slot chiusi
    const slotsDisponibili = slots.filter(slot => {
        return !slotChiusi.some(sc => 
            sc.data === dataSelezionataUtente && 
            sc.servizio === servizio && 
            sc.orario === slot
        );
    });
    
    if (slotsDisponibili.length === 0) {
        slotsOrari.innerHTML = '<div style="padding: 20px; text-align: center; color: #999;">Nessun orario disponibile</div>';
    } else {
        slotsOrari.innerHTML = slotsDisponibili.map(slot => `
            <button type="button" class="slot-btn-utente" onclick="selezionaOrario('${slot}')">
                ${slot}
            </button>
        `).join('');
    }
    
    slotsContainer.style.display = 'block';
    
    // Reset orario selezionato
    orarioSelezionato = null;
    document.getElementById('btn-conferma-prenotazione').style.display = 'none';
}

function selezionaOrario(orario) {
    orarioSelezionato = orario;
    
    // Update UI
    document.querySelectorAll('.slot-btn-utente').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Mostra pulsante conferma
    document.getElementById('btn-conferma-prenotazione').style.display = 'block';
}

function aggiornaSlotDisponibili(data) {
    // Reset selezioni
    servizioSelezionato = null;
    orarioSelezionato = null;
    document.getElementById('slots-container').style.display = 'none';
    document.getElementById('btn-conferma-prenotazione').style.display = 'none';
    document.querySelectorAll('.servizio-btn').forEach(btn => btn.classList.remove('active'));
    
    // Verifica se il giorno è chiuso usando il sistema dinamico
    if (isGiornoChiuso(data)) {
        const dataObj = new Date(data);
        const giorni = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
        Toast.show(`Siamo chiusi di ${giorni[dataObj.getDay()]}`, 'warning');
        return;
    }
}

function confermaPrenotazioneUtente() {
    const form = document.getElementById('form-prenotazione-pubblico');
    const formData = new FormData(form);
    const data = document.getElementById('data-prenotazione-utente').value;
    
    if (!form.checkValidity()) {
        Toast.show('Compila tutti i campi obbligatori', 'warning');
        return;
    }
    
    if (!data || !servizioSelezionato || !orarioSelezionato) {
        Toast.show('Seleziona data, servizio e orario', 'warning');
        return;
    }
    
    // Simula invio prenotazione
    Toast.show(`Prenotazione confermata per ${formData.get('nome')} il ${formatDate(data)} alle ${orarioSelezionato}!`, 'success');
    modalPrenotazioneUtente.close();
    form.reset();
}

function apriMenuUtente() {
    const menuContent = document.getElementById('menu-utente-content');
    const categorie = [...new Set(menuPiatti.map(p => p.categoria))];
    
    let html = '<div class="menu-publico">';
    
    // Informazioni generali del menu
    if (informazioniMenu.noteGenerali) {
        html += `
            <div style="background: #e3f2fd; border-left: 4px solid #2196F3; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
                <p style="margin: 0; font-size: 0.95rem;">${informazioniMenu.noteGenerali}</p>
            </div>
        `;
    }
    
    // Piatti per categoria
    categorie.forEach(cat => {
        const piattiCategoria = menuPiatti.filter(p => p.categoria === cat && p.disponibile);
        if (piattiCategoria.length > 0) {
            html += `
                <div class="menu-categoria">
                    <h3>${cat}</h3>
                    ${piattiCategoria.map(p => `
                        <div class="menu-item" style="display: flex; gap: 16px; align-items: start;">
                            ${p.foto ? `
                                <div style="flex-shrink: 0; width: 120px; height: 120px; border-radius: 8px; overflow: hidden;">
                                    <img src="${p.foto}" style="width: 100%; height: 100%; object-fit: cover;">
                                </div>
                            ` : ''}
                            <div class="menu-item-info" style="flex: 1;">
                                <div class="menu-item-nome">${p.nome}</div>
                                <div class="menu-item-descrizione">${p.descrizione || ''}</div>
                                ${p.allergeni ? `<div class="menu-item-allergeni">Allergeni: ${p.allergeni}</div>` : ''}
                            </div>
                            <div class="menu-item-prezzo">€${p.prezzo.toFixed(2)}</div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    });
    
    // Allergeni comuni
    if (informazioniMenu.allergeniComuni.length > 0) {
        html += `
            <div style="margin-top: 32px; padding: 20px; background: #fff3cd; border-radius: 8px;">
                <h4 style="margin: 0 0 12px 0; color: #856404;">⚠️ Allergeni Comuni</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 12px;">
                    ${informazioniMenu.allergeniComuni.map(a => `
                        <div style="font-size: 0.9rem;">
                            <strong>${a.nome}:</strong> ${a.descrizione}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Avvisi speciali
    if (informazioniMenu.avvisiSpeciali.length > 0) {
        html += `
            <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
                <ul style="margin: 0; padding-left: 20px; font-size: 0.9rem; color: #666;">
                    ${informazioniMenu.avvisiSpeciali.map(avviso => `<li>${avviso}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    html += '</div>';
    menuContent.innerHTML = html;
    modalMenuUtente.open();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    // Assicurati che le date siano sempre quelle correnti all'avvio
    const dataCorrente = getDataCorrente();
    console.log('🚀 App inizializzata - Data corrente:', dataCorrente);
    console.log('📍 Prima del reset - dataSelezionata:', dataSelezionata);
    
    resetDataCorrente();
    
    console.log('✅ Dopo il reset - dataSelezionata:', dataSelezionata);
    
    renderPrenotazioni();
    
    // Gestione pulsante Visualizzazione Utente in alto
    const btnVisualizzazioneUtente = document.getElementById('btn-visualizzazione-utente');
    btnVisualizzazioneUtente.addEventListener('click', function() {
        const activeModule = document.querySelector('.nav-item.active').dataset.module;
        
        switch(activeModule) {
            case 'prenotazioni':
                apriPrenotazioneUtente();
                break;
            case 'menu':
                apriMenuUtente();
                break;
            case 'fidelity':
                modalFidelityUtente.open();
                break;
            default:
                Toast.show('Visualizzazione utente non disponibile per questo modulo', 'info');
        }
    });
});
