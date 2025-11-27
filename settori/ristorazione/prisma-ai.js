// Prisma AI - Assistente Intelligente per Ristoranti
// Simulazione di un AI che può gestire operazioni CRUD su tutti i moduli

class PrismaAI {
    constructor() {
        this.conversationHistory = [];
        this.isTyping = false;
        this.currentModule = 'prenotazioni';
        this.chatLoaded = false;
        
        // Inizializza il pulsante toggle che è già nel DOM
        this.initToggleButton();
        
        // Carica l'HTML della chat
        this.loadChatHTML();
    }

    // Inizializza il pulsante toggle che è nell'index.html
    initToggleButton() {
        const toggleBtn = document.getElementById('prisma-ai-toggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleChat());
            console.log('Pulsante Prisma AI inizializzato');
        } else {
            console.log('Pulsante toggle non trovato, riprovo tra 100ms...');
            setTimeout(() => this.initToggleButton(), 100);
        }
    }

    // Carica l'HTML della chat dal file separato
    async loadChatHTML() {
        try {
            const chatHTML = `
<!-- Prisma AI Chat Widget -->
<!-- Finestra Chat -->
<div id="prisma-ai-chat" class="prisma-ai-chat">
    <div class="prisma-ai-header">
        <div class="ai-header-content">
            <div class="ai-avatar">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 6v6l4 2"></path>
                </svg>
            </div>
            <div class="ai-header-text">
                <h3>Prisma AI Assistant</h3>
                <span class="ai-status">
                    <span class="status-dot"></span>
                    Online
                </span>
            </div>
        </div>
        <button class="ai-close-btn" id="prisma-ai-close">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    </div>

    <div class="prisma-ai-messages" id="prisma-ai-messages">
        <!-- Messaggio di benvenuto -->
        <div class="ai-message ai-message-bot">
            <div class="ai-message-avatar">AI</div>
            <div class="ai-message-content">
                <div class="ai-message-text">
                    Ciao! Sono <strong>Prisma AI</strong>, il tuo assistente intelligente!
                    <br><br>
                    Sono un assistente AI integrato che ti permetterà di gestire direttamente tutto il sistema facendo due chiacchiere! 
                    <br><br>
                    <strong>Questa è una DEMO</strong>, quindi al momento non posso fare granché, ma in generale posso aiutarti su tutte le varie operazioni quotidiane.
                    <br><br>
                    <strong>Prova a cliccare su</strong> <em>"Cosa puoi fare?"</em> qui sotto! 
                </div>
            </div>
        </div>
    </div>

    <!-- Suggerimenti rapidi -->
    <div class="prisma-ai-suggestions" id="prisma-ai-suggestions">
        <button class="ai-suggestion" data-prompt="Cosa puoi fare?">
            Cosa puoi fare?
        </button>
        <button class="ai-suggestion" data-prompt="Prenotazioni di oggi">
            Prenotazioni Oggi
        </button>
        <button class="ai-suggestion" data-prompt="Piatti del menu">
            Menu Digitale
        </button>
        <button class="ai-suggestion" data-prompt="Ordini attivi">
            Ordini Attivi
        </button>
        <button class="ai-suggestion" data-prompt="Stato magazzino">
            Magazzino
        </button>
        <button class="ai-suggestion" data-prompt="Clienti fedeltà">
            Fedeltà
        </button>
        <button class="ai-suggestion" data-prompt="Personale turno">
            Personale
        </button>
    </div>

    <!-- Input area -->
    <div class="prisma-ai-input-area">
        <div class="ai-input-wrapper">
            <input 
                type="text" 
                id="prisma-ai-input" 
                class="ai-input" 
                placeholder="Scrivi un messaggio..."
                autocomplete="off"
            />
            <button id="prisma-ai-send" class="ai-send-btn" aria-label="Invia messaggio">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
            </button>
        </div>
    </div>
</div>
            `;
            
            const container = document.getElementById('prisma-ai-container');
            if (container) {
                container.innerHTML = chatHTML;
                this.chatLoaded = true;
                this.initializeEventListeners();
                console.log('Prisma AI Chat caricato con successo');
            }
        } catch (error) {
            console.error('Errore caricamento Prisma AI HTML:', error);
        }
    }

