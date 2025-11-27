// Prisma - Gestionale Ricettività & Hospitality
// Demo con dati fittizi completamente funzionante

// Initialize modals
const modalPrenotazione = new Modal('modal-nuova-prenotazione');
const modalCliente = new Modal('modal-nuovo-cliente');
const modalPrenotazioneUtente = new Modal('modal-prenotazione-utente');
const modalAreaUtente = new Modal('modal-area-utente');

// Sample data
let prenotazioni = [
    { id: 1, nome: 'Giovanni Bianchi', email: 'g.bianchi@email.it', checkin: '2025-11-27', checkout: '2025-11-29', camera: 'doppia', ospiti: 2, stato: 'Confermata', totale: 240 },
    { id: 2, nome: 'Maria Rossi', email: 'm.rossi@email.it', checkin: '2025-11-28', checkout: '2025-12-01', camera: 'suite', ospiti: 2, stato: 'Confermata', totale: 450 },
    { id: 3, nome: 'Paolo Verdi', email: 'p.verdi@email.it', checkin: '2025-11-29', checkout: '2025-11-30', camera: 'singola', ospiti: 1, stato: 'In Attesa', totale: 90 },
    { id: 4, nome: 'Laura Neri', email: 'l.neri@email.it', checkin: '2025-11-30', checkout: '2025-12-03', camera: 'deluxe', ospiti: 2, stato: 'Confermata', totale: 390 },
    { id: 5, nome: 'Franco Ferrari', email: 'f.ferrari@email.it', checkin: '2025-12-01', checkout: '2025-12-05', camera: 'suite', ospiti: 4, stato: 'In Attesa', totale: 600 }
];

let clienti = [
    { id: 1, nome: 'Giovanni', cognome: 'Bianchi', email: 'g.bianchi@email.it', telefono: '333-1111111', indirizzo: 'Via Roma 10', citta: 'Milano', paese: 'Italia', soggiorni: 5, ultimoSoggiorno: '2025-11-15', vip: true },
    { id: 2, nome: 'Maria', cognome: 'Rossi', email: 'm.rossi@email.it', telefono: '333-2222222', indirizzo: 'Corso Italia 25', citta: 'Roma', paese: 'Italia', soggiorni: 3, ultimoSoggiorno: '2025-10-20', vip: false },
    { id: 3, nome: 'Paolo', cognome: 'Verdi', email: 'p.verdi@email.it', telefono: '333-3333333', indirizzo: 'Piazza Duomo 5', citta: 'Firenze', paese: 'Italia', soggiorni: 2, ultimoSoggiorno: '2025-09-10', vip: false },
    { id: 4, nome: 'Laura', cognome: 'Neri', email: 'l.neri@email.it', telefono: '333-4444444', indirizzo: 'Via Garibaldi 18', citta: 'Torino', paese: 'Italia', soggiorni: 8, ultimoSoggiorno: '2025-11-01', vip: true },
    { id: 5, nome: 'Franco', cognome: 'Ferrari', email: 'f.ferrari@email.it', telefono: '333-5555555', indirizzo: 'Via Dante 30', citta: 'Venezia', paese: 'Italia', soggiorni: 1, ultimoSoggiorno: '2025-08-15', vip: false }
];

let servizi = [
    { id: 1, tipo: 'Colazione', data: '2025-11-27', ora: '08:00', camera: '101', ospite: 'Giovanni Bianchi', stato: 'Programmato' },
    { id: 2, tipo: 'Spa', data: '2025-11-27', ora: '15:00', camera: '203', ospite: 'Maria Rossi', stato: 'Confermato' },
    { id: 3, tipo: 'Transfer Aeroporto', data: '2025-11-28', ora: '10:30', camera: '105', ospite: 'Paolo Verdi', stato: 'Programmato' },
    { id: 4, tipo: 'Room Service', data: '2025-11-27', ora: '20:00', camera: '301', ospite: 'Laura Neri', stato: 'In Corso' },
    { id: 5, tipo: 'Lavanderia', data: '2025-11-27', ora: '14:00', camera: '203', ospite: 'Maria Rossi', stato: 'Completato' }
];

