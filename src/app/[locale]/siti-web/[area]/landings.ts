import type { WebArea } from '@/lib/web-areas';

type Landing = {
  focus: string;
  description: string;
  lead: string;
  example: string;
  fields: [string, string][];
  heading: string;
  steps: [string, string][];
  project: [string, string, string];
  related: [string, string];
  faq: [string, string][];
  prompt: string;
  message: string;
};

export const landings: Record<WebArea, Landing> = {
  veneto: {
    focus: 'Aziende con più zone di lavoro',
    description: 'Studio Faraj realizza siti web in Veneto per aziende che lavorano in più province. Organizza servizi, zone coperte e richieste di sopralluogo. Preventivo gratuito.',
    lead: 'Dal nostro studio di Padova realizziamo siti per imprese che lavorano in più province del Veneto. Chi cerca un installatore può verificare subito se copri il suo comune, vedere un lavoro simile e chiedere un sopralluogo alla squadra giusta.',
    example: 'Richiesta di sopralluogo',
    fields: [['Intervento', 'Sostituzione infissi'], ['Comune', 'Cittadella (PD)'], ['Quantità', '6 finestre'], ['Destinazione', 'Squadra Alta Padovana']],
    heading: 'Un sito per più province o uno per ogni sede?',
    steps: [
      ['Un unico catalogo per i servizi comuni', 'Se prezzi, lavori e referenti sono gli stessi tra Padova e Vicenza, raccogli le informazioni in una pagina di servizio. Una tabella con comuni e giorni di uscita aiuta il cliente a capire quando puoi raggiungerlo.'],
      ['Una pagina per le sedi con servizi diversi', 'Se a Treviso hai uno showroom e a Verona un punto di ritiro, servono indicazioni diverse. Per il primo mostriamo prodotti in esposizione e appuntamenti, per il secondo orari, accesso e documenti da portare.'],
      ['Una regola per assegnare le richieste', 'Colleghiamo comuni e tipo di lavoro al referente previsto. Se la zona è fuori copertura, possiamo proporre una verifica telefonica prima di chiedere al cliente di compilare tutto il modulo.'],
    ],
    project: ['A-Infissi a Gambettola', 'sito-web-per-serramentista-in-romagna-a-infissi-gambettola', 'Per il serramentista romagnolo abbiamo riunito 20 cataloghi sfogliabili, pagine prodotto e una richiesta di sopralluogo. Il visitatore può scegliere cosa approfondire prima di contattare l’azienda.'],
    related: ['Come scegliere una web agency a Padova', '/siti-web/come-scegliere-web-agency-padova'],
    faq: [
      ['Come scelgo una web agency in Veneto se lavoro in più province?', 'Chiedi di simulare due richieste per lo stesso servizio, una in zona e una fuori zona. Verifica quali informazioni vede il cliente e a chi arriva ciascun messaggio.'],
      ['Quanto tempo serve per creare un sito aziendale?', 'Studio Faraj stima 2–4 settimane per una vetrina di 5–8 pagine e 4–8 per un sito con area amministrativa e gestione delle richieste. Se servono regole per più filiali, definiamo i tempi dopo averle verificate.'],
      ['Posso conservare il dominio quando unifico due siti?', 'Sì, se ne hai il controllo. Scegliamo il dominio principale, associamo ogni vecchia pagina a quella più pertinente e prepariamo i reindirizzamenti prima del passaggio.'],
    ],
    prompt: 'In quali comuni intervieni?',
    message: 'Vorrei un sito per gestire le richieste di sopralluogo in più zone del Veneto.',
  },
  vicenza: {
    focus: 'Cataloghi tecnici e preventivi B2B',
    description: 'Creazione di siti web a Vicenza per officine e imprese B2B. Schede tecniche, disegni e quantità arrivano insieme alla richiesta di offerta. Parla con Studio Faraj.',
    lead: 'Per le aziende di Vicenza e provincia progettiamo cataloghi tecnici che aiutano l’ufficio acquisti a chiedere un’offerta. Chi ordina un componente può indicare codice, materiale e lotto direttamente dalla scheda.',
    example: 'Richiesta di offerta',
    fields: [['Lavorazione', 'Fresatura su disegno'], ['Materiale', 'Alluminio'], ['Lotto', '120 pezzi'], ['Allegato', 'Disegno revisione B']],
    heading: 'Dal disegno al preventivo per una lavorazione',
    steps: [
      ['Capire se il pezzo è realizzabile', 'Per un’officina di Schio che lavora su commessa, la prima pagina utile descrive materiali, dimensioni lavorabili e tolleranze. Un esempio approvato dall’officina aiuta il progettista a valutare se inviare il disegno.'],
      ['Distinguere un campione da una serie', 'Un prototipo e una fornitura ricorrente richiedono stime diverse. Nel modulo separiamo quantità iniziale, frequenza e data desiderata. Per un riordino può bastare il codice articolo.'],
      ['Far arrivare la revisione corretta', 'Concordiamo con l’ufficio tecnico i formati accettati e chi può aprire i file. Per i disegni riservati possiamo prevedere un’area con accesso controllato e notifiche senza allegati.'],
    ],
    project: ['Novametris a Lecco', 'novametris-sito-web-per-marchio-di-rilievi-topografici-e-laser-scanner-3d', 'Il sito di Novametris presenta rilievi topografici e laser scanner 3D. È un esempio di come descrivere una prestazione tecnica a chi deve commissionare un lavoro.'],
    related: ['Collegare sito e gestionale', '/servizi/software-gestionale'],
    faq: [
      ['Serve un e-commerce per un catalogo industriale?', 'Se il prezzo dipende da disegno, quantità o tempi di consegna, conviene partire da un catalogo con richiesta di offerta. Puoi riservare l’acquisto diretto ai ricambi con prezzo e disponibilità definiti.'],
      ['Possiamo importare le schede dal gestionale?', 'Prima esaminiamo un file di esempio o la documentazione delle API. Controlliamo che ogni articolo abbia un codice univoco e decidiamo da quale sistema aggiornare descrizioni, disponibilità e allegati.'],
      ['Cosa incide sul costo del sito per un’officina vicentina?', 'Contano soprattutto il numero di famiglie con dati diversi, la qualità delle schede esistenti e la gestione dei disegni. Per il preventivo bastano una scheda tipo e una richiesta anonimizzata.'],
    ],
    prompt: 'Quali dati ti mancano quando prepari un’offerta?',
    message: 'Vorrei un sito per raccogliere richieste di offerta per lavorazioni tecniche a Vicenza.',
  },
  treviso: {
    focus: 'E-commerce e vendita ai rivenditori',
    description: 'Siti web ed e-commerce a Treviso per chi vende a privati e rivenditori. Gestisci varianti, campioni e richieste all’ingrosso con Studio Faraj.',
    lead: 'Realizziamo siti ed e-commerce per aziende di Treviso che vendono lo stesso prodotto a privati e negozi. Il cliente sceglie una variante e paga online. Il rivenditore può chiedere un campione o un’offerta per una fornitura.',
    example: 'Ordine campioni',
    fields: [['Prodotto', 'Tessuto per arredo'], ['Varianti', 'Lino e sabbia'], ['Cliente', 'Negozio di Conegliano'], ['Passo successivo', 'Invio del campionario']],
    heading: 'Come gestire due canali di vendita sullo stesso sito',
    steps: [
      ['Una scheda unica per le varianti', 'Per un produttore di complementi d’arredo della Marca trevigiana, un cambio di finitura può modificare prezzo, foto e tempi. Colleghiamo ogni combinazione al suo codice per evitare ordini ambigui.'],
      ['Un percorso dedicato ai negozi', 'Un negozio che sta preparando l’esposizione può salvare una selezione e chiedere campioni. Se i prezzi all’ingrosso sono riservati, li mostriamo solo dopo l’approvazione dell’account.'],
      ['Una prova prima di aprire le vendite', 'Simuliamo due acquisti dell’ultimo pezzo, uno dal sito e uno in showroom. Il test chiarisce quando scalare la giacenza e come avvisare il secondo cliente se il prodotto va riordinato.'],
    ],
    project: ['Olio di Valeria', 'ecommerce-personalizzato-di-olio-di-valeria', 'Abbiamo integrato i pagamenti Stripe in un negozio con oltre 20 pagine di contenuti. Il progetto mostra come affiancare il racconto di un prodotto alla vendita diretta.'],
    related: ['Progettare un e-commerce su misura', '/servizi/e-commerce'],
    faq: [
      ['Posso partire con un catalogo e aggiungere i pagamenti dopo?', 'Sì. Definiamo da subito codici, varianti e unità di vendita. Quando saranno pronti listini e regole di spedizione potremo attivare carrello e pagamenti sulle schede esistenti.'],
      ['Come gestisco il ritiro in negozio a Treviso?', 'Possiamo mostrare solo i punti di ritiro disponibili per la variante scelta. Il cliente riceve una conferma quando il negozio ha preparato il prodotto.'],
      ['Come stimate il costo di un negozio online?', 'Partiamo da un prodotto semplice e da quello con più varianti. Valutiamo poi listini, pagamenti, zone di spedizione e frequenza di sincronizzazione del magazzino.'],
    ],
    prompt: 'Vendi a privati, negozi o entrambi?',
    message: 'Vorrei valutare un catalogo online per la mia attività a Treviso.',
  },
  venezia: {
    focus: 'Ospitalità, ristorazione e prenotazioni',
    description: 'Studio Faraj crea siti multilingua per hotel, ristoranti e attività di Venezia e Mestre. Indicazioni per arrivare, disponibilità e prenotazioni dirette da mobile.',
    lead: 'Per hotel e ristoranti di Venezia e Mestre realizziamo siti multilingua che accompagnano l’ospite dalla ricerca alla prenotazione. Date, disponibilità e percorso per raggiungerti restano facili da trovare anche dal telefono.',
    example: 'Richiesta di soggiorno',
    fields: [['Arrivo', 'Venerdì, dopo le 22'], ['Soggiorno', '2 ospiti, 3 notti'], ['Punto di partenza', 'Venezia Santa Lucia'], ['Lingua di risposta', 'Inglese']],
    heading: 'Dalla prenotazione alla porta della struttura',
    steps: [
      ['Orientare chi arriva per la prima volta', 'Per una struttura nel centro storico mostriamo la fermata di riferimento, il tratto a piedi e gli eventuali ponti sul percorso. A Mestre possono essere più utili una foto dell’ingresso e le indicazioni per il parcheggio.'],
      ['Conservare date e lingua', 'Se il sistema di prenotazione lo consente, passiamo al calendario le date e la lingua già scelte. Verifichiamo il percorso su smartphone fino al riepilogo, incluse condizioni e orari di arrivo.'],
      ['Gestire le richieste fuori orario', 'Per un arrivo serale distinguiamo la camera confermata dalla richiesta di check-in tardivo. L’ospite sa cosa è già prenotato e per cosa deve aspettare una risposta.'],
    ],
    project: ['Bella Napoli Da Luigi a Würzburg', 'menu-digitale-ristorante-bella-napoli-da-luigi-a-wrzburg', 'Per il ristorante in Germania abbiamo realizzato un menu digitale che presenta l’offerta e facilita le prenotazioni. È un esempio per chi vuole collegare la scelta del piatto alla richiesta di un tavolo.'],
    related: ['Progettare il percorso di prenotazione da mobile', '/servizi/design-ui-ux'],
    faq: [
      ['Posso mantenere il sistema di prenotazione del mio hotel?', 'Verifichiamo se offre un collegamento diretto, un calendario integrabile o API. Se il pagamento avviene su un dominio esterno, controlliamo quali conferme il sistema può restituire al sito.'],
      ['Quali pagine traduco per prime?', 'Parti da ciò che serve per decidere e arrivare. Per un albergo a Venezia sono camere, prezzi e condizioni, prenotazione, indicazioni di viaggio e conferme. Scegli le lingue in base alle richieste che ricevi.'],
      ['Come misuro le prenotazioni dirette?', 'Conta le conferme registrate dal sistema di prenotazione e separa le cancellazioni. Se puoi misurare soltanto i clic sul calendario, tienili distinti dalle prenotazioni concluse.'],
    ],
    prompt: 'Come prenotano oggi i tuoi ospiti?',
    message: 'Vorrei un sito multilingua per ricevere prenotazioni a Venezia o Mestre.',
  },
  verona: {
    focus: 'Fiere, distribuzione e contatti commerciali',
    description: 'Realizzazione di siti web a Verona per aziende che espongono in fiera. Cataloghi multilingua, appuntamenti allo stand e richieste ai distributori con Studio Faraj.',
    lead: 'Per le aziende che espongono a Verona creiamo siti che restano utili prima e dopo la fiera. Il visitatore può prenotare un incontro, ritrovare il prodotto visto allo stand e chiedere un’offerta al referente del suo mercato.',
    example: 'Appuntamento in fiera',
    fields: [['Visitatore', 'Distributore estero'], ['Interesse', 'Linea professionale'], ['Preferenza', 'Secondo giorno, mattina'], ['Referente', 'Ufficio export']],
    heading: 'Cosa trova chi scansiona il codice sullo stand?',
    steps: [
      ['Prima della fiera', 'Prepariamo una pagina con padiglione, stand, prodotti esposti e orari disponibili. Chi arriva a Verona per una sola giornata può concordare un incontro con il commerciale che parla la sua lingua.'],
      ['Durante la visita', 'Un codice QR accanto al prodotto apre la scheda nella lingua scelta. Lasciamo la scheda tecnica accessibile e chiediamo i dati di contatto quando il visitatore vuole un campione o un preventivo.'],
      ['A evento concluso', 'Manteniamo attivo il collegamento stampato e sostituiamo il calendario dello stand con la richiesta di appuntamento a distanza. Inoltriamo al referente anche prodotto e mercato di interesse.'],
    ],
    project: ['GS Costruzioni & Ristrutturazioni a Monte Carasso', 'sito-web-per-impresa-di-ristrutturazioni-in-ticino-gs-costruzioni-ristrutturazioni', 'Per l’impresa del Ticino abbiamo sviluppato un sito multilingua con preventivi online e area amministrativa. Il caso mostra come raccogliere richieste in più lingue e gestirle in un unico spazio.'],
    related: ['Misurare le campagne e le richieste commerciali', '/servizi/seo-marketing'],
    faq: [
      ['Serve un dominio per ogni fiera a Verona?', 'Di solito basta una pagina sul dominio aziendale. Usa un indirizzo stabile se la manifestazione si ripete e aggiorna date, stand e appuntamenti per ogni edizione.'],
      ['Come distinguo i contatti dello stand da quelli del catalogo?', 'Assegna collegamenti distinti ai codici QR e registra la provenienza della richiesta nel gestionale. Confronta gli appuntamenti svolti e le offerte inviate per ciascun supporto.'],
      ['Cosa possiamo pubblicare se manca poco alla fiera?', 'Diamo precedenza a posizione dello stand, prodotti principali, lingue indispensabili e richiesta di incontro. Prima di stampare il materiale proviamo il QR su più telefoni.'],
    ],
    prompt: 'Qual è la data del prossimo evento?',
    message: 'Vorrei presentare i nostri prodotti e fissare appuntamenti in fiera a Verona.',
  },
  milano: {
    focus: 'Cataloghi e gestionali per la vendita',
    description: 'Creazione di siti web a Milano con cataloghi aggiornabili, gestionali e richieste dirette. Guarda il progetto MiniCar e chiedi un preventivo a Studio Faraj.',
    lead: 'Per le imprese di Milano realizziamo siti con cataloghi aggiornabili dal team di vendita. Per MiniCar di Ali Ibrahim, concessionaria milanese, abbiamo sviluppato un sito con area riservata ed email automatiche. Seguiamo il progetto da Padova, anche interamente da remoto.',
    example: 'Richiesta dal catalogo',
    fields: [['Veicolo', 'Utilitaria automatica'], ['Riferimento', 'Scheda 128'], ['Richiesta', 'Prova su strada'], ['Preferenza', 'Sabato mattina']],
    heading: 'Come gestire un catalogo che cambia ogni giorno',
    steps: [
      ['Pubblicare una sola volta', 'Per una concessionaria di Milano che usa già un gestionale, verifichiamo da dove arrivano foto, prezzo e disponibilità. Un codice stabile permette di riconoscere la stessa auto anche quando cambia il prezzo.'],
      ['Passare il contesto al venditore', 'Una richiesta di prova deve riportare la scheda di partenza. Il commerciale può controllare se il mezzo è disponibile prima di proporre un orario, senza dover chiedere di nuovo marca e modello.'],
      ['Gestire il link dopo la vendita', 'Chi riapre una scheda salvata deve capire subito se l’auto è venduta. Possiamo mostrare alternative disponibili e disattivare la richiesta di prova sul mezzo uscito dal catalogo.'],
    ],
    project: ['MiniCar di Ali Ibrahim a Milano', 'sito-web-e-gestionale-per-concessionaria-auto-usate-minicar-di-ali-ibrahim', 'Il team della concessionaria aggiorna il catalogo in autonomia dall’area riservata. Nel caso studio trovi il sito pubblico, il gestionale e il ruolo delle email automatiche.'],
    related: ['AutoScout24, Subito o sito proprio per la concessionaria?', '/blog/autoscout24-subito-o-sito-proprio-concessionaria-auto'],
    faq: [
      ['Avete una sede a Milano?', 'La sede di Studio Faraj è a Padova. Per i clienti di Milano possiamo lavorare a distanza, condividendo prototipi, prove del catalogo e formazione con chi pubblica le schede.'],
      ['Un sito su misura può affiancare AutoScout24 e Subito?', 'Sì. Puoi mantenere gli annunci sui portali e usare il sito per spiegare controlli, garanzie e servizi della concessionaria. Per sincronizzare gli annunci verifichiamo gli accessi e i formati consentiti da ciascun portale.'],
      ['Quanto costa collegare un sito al gestionale?', 'Dipende dal formato dei dati, dalla frequenza degli aggiornamenti e dalla necessità di scrivere anche nel gestionale. Un esempio di esportazione senza dati dei clienti ci permette di distinguere l’importazione iniziale dalla sincronizzazione continua.'],
    ],
    prompt: 'Dove aggiorni oggi il catalogo?',
    message: 'Vorrei un sito con catalogo aggiornabile dal nostro team a Milano.',
  },
};