    // Inizializza gli event listeners dopo il caricamento dell'HTML
    initializeEventListeners() {
        // Pulsante close
        const closeBtn = document.getElementById('prisma-ai-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeChat());
        }

        // Pulsante send
        const sendBtn = document.getElementById('prisma-ai-send');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }

        // Input (Enter per inviare)
        const input = document.getElementById('prisma-ai-input');
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Suggestions
        const suggestions = document.querySelectorAll('.ai-suggestion');
        suggestions.forEach(btn => {
            btn.addEventListener('click', () => {
                const prompt = btn.dataset.prompt;
                this.sendQuickMessage(prompt);
            });
        });
        
        console.log('Event listeners della chat inizializzati');
    }

    // Toggle chat visibility
    toggleChat() {
        const chat = document.getElementById('prisma-ai-chat');
        const toggle = document.getElementById('prisma-ai-toggle');
        
        if (chat && toggle) {
            const isActive = chat.classList.contains('active');
            
            if (isActive) {
                chat.classList.remove('active');
                toggle.classList.remove('active');
            } else {
                chat.classList.add('active');
                toggle.classList.add('active');
            }
        }
    }

    // Close chat
    closeChat() {
        const chat = document.getElementById('prisma-ai-chat');
        const toggle = document.getElementById('prisma-ai-toggle');
        
        if (chat) chat.classList.remove('active');
        if (toggle) toggle.classList.remove('active');
    }

    // Send message from input
    sendMessage() {
        const input = document.getElementById('prisma-ai-input');
        if (!input) return;

        const message = input.value.trim();
        if (!message) return;

        input.value = '';
        this.addUserMessage(message);
        this.processMessage(message);
    }

    // Send quick message from suggestion
    sendQuickMessage(message) {
        this.addUserMessage(message);
        this.processMessage(message);
    }

    // Add user message to chat
    addUserMessage(text) {
        const messagesContainer = document.getElementById('prisma-ai-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'ai-message ai-message-user';
        messageDiv.innerHTML = `
            <div class="ai-message-content">
                <div class="ai-message-text">${this.escapeHTML(text)}</div>
                <div class="ai-message-time">${this.getCurrentTime()}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    // Add bot message to chat
    addBotMessage(text, isHTML = false) {
        const messagesContainer = document.getElementById('prisma-ai-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = 'ai-message ai-message-bot';
        messageDiv.innerHTML = `
            <div class="ai-message-avatar">AI</div>
            <div class="ai-message-content">
                <div class="ai-message-text">${isHTML ? text : this.escapeHTML(text)}</div>
                <div class="ai-message-time">${this.getCurrentTime()}</div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    // Show typing indicator
    showTyping() {
        const messagesContainer = document.getElementById('prisma-ai-messages');
        if (!messagesContainer) return;

        const typingDiv = document.createElement('div');
        typingDiv.id = 'ai-typing-indicator';
        typingDiv.className = 'ai-message ai-message-bot';
        typingDiv.innerHTML = `
            <div class="ai-message-avatar">AI</div>
            <div class="ai-message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    // Hide typing indicator
    hideTyping() {
        const typingIndicator = document.getElementById('ai-typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Scroll to bottom of messages
    scrollToBottom() {
        const messagesContainer = document.getElementById('prisma-ai-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    // Get current time formatted
    getCurrentTime() {
        return new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    }

    // Escape HTML
    escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Analizza il messaggio dell'utente e genera una risposta
    async processMessage(userMessage) {
        this.conversationHistory.push({
            role: 'user',
            message: userMessage,
            timestamp: new Date()
        });

        // Mostra typing indicator
        this.showTyping();
        
        // Simula un delay
        await this.simulateTyping();

        const response = this.generateResponse(userMessage);
        
        // Nascondi typing e mostra risposta
        this.hideTyping();
        this.addBotMessage(response.text, true);
        
        this.conversationHistory.push({
            role: 'assistant',
            message: response.text,
            timestamp: new Date()
        });
    }

    // Genera una risposta intelligente basata sul messaggio
    generateResponse(message) {
        const lowerMessage = message.toLowerCase();

        // COSA PUOI FARE / HELP
        if (this.matchesIntent(lowerMessage, ['cosa puoi fare', 'aiuto', 'help', 'comandi', 'cosa sai fare'])) {
            return this.handleHelp();
        }

        // PRENOTAZIONI DI OGGI
        if (this.matchesIntent(lowerMessage, ['prenotazioni di oggi', 'prenotazioni oggi', 'oggi prenotazioni'])) {
            return this.handlePrenotazioniOggi();
        }

        // MENU DIGITALE
        if (this.matchesIntent(lowerMessage, ['piatti del menu', 'menu digitale', 'menu piatti'])) {
            return this.handleMenuDigitale();
        }

        // ORDINI ATTIVI
        if (this.matchesIntent(lowerMessage, ['ordini attivi', 'ordini in corso', 'comande attive'])) {
            return this.handleOrdiniAttivi();
        }

        // STATO MAGAZZINO
        if (this.matchesIntent(lowerMessage, ['stato magazzino', 'scorte magazzino', 'inventario'])) {
            return this.handleStatoMagazzino();
        }

        // CLIENTI FEDELTÀ
        if (this.matchesIntent(lowerMessage, ['clienti fedeltà', 'programma fedeltà', 'fidelity card'])) {
            return this.handleClientiFedelta();
        }

        // PERSONALE TURNO
        if (this.matchesIntent(lowerMessage, ['personale turno', 'staff oggi', 'chi lavora oggi'])) {
            return this.handlePersonaleTurno();
        }

        // Default
        return this.getDefaultResponse();
    }

    // === HANDLERS PER OGNI MODULO ===
    
    // 1. PRENOTAZIONI DI OGGI
    handlePrenotazioniOggi() {
        return {
            text: ` <strong>Prenotazioni di Oggi (27 Novembre)</strong><br><br>
                   
                   Hai <strong>3 prenotazioni</strong> per un totale di <strong>12 coperti</strong>:<br><br>
                   
                   <strong>1️ Tavolo 5 - ore 20:00</strong><br>
                   • Cliente: Mario Rossi<br>
                   • Coperti: 4 persone<br>
                   • Note: Celiaco (1 persona)<br>
                   • Telefono: 333-1111111<br><br>
                   
                   <strong>2️ Tavolo 12 - ore 20:30</strong><br>
                   • Cliente: Laura Bianchi<br>
                   • Coperti: 6 persone<br>
                   • Note: Compleanno <br>
                   • Telefono: 333-2222222<br><br>
                   
                   <strong>3️ Tavolo 3 - ore 21:15</strong><br>
                   • Cliente: Giuseppe Verdi<br>
                   • Coperti: 2 persone<br>
                   • Note: Cena romantica <br>
                   • Telefono: 333-3333333<br><br>
                   
                   <button class="ai-action-btn" onclick="document.querySelector('[data-module=\\'prenotazioni\\']').click()">
                       Vai al Modulo Prenotazioni
                   </button>`,
            action: null
        };
    }

    // 2. MENU DIGITALE
    handleMenuDigitale() {
        return {
            text: ` <strong>Menu Digitale</strong><br><br>
                   
                   Il tuo menu ha <strong>12 piatti attivi</strong> divisi in 4 categorie:<br><br>
                   
                   <strong> Primi Piatti (4)</strong><br>
                   • Carbonara - €12.00  Best Seller<br>
                   • Amatriciana - €11.00<br>
                   • Cacio e Pepe - €10.00<br>
                   • Pasta al Pomodoro - €9.00<br><br>
                   
                   <strong> Secondi (3)</strong><br>
                   • Tagliata di Manzo - €18.00<br>
                   • Cotoletta alla Milanese - €14.00<br>
                   • Branzino al Forno - €16.00<br><br>
                   
                   <strong> Contorni (2)</strong><br>
                   • Insalata Mista - €5.00<br>
                   • Patate al Forno - €4.00<br><br>
                   
                   <strong> Dolci (3)</strong><br>
                   • Tiramisù - €6.00  Best Seller<br>
                   • Panna Cotta - €5.00<br>
                   • Torta della Nonna - €5.50<br><br>
                   
                    <em>La Carbonara e il Tiramisù sono i più ordinati questa settimana!</em><br><br>
                   
                   <button class="ai-action-btn" onclick="document.querySelector('[data-module=\\'menu\\']').click()">
                        Vai al Menu Completo
                   </button>`,
            action: null
        };
    }

    // 3. ORDINI ATTIVI
    handleOrdiniAttivi() {
        return {
            text: ` <strong>Ordini Attivi in Questo Momento</strong><br><br>
                   
                   Hai <strong>4 ordini</strong> in corso:<br><br>
                   
                   <strong> Ordine #1245 - Tavolo 7</strong><br>
                   • Stato: <span style="color: #ff6b35">In Preparazione</span><br>
                   • 2x Carbonara, 1x Amatriciana<br>
                   • Tempo di attesa: 8 minuti<br>
                   • Cameriere: Laura Bianchi<br><br>
                   
                   <strong> Ordine #1246 - Tavolo 3</strong><br>
                   • Stato: <span style="color: #4caf50">Pronto</span> ✓<br>
                   • 1x Tagliata, 1x Insalata<br>
                   • Da servire!<br>
                   • Cameriere: Mario Rossi<br><br>
                   
                   <strong> Ordine #1247 - Tavolo 12</strong><br>
                   • Stato: <span style="color: #ff6b35">In Preparazione</span><br>
                   • 3x Tiramisù, 2x Panna Cotta<br>
                   • Tempo di attesa: 5 minuti<br>
                   • Cameriere: Laura Bianchi<br><br>
                   
                   <strong> Ordine #1248 - Tavolo 5</strong><br>
                   • Stato: <span style="color: #ffc107">Appena Ordinato</span><br>
                   • 2x Cacio e Pepe, 1x Branzino<br>
                   • In attesa dello chef<br>
                   • Cameriere: Giuseppe Verdi<br><br>
                   
                    <em>Ordine #1246 è pronto da servire al Tavolo 3!</em><br><br>
                   
                   <button class="ai-action-btn" onclick="document.querySelector('[data-module=\\'ordini\\']').click()">
                        Vai alla Gestione Ordini
                   </button>`,
            action: null
        };
    }

    // 4. STATO MAGAZZINO
    handleStatoMagazzino() {
        return {
            text: ` <strong>Stato Magazzino</strong><br><br>
                   
                   Situazione attuale: <strong> Attenzione Richiesta</strong><br><br>
                   
                   <strong> SCORTE CRITICHE (1)</strong><br>
                   • <strong>Pomodoro San Marzano</strong><br>
                   &nbsp;&nbsp;Disponibili: 2 kg / Minimo: 5 kg<br>
                   &nbsp;&nbsp;ORDINA SUBITO! Usato in 8 ricette<br><br>
                   
                   <strong> SCORTE BASSE (2)</strong><br>
                   • <strong>Guanciale</strong><br>
                   &nbsp;&nbsp;Disponibili: 1.2 kg / Minimo: 2 kg<br>
                   &nbsp;&nbsp;Ordina entro domani<br><br>
                   
                   • <strong>Mascarpone</strong><br>
                   &nbsp;&nbsp;Disponibili: 800g / Minimo: 1.5 kg<br>
                   &nbsp;&nbsp;Necessario per i tiramisù<br><br>
                   
                   <strong> SCORTE OK (4)</strong><br>
                   • Pasta Spaghetti - 15 kg ✓<br>
                   • Uova Fresche - 120 pz ✓<br>
                   • Pecorino Romano - 3 kg ✓<br>
                   • Olio EVO - 8 litri ✓<br><br>
                   
                    <em>Consiglio di fare un ordine oggi per evitare problemi nel weekend!</em><br><br>
                   
                   <button class="ai-action-btn" onclick="document.querySelector('[data-module=\\'magazzino\\']').click()">
                        Vai al Magazzino
                   </button>`,
            action: null
        };
    }

    // 5. CLIENTI FEDELTÀ
    handleClientiFedelta() {
        return {
            text: ` <strong>Programma Fedeltà</strong><br><br>
                
                   Hai <strong>45 clienti</strong> registrati al programma!<br><br>
                   
                   <strong> TOP 3 CLIENTI DEL MESE</strong><br><br>
                   
                   <strong>1️ Anna Verdi</strong><br>
                   • Punti: 850 <br>
                   • Visite questo mese: 8<br>
                   • Prossimo premio: -150 punti<br>
                   • Cliente dal: Gennaio 2024<br><br>
                   
                   <strong>2️ Marco Neri</strong><br>
                   • Punti: 720 <br>
                   • Visite questo mese: 6<br>
                   • Ultimo acquisto: 2 giorni fa<br>
                   • Cliente dal: Marzo 2024<br><br>
                   
                   <strong>3️ Sofia Blu</strong><br>
                   • Punti: 650 <br>
                   • Visite questo mese: 5<br>
                   • Piatto preferito: Carbonara <br>
                   • Cliente dal: Maggio 2024<br><br>
                   
                   <strong> Statistiche</strong><br>
                   • Punti totali in circolazione: 12.450<br>
                   • Premi riscattati questo mese: 8<br>
                   • Nuovi iscritti questa settimana: 3<br><br>
                   
                    <em>Il 65% dei clienti fedeltà ritorna almeno 2 volte al mese!</em><br><br>
                   
                   <button class="ai-action-btn" onclick="document.querySelector('[data-module=\\'fidelity\\']').click()">
                        Vai al Programma Fedeltà
                   </button>`,
            action: null
        };
    }

    // 6. PERSONALE TURNO
    handlePersonaleTurno() {
        return {
            text: ` <strong>Personale in Turno Oggi (Serale)</strong><br><br>
                   
                   <strong>5 persone</strong> in servizio stasera:<br><br>
                   
                   <strong> CUCINA</strong><br>
                   • <strong>Giuseppe Verdi</strong> - Chef<br>
                   &nbsp;&nbsp;Turno: 18:00 - 00:00 (Serale)<br>
                   &nbsp;&nbsp;Stato:  In Servizio<br><br>
                   
                   • <strong>Paola Neri</strong> - Sous Chef<br>
                   &nbsp;&nbsp;Turno: 18:00 - 00:00 (Serale)<br>
                   &nbsp;&nbsp;Stato:  In Servizio<br><br>
                   
                   <strong> SALA</strong><br>
                   • <strong>Mario Rossi</strong> - Cameriere Senior<br>
                   &nbsp;&nbsp;Turno: 19:00 - 23:30 (Serale)<br>
                   &nbsp;&nbsp;Stato: In Servizio<br>
                   &nbsp;&nbsp;Tavoli assegnati: 3, 5, 7<br><br>
                   
                   • <strong>Laura Bianchi</strong> - Cameriere<br>
                   &nbsp;&nbsp;Turno: 19:00 - 23:30 (Serale)<br>
                   &nbsp;&nbsp;Stato:  In Servizio<br>
                   &nbsp;&nbsp;Tavoli assegnati: 10, 12, 14<br><br>
                   
                   <strong> BAR</strong><br>
                   • <strong>Franco Bianchi</strong> - Barista<br>
                   &nbsp;&nbsp;Turno: 18:30 - 01:00 (Serale)<br>
                   &nbsp;&nbsp;Stato:  In Servizio<br><br>
                   
                   <strong> Note</strong><br>
                   • Tutti presenti e operativi ✓<br>
                   • Nessuna assenza oggi<br>
                   • Copertura completa per il servizio serale<br><br>
                   
                   <button class="ai-action-btn" onclick="document.querySelector('[data-module=\\'personale\\']').click()">
                       👥 Vai alla Gestione Personale
                   </button>`,
            action: null
        };
    }

    // === HANDLER HELP ===
    handleHelp() {
        return {
            text: ` <strong>Ciao! Sono Prisma AI</strong><br><br>
                   
                   Sono un assistente AI integrato che ti permetterà di gestire direttamente tutto il sistema facendo due chiacchiere! <br><br>
                   
                   <strong> Al momento questa è una DEMO</strong>, quindi non posso fare granché, ma in generale posso aiutarti su tutte le varie operazioni quotidiane.<br><br>
                   
                   <strong>Clicca sui tasti qua sotto per vedere come funziono:</strong><br><br>
                   
                    <strong>Prenotazioni</strong> - Vedi le prenotazioni di oggi<br>
                    <strong>Menu</strong> - Esplora tutti i piatti disponibili<br>
                    <strong>Ordini</strong> - Controlla gli ordini in corso<br>
                   <strong>Magazzino</strong> - Stato delle scorte<br>
                    <strong>Fedeltà</strong> - Info sui clienti più fedeli<br>
                    <strong>Personale</strong> - Chi lavora oggi<br><br>
                   
                    Non vedo l'ora di farci due chiacchiere!<br> <br>
                   
                   A presto  `,
            action: null
        };
    }

    // === UTILITY FUNCTIONS ===
    matchesIntent(message, keywords) {
        return keywords.some(keyword => message.includes(keyword));
    }

    extractValue(message, keywords) {
        // Simulazione semplice di estrazione
        for (let keyword of keywords) {
            const regex = new RegExp(`${keyword}[:\\s]+([\\wÀ-ÿ\\s]+)`, 'i');
            const match = message.match(regex);
            if (match) return match[1].trim();
        }
        return null;
    }

    extractDate(message) {
        // Cerca pattern di date comuni
        const datePatterns = [
            /(\d{1,2})\/(\d{1,2})/,
            /(\d{1,2})-(\d{1,2})/,
            /(oggi|domani|dopodomani)/i
        ];
        
        for (let pattern of datePatterns) {
            const match = message.match(pattern);
            if (match) return match[0];
        }
        return null;
    }

    async simulateTyping() {
        const delay = Math.random() * 1000 + 500; // 0.5-1.5 secondi
        return new Promise(resolve => setTimeout(resolve, delay));
    }

    getDefaultResponse() {
        const responses = [
            "Non sono sicuro di aver capito. Prova a chiedermi di <strong>mostrare</strong> qualcosa (prenotazioni, menu, ordini, ecc.) ",
            "Hmm, non ho capito bene. Ricorda che per ora sono in modalità demo e posso solo <strong>visualizzare</strong> i dati esistenti!",
            "Mi dispiace, non ho compreso la richiesta. Digita <strong>'Cosa puoi fare?'</strong> per vedere cosa posso fare! ",
            "Non sono sicuro di cosa intendi. Prova a chiedermi di mostrare prenotazioni, menu, magazzino o altro! "
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Inizializza l'AI quando il DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
    window.prismaAI = new PrismaAI();
});