let pagamenti = [
    { id: 1, cliente: 'Giovanni Bianchi', prenotazione: '#001', importo: 240, metodo: 'Carta di Credito', data: '2025-11-25', stato: 'Completato' },
    { id: 2, cliente: 'Maria Rossi', prenotazione: '#002', importo: 450, metodo: 'Bonifico', data: '2025-11-26', stato: 'In Attesa' },
    { id: 3, cliente: 'Laura Neri', prenotazione: '#004', importo: 390, metodo: 'Carta di Credito', data: '2025-11-26', stato: 'Completato' },
    { id: 4, cliente: 'Paolo Verdi', prenotazione: '#003', importo: 90, metodo: 'Contanti', data: '2025-11-27', stato: 'In Attesa' }
];

let campagneMarketing = [
    { id: 1, nome: 'Offerta Weekend', tipo: 'Email', destinatari: 150, inviata: '2025-11-20', aperture: 98, click: 45, conversioni: 12, stato: 'Completata' },
    { id: 2, nome: 'Promozione Natale', tipo: 'Newsletter', destinatari: 250, inviata: '2025-11-15', aperture: 180, click: 85, conversioni: 28, stato: 'Completata' },
    { id: 3, nome: 'Last Minute Dicembre', tipo: 'Email', destinatari: 200, inviata: null, aperture: 0, click: 0, conversioni: 0, stato: 'Bozza' },
    { id: 4, nome: 'VIP Special Offer', tipo: 'Email', destinatari: 45, inviata: '2025-11-24', aperture: 42, click: 38, conversioni: 15, stato: 'Completata' }
];

let spazi = [
    { id: 1, nome: 'Camera 101', tipo: 'Singola', capacita: 1, prezzo: 90, stato: 'Disponibile', piano: '1' },
    { id: 2, nome: 'Camera 102', tipo: 'Doppia', capacita: 2, prezzo: 120, stato: 'Occupata', piano: '1' },
    { id: 3, nome: 'Camera 201', tipo: 'Doppia', capacita: 2, prezzo: 120, stato: 'Disponibile', piano: '2' },
    { id: 4, nome: 'Camera 203', tipo: 'Suite', capacita: 4, prezzo: 250, stato: 'Occupata', piano: '2' },
    { id: 5, nome: 'Camera 301', tipo: 'Deluxe', capacita: 2, prezzo: 180, stato: 'Occupata', piano: '3' },
    { id: 6, nome: 'Camera 302', tipo: 'Suite', capacita: 4, prezzo: 250, stato: 'Disponibile', piano: '3' },
    { id: 7, nome: 'Camera 105', tipo: 'Singola', capacita: 1, prezzo: 90, stato: 'Manutenzione', piano: '1' }
];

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
        'clienti': 'Gestione Clienti',
        'servizi': 'Calendario Servizi',
        'pagamenti': 'Gestione Pagamenti',
        'marketing': 'Email Marketing',
        'spazi': 'Gestione Spazi'
    };
    
    document.getElementById('module-title').textContent = titles[module];
    
    switch(module) {
        case 'prenotazioni':
            renderPrenotazioni();
            break;
        case 'clienti':
            renderClienti();
            break;
        case 'servizi':
            renderServizi();
            break;
        case 'pagamenti':
            renderPagamenti();
            break;
        case 'marketing':
            renderMarketing();
            break;
        case 'spazi':
            renderSpazi();
            break;
    }
}

// MODULO: Sistema Prenotazioni
function renderPrenotazioni() {
    const contentArea = document.getElementById('content-area');
    
    const totalePrenotazioni = prenotazioni.length;
    const prenotazioniConfermate = prenotazioni.filter(p => p.stato === 'Confermata').length;
    const totaleIncassi = prenotazioni.reduce((sum, p) => sum + p.totale, 0);
    const tassoDiConversione = Math.round((prenotazioniConfermate / totalePrenotazioni) * 100);
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Prenotazioni Totali</div>
                <div class="stat-value">${totalePrenotazioni}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Confermate</div>
                <div class="stat-value">${prenotazioniConfermate}</div>
                <div class="stat-change positive">+${tassoDiConversione}% confermato</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Incassi Previsti</div>
                <div class="stat-value">€${totaleIncassi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Valore Medio</div>
                <div class="stat-value">€${Math.round(totaleIncassi / totalePrenotazioni)}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Elenco Prenotazioni</h3>
                <div>
                    <button class="btn btn-sm btn-user-view" onclick="modalPrenotazioneUtente.open()">👁 Visualizzazione Utente</button>
                    <button class="btn btn-primary" onclick="modalPrenotazione.open()">+ Nuova Prenotazione</button>
                </div>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Ospite</th>
                                <th>Email</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th>Camera</th>
                                <th>Ospiti</th>
                                <th>Totale</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${prenotazioni.map(p => `
                                <tr>
                                    <td><strong>${p.nome}</strong></td>
                                    <td>${p.email}</td>
                                    <td>${formatDate(p.checkin)}</td>
                                    <td>${formatDate(p.checkout)}</td>
                                    <td>${capitalize(p.camera)}</td>
                                    <td>${p.ospiti}</td>
                                    <td>€${p.totale}</td>
                                    <td><span class="badge ${p.stato === 'Confermata' ? 'badge-success' : 'badge-warning'}">${p.stato}</span></td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="confermaPrenotazione(${p.id})">Conferma</button>
                                        <button class="btn btn-sm btn-secondary" onclick="eliminaPrenotazione(${p.id})">Elimina</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div id="calendar-container"></div>
    `;
    
    // Initialize calendar
    const calendarEvents = prenotazioni.map(p => ({
        date: p.checkin,
        title: `${p.nome} - ${p.camera}`
    }));
    
    window.calendar = new Calendar('calendar-container', {
        events: calendarEvents,
        onDateClick: (date) => {
            Toast.show('Calendario prenotazioni', 'info');
        }
    });
}

function salvaPrenotazione() {
    const form = document.getElementById('form-prenotazione');
    const formData = new FormData(form);
    
    const prezziCamera = { singola: 90, doppia: 120, suite: 250, deluxe: 180 };
    const tipoCamera = formData.get('camera');
    const checkin = new Date(formData.get('checkin'));
    const checkout = new Date(formData.get('checkout'));
    const notti = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
    const totale = prezziCamera[tipoCamera] * notti;
    
    const nuovaPrenotazione = {
        id: prenotazioni.length + 1,
        nome: formData.get('nome'),
        email: formData.get('email'),
        checkin: formData.get('checkin'),
        checkout: formData.get('checkout'),
        camera: tipoCamera,
        ospiti: parseInt(formData.get('ospiti')),
        stato: 'In Attesa',
        totale: totale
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

// MODULO: Gestione Clienti
function renderClienti() {
    const contentArea = document.getElementById('content-area');
    
    const totaleClienti = clienti.length;
    const clientiVIP = clienti.filter(c => c.vip).length;
    const totaleSoggiorni = clienti.reduce((sum, c) => sum + c.soggiorni, 0);
    const mediaOspiti = Math.round(totaleSoggiorni / totaleClienti);
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Clienti Totali</div>
                <div class="stat-value">${totaleClienti}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Clienti VIP</div>
                <div class="stat-value">${clientiVIP}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Soggiorni Totali</div>
                <div class="stat-value">${totaleSoggiorni}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Media Soggiorni</div>
                <div class="stat-value">${mediaOspiti}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Database Clienti</h3>
                <div>
                    <button class="btn btn-sm btn-user-view" onclick="modalAreaUtente.open()">👁 Visualizzazione Utente</button>
                    <button class="btn btn-primary" onclick="modalCliente.open()">+ Nuovo Cliente</button>
                </div>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Email</th>
                                <th>Telefono</th>
                                <th>Città</th>
                                <th>Soggiorni</th>
                                <th>Ultimo Soggiorno</th>
                                <th>Status</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${clienti.map(c => `
                                <tr>
                                    <td><strong>${c.nome} ${c.cognome}</strong></td>
                                    <td>${c.email}</td>
                                    <td>${c.telefono}</td>
                                    <td>${c.citta}, ${c.paese}</td>
                                    <td>${c.soggiorni}</td>
                                    <td>${formatDate(c.ultimoSoggiorno)}</td>
                                    <td><span class="badge ${c.vip ? 'badge-success' : 'badge-info'}">${c.vip ? 'VIP' : 'Standard'}</span></td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="toggleVIP(${c.id})">Toggle VIP</button>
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

function salvaCliente() {
    const form = document.getElementById('form-cliente');
    const formData = new FormData(form);
    
    const nuovoCliente = {
        id: clienti.length + 1,
        nome: formData.get('nome'),
        cognome: formData.get('cognome'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        indirizzo: formData.get('indirizzo'),
        citta: formData.get('citta'),
        paese: formData.get('paese'),
        soggiorni: 0,
        ultimoSoggiorno: null,
        vip: false
    };
    
    clienti.push(nuovoCliente);
    modalCliente.close();
    form.reset();
    renderClienti();
    Toast.show('Cliente aggiunto con successo!', 'success');
}

function toggleVIP(id) {
    const cliente = clienti.find(c => c.id === id);
    if (cliente) {
        cliente.vip = !cliente.vip;
        renderClienti();
        Toast.show(`Status aggiornato: ${cliente.vip ? 'VIP' : 'Standard'}`, 'success');
    }
}

// MODULO: Calendario Servizi
function renderServizi() {
    const contentArea = document.getElementById('content-area');
    
    const serviziOggi = servizi.filter(s => s.data === new Date().toISOString().split('T')[0]).length;
    const serviziCompletati = servizi.filter(s => s.stato === 'Completato').length;
    const serviziInCorso = servizi.filter(s => s.stato === 'In Corso').length;
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Servizi Oggi</div>
                <div class="stat-value">${serviziOggi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">In Corso</div>
                <div class="stat-value">${serviziInCorso}</div>
                <div class="stat-change">In tempo reale</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Completati</div>
                <div class="stat-value">${serviziCompletati}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Programmati</div>
                <div class="stat-value">${servizi.filter(s => s.stato === 'Programmato').length}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Servizi Prenotati</h3>
                <button class="btn btn-primary" onclick="Toast.show('Funzione in demo mode', 'info')">+ Nuovo Servizio</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Tipo Servizio</th>
                                <th>Data</th>
                                <th>Ora</th>
                                <th>Camera</th>
                                <th>Ospite</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${servizi.map(s => `
                                <tr>
                                    <td><strong>${s.tipo}</strong></td>
                                    <td>${formatDate(s.data)}</td>
                                    <td>${s.ora}</td>
                                    <td>${s.camera}</td>
                                    <td>${s.ospite}</td>
                                    <td>
                                        <span class="badge ${
                                            s.stato === 'Completato' ? 'badge-success' :
                                            s.stato === 'In Corso' ? 'badge-warning' :
                                            s.stato === 'Confermato' ? 'badge-info' :
                                            'badge-error'
                                        }">${s.stato}</span>
                                    </td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary" onclick="aggiornaStatoServizio(${s.id})">Aggiorna</button>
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

function aggiornaStatoServizio(id) {
    const servizio = servizi.find(s => s.id === id);
    if (servizio) {
        const stati = ['Programmato', 'Confermato', 'In Corso', 'Completato'];
        const currentIndex = stati.indexOf(servizio.stato);
        if (currentIndex < stati.length - 1) {
            servizio.stato = stati[currentIndex + 1];
            renderServizi();
            Toast.show(`Servizio aggiornato: ${servizio.stato}`, 'success');
        }
    }
}

// MODULO: Gestione Pagamenti
function renderPagamenti() {
    const contentArea = document.getElementById('content-area');
    
    const totalePagamenti = pagamenti.reduce((sum, p) => sum + p.importo, 0);
    const pagamentiCompletati = pagamenti.filter(p => p.stato === 'Completato').length;
    const pagamentiInAttesa = pagamenti.filter(p => p.stato === 'In Attesa').length;
    const totaleInAttesa = pagamenti.filter(p => p.stato === 'In Attesa').reduce((sum, p) => sum + p.importo, 0);
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Incassi Totali</div>
                <div class="stat-value">€${totalePagamenti}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Completati</div>
                <div class="stat-value">${pagamentiCompletati}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">In Attesa</div>
                <div class="stat-value">${pagamentiInAttesa}</div>
                <div class="stat-change negative">€${totaleInAttesa} da incassare</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Importo Medio</div>
                <div class="stat-value">€${Math.round(totalePagamenti / pagamenti.length)}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Elenco Pagamenti</h3>
                <button class="btn btn-primary" onclick="Toast.show('Funzione in demo mode', 'info')">+ Nuovo Pagamento</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Prenotazione</th>
                                <th>Importo</th>
                                <th>Metodo</th>
                                <th>Data</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${pagamenti.map(p => `
                                <tr>
                                    <td><strong>${p.cliente}</strong></td>
                                    <td>${p.prenotazione}</td>
                                    <td>€${p.importo}</td>
                                    <td>${p.metodo}</td>
                                    <td>${formatDate(p.data)}</td>
                                    <td><span class="badge ${p.stato === 'Completato' ? 'badge-success' : 'badge-warning'}">${p.stato}</span></td>
                                    <td class="table-actions">
                                        ${p.stato !== 'Completato' ? `<button class="btn btn-sm btn-success" onclick="completaPagamento(${p.id})">Completa</button>` : '<span>-</span>'}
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

function completaPagamento(id) {
    const pagamento = pagamenti.find(p => p.id === id);
    if (pagamento) {
        pagamento.stato = 'Completato';
        renderPagamenti();
        Toast.show('Pagamento completato con successo!', 'success');
    }
}

// MODULO: Email Marketing
function renderMarketing() {
    const contentArea = document.getElementById('content-area');
    
    const totaleCampagne = campagneMarketing.length;
    const campagneAttive = campagneMarketing.filter(c => c.stato === 'Completata').length;
    const totaleDestinatari = campagneMarketing.reduce((sum, c) => sum + c.destinatari, 0);
    const totaleConversioni = campagneMarketing.reduce((sum, c) => sum + c.conversioni, 0);
    const tassoApertura = Math.round((campagneMarketing.reduce((sum, c) => sum + c.aperture, 0) / totaleDestinatari) * 100);
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Campagne Totali</div>
                <div class="stat-value">${totaleCampagne}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Inviate</div>
                <div class="stat-value">${campagneAttive}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Tasso Apertura</div>
                <div class="stat-value">${tassoApertura}%</div>
                <div class="stat-change positive">Ottimo risultato</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Conversioni</div>
                <div class="stat-value">${totaleConversioni}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Campagne Email</h3>
                <button class="btn btn-primary" onclick="Toast.show('Funzione in demo mode', 'info')">+ Nuova Campagna</button>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome Campagna</th>
                                <th>Tipo</th>
                                <th>Destinatari</th>
                                <th>Aperture</th>
                                <th>Click</th>
                                <th>Conversioni</th>
                                <th>Stato</th>
                                <th>Azioni</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${campagneMarketing.map(c => `
                                <tr>
                                    <td><strong>${c.nome}</strong></td>
                                    <td>${c.tipo}</td>
                                    <td>${c.destinatari}</td>
                                    <td>${c.aperture} (${Math.round((c.aperture / c.destinatari) * 100)}%)</td>
                                    <td>${c.click}</td>
                                    <td>${c.conversioni}</td>
                                    <td><span class="badge ${c.stato === 'Completata' ? 'badge-success' : 'badge-warning'}">${c.stato}</span></td>
                                    <td class="table-actions">
                                        ${c.stato === 'Bozza' ? `<button class="btn btn-sm btn-primary" onclick="inviaCampagna(${c.id})">Invia</button>` : '<span>-</span>'}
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

function inviaCampagna(id) {
    const campagna = campagneMarketing.find(c => c.id === id);
    if (campagna) {
        campagna.stato = 'Completata';
        campagna.inviata = new Date().toISOString().split('T')[0];
        campagna.aperture = Math.round(campagna.destinatari * 0.7);
        campagna.click = Math.round(campagna.aperture * 0.5);
        campagna.conversioni = Math.round(campagna.click * 0.3);
        renderMarketing();
        Toast.show('Campagna inviata con successo!', 'success');
    }
}

// MODULO: Gestione Spazi
function renderSpazi() {
    const contentArea = document.getElementById('content-area');
    
    const totaleSpazi = spazi.length;
    const spaziDisponibili = spazi.filter(s => s.stato === 'Disponibile').length;
    const spaziOccupati = spazi.filter(s => s.stato === 'Occupata').length;
    const spaziManutenzione = spazi.filter(s => s.stato === 'Manutenzione').length;
    const tassoOccupazione = Math.round((spaziOccupati / (totaleSpazi - spaziManutenzione)) * 100);
    
    contentArea.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Camere Totali</div>
                <div class="stat-value">${totaleSpazi}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Disponibili</div>
                <div class="stat-value">${spaziDisponibili}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Occupate</div>
                <div class="stat-value">${spaziOccupati}</div>
                <div class="stat-change">${tassoOccupazione}% occupazione</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Manutenzione</div>
                <div class="stat-value">${spaziManutenzione}</div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Mappa Camere</h3>
                <button class="btn btn-secondary" onclick="Toast.show('Funzione in demo mode', 'info')">Aggiorna Stato</button>
            </div>
            <div class="card-body">
                ${['1', '2', '3'].map(piano => `
                    <div style="margin-bottom: 2rem;">
                        <h4 style="margin-bottom: 1rem; color: var(--color-text-secondary);">Piano ${piano}</h4>
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
                            ${spazi.filter(s => s.piano === piano).map(s => `
                                <div style="
                                    border: 1px solid var(--color-border);
                                    padding: 1rem;
                                    border-radius: 6px;
                                    background-color: ${
                                        s.stato === 'Disponibile' ? '#e6f7e6' :
                                        s.stato === 'Occupata' ? '#ffe6e6' :
                                        '#fff4e6'
                                    };
                                ">
                                    <div style="font-weight: 600; margin-bottom: 0.5rem;">${s.nome}</div>
                                    <div style="font-size: 0.9rem; color: var(--color-text-secondary); margin-bottom: 0.5rem;">
                                        ${s.tipo} - ${s.capacita} ${s.capacita === 1 ? 'posto' : 'posti'}
                                    </div>
                                    <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">
                                        €${s.prezzo}/notte
                                    </div>
                                    <span class="badge ${
                                        s.stato === 'Disponibile' ? 'badge-success' :
                                        s.stato === 'Occupata' ? 'badge-error' :
                                        'badge-warning'
                                    }">${s.stato}</span>
                                    <div style="margin-top: 0.5rem;">
                                        <button class="btn btn-sm btn-secondary" onclick="toggleStatoCamera(${s.id})" style="width: 100%;">
                                            Cambia Stato
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function toggleStatoCamera(id) {
    const camera = spazi.find(s => s.id === id);
    if (camera) {
        const stati = ['Disponibile', 'Occupata', 'Manutenzione'];
        const currentIndex = stati.indexOf(camera.stato);
        camera.stato = stati[(currentIndex + 1) % stati.length];
        renderSpazi();
        Toast.show(`Camera ${camera.nome}: ${camera.stato}`, 'info');
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    renderPrenotazioni();
});
