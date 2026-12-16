import { company as c } from '#lib/company.js';
import { languageCookie, type LegalTexts } from './shared.js';

const officeAddress = `${c.street}, ${c.postalCode} Belgrado, Serbia`;

export const it: LegalTexts = {
	officeAddress,
	registerName: 'Agenzia serba per i registri delle imprese (APR)',
	ui: {
		lastUpdated: 'Ultimo aggiornamento:',
		companyHeading: 'Dati societari',
		navLabel: 'Pagine legali',
		name: 'Ragione sociale',
		office: 'Sede legale',
		register: 'Registro',
		regNumber: 'Numero di registrazione (MB)',
		taxId: 'Codice fiscale (PIB)',
		established: 'Fondata',
		email: 'Email',
		privacyEmail: 'Contatto privacy'
	},

	privacy: {
		title: 'Informativa sulla privacy',
		description: `Come ${c.name} raccoglie, utilizza e protegge i dati personali su questo sito.`,
		intro:
			'La presente informativa spiega quali dati personali raccogliamo quando utilizzi questo sito, perché li raccogliamo e quali diritti hai. Raccogliamo il minimo indispensabile.',
		sections: [
			{
				heading: 'Titolare del trattamento',
				body: [
					`Il titolare del trattamento dei tuoi dati personali è ${c.name}, ${officeAddress} (numero di registrazione ${c.registrationNumber}, codice fiscale ${c.taxId}). Per qualsiasi domanda sulla privacy, scrivi a ${c.privacyEmail}.`
				]
			},
			{
				heading: 'Quali dati raccogliamo',
				body: [
					'Raccogliamo dati solo nei seguenti casi:',
					{
						list: [
							'Log del server. Quando apri una pagina, il server registra il tuo indirizzo IP, data e ora, la pagina richiesta, la pagina di provenienza e il tipo di browser. Succede automaticamente su qualsiasi sito.',
							'Messaggi che ci invii. Se ci contatti via email o tramite un modulo su questo sito, riceviamo il tuo nome, il tuo indirizzo email e il contenuto del messaggio, oltre ad altri dati che scegli di fornire.',
							'La lingua scelta. La lingua che selezioni viene ricordata in un cookie (vedi la Cookie policy).'
						]
					},
					'Non utilizziamo strumenti di analisi, pubblicità o tracciamento e non creiamo profili dei visitatori. Non chiediamo categorie particolari di dati (ad esempio dati sulla salute): ti preghiamo di non inviarceli.'
				]
			},
			{
				heading: 'Finalità e base giuridica',
				body: [
					{
						list: [
							'Log del server: per fornire il sito, mantenerlo sicuro e individuare errori. Base giuridica: il nostro legittimo interesse a un sito sicuro e funzionante.',
							"Messaggi: per risponderti e, se lo richiedi, preparare un'offerta o un contratto. Base giuridica: misure precontrattuali adottate su tua richiesta, oppure il nostro legittimo interesse a rispondere alle richieste.",
							'Obblighi di legge: quando la legge ci impone di conservare o trasmettere dati (ad esempio le norme contabili). Base giuridica: adempimento di un obbligo legale.'
						]
					},
					"Trattiamo i dati in conformità alla legge serba sulla protezione dei dati personali (Gazzetta Ufficiale della RS n. 87/2018) e, ove applicabile, al Regolamento generale sulla protezione dei dati dell'UE (GDPR, Regolamento (UE) 2016/679)."
				]
			},
			{
				heading: 'Per quanto tempo conserviamo i dati',
				body: [
					{
						list: [
							"Log del server: per un breve periodo, solo per il tempo necessario alla sicurezza e all'analisi degli errori, poi vengono cancellati.",
							"Messaggi: per il tempo necessario a gestire la tua richiesta e l'eventuale corrispondenza successiva, poi vengono cancellati, salvo che la legge ne imponga una conservazione più lunga.",
							`Cookie della lingua: fino a ${languageCookie.days} giorni, sul tuo dispositivo.`
						]
					}
				]
			},
			{
				heading: 'A chi comunichiamo i dati',
				body: [
					'Non vendiamo né affittiamo dati personali. Li condividiamo solo con:',
					{
						list: [
							'fornitori di hosting ed email, che li trattano per nostro conto e secondo le nostre istruzioni',
							'consulenti professionali (commercialisti, avvocati), quando necessario',
							'autorità pubbliche, quando richiesto dalla legge'
						]
					}
				]
			},
			{
				heading: 'Trasferimenti al di fuori della Serbia',
				body: [
					'Abbiamo sede in Serbia. Alcuni fornitori di servizi possono trattare i dati in altri Paesi. In tal caso ci avvaliamo solo di fornitori in Paesi con un livello di protezione adeguato o con garanzie adeguate, come le clausole contrattuali standard.'
				]
			},
			{
				heading: 'Sicurezza',
				body: [
					'Il sito è accessibile solo tramite connessione cifrata (HTTPS) e proteggiamo i dati da perdita e accessi non autorizzati con misure tecniche e organizzative. Tuttavia, nessuna trasmissione via internet è completamente sicura.'
				]
			},
			{
				heading: 'I tuoi diritti',
				body: [
					'Hai il diritto di:',
					{
						list: [
							'sapere quali dati abbiamo su di te e riceverne una copia',
							'chiedere la rettifica dei dati inesatti',
							'chiedere la cancellazione dei dati',
							'chiedere la limitazione del trattamento',
							'ricevere i tuoi dati in un formato portabile',
							'opporti al trattamento basato sul nostro legittimo interesse',
							'revocare in qualsiasi momento il consenso, quando il trattamento si basa sul consenso, senza pregiudicare il trattamento precedente'
						]
					},
					`Per esercitare questi diritti, scrivi a ${c.privacyEmail}. Rispondiamo entro 30 giorni.`
				]
			},
			{
				heading: 'Reclami',
				body: [
					"Puoi presentare un reclamo al Commissario per le informazioni di interesse pubblico e la protezione dei dati personali della Repubblica di Serbia (Bulevar kralja Aleksandra 15, Belgrado, www.poverenik.rs). Se vivi nell'UE, puoi rivolgerti anche all'autorità di controllo del tuo Paese (in Italia, il Garante per la protezione dei dati personali)."
				]
			},
			{
				heading: 'Minori',
				body: ['Questo sito non è rivolto a minori di 16 anni e non raccogliamo consapevolmente i loro dati.']
			},
			{
				heading: 'Link ad altri siti',
				body: [
					'Questo sito può contenere link ad altri siti. I rispettivi titolari sono responsabili delle proprie pratiche in materia di privacy.'
				]
			},
			{
				heading: 'Modifiche',
				body: ['Possiamo aggiornare la presente informativa. La data in alto indica la versione più recente.']
			}
		]
	},

	cookies: {
		title: 'Cookie policy',
		description: 'Quali cookie utilizza questo sito e perché.',
		intro:
			'I cookie sono piccoli file di testo che un sito salva nel tuo browser. Questo sito ne usa il meno possibile: uno solo, e solo per funzionare come ti aspetti.',
		sections: [
			{
				heading: 'Cookie che utilizziamo',
				body: [
					'Questo sito imposta un solo cookie:',
					{
						list: [
							`${languageCookie.name}: ricorda la lingua che hai scelto, così la visita successiva si apre in quella lingua. Impostato da questo sito (cookie di prima parte), tecnico, conservato fino a ${languageCookie.days} giorni.`
						]
					}
				]
			},
			{
				heading: 'Cosa non utilizziamo',
				body: [
					'Non utilizziamo cookie di analisi, pubblicitari, dei social network o di altro tracciamento, e nessuna terza parte imposta cookie tramite questo sito. Se in futuro aggiungeremo un cookie che richiede il tuo consenso, te lo chiederemo prima e aggiorneremo questa policy.'
				]
			},
			{
				heading: 'Gestire i cookie',
				body: [
					'Puoi cancellare o bloccare i cookie dalle impostazioni del browser. Se blocchi il cookie della lingua, il sito funziona comunque, ma potrebbe non ricordare la lingua scelta.'
				]
			},
			{
				heading: 'Ulteriori informazioni',
				body: [
					`Il modo in cui trattiamo i dati personali è descritto nell'Informativa sulla privacy. Domande: ${c.privacyEmail}.`
				]
			},
			{
				heading: 'Modifiche',
				body: ['Possiamo aggiornare la presente policy. La data in alto indica la versione più recente.']
			}
		]
	},

	terms: {
		title: 'Termini di utilizzo',
		description: "Le regole per l'utilizzo di questo sito.",
		intro: `I presenti termini si applicano a chiunque utilizzi questo sito, gestito da ${c.name}. Utilizzando il sito, li accetti.`,
		sections: [
			{
				heading: 'Chi siamo',
				body: [
					`${c.name}, ${officeAddress}, numero di registrazione ${c.registrationNumber}, codice fiscale ${c.taxId}. Contatto: ${c.email}.`
				]
			},
			{
				heading: 'Utilizzo del sito',
				body: [
					'Puoi utilizzare questo sito per finalità lecite, personali e professionali. Non è consentito:',
					{
						list: [
							'utilizzarlo in modo da violare la legge o danneggiare altri',
							'tentare accessi non autorizzati al sito, al server o ai dati',
							'disturbarne o sovraccaricarne il funzionamento, anche con richieste automatizzate',
							'copiarne i contenuti su larga scala con strumenti automatizzati'
						]
					}
				]
			},
			{
				heading: 'Contenuti e proprietà intellettuale',
				body: [
					"Tutti i contenuti di questo sito (testi, immagini, grafiche, loghi, design e codice) appartengono a noi o a chi ce li ha concessi in licenza e sono protetti dal diritto d'autore e dei marchi. Puoi consultarli e condividerne i link. Qualsiasi altro utilizzo, compresi copia, modifica o ripubblicazione, richiede il nostro consenso scritto."
				]
			},
			{
				heading: 'Accuratezza delle informazioni',
				body: [
					'Ci impegniamo a mantenere le informazioni del sito corrette e aggiornate, ma non possiamo garantirne completezza, esattezza o attualità. Sono informazioni di carattere generale, non consulenza professionale, e possono cambiare senza preavviso.'
				]
			},
			{
				heading: 'Disponibilità',
				body: [
					'Possiamo modificare, sospendere o interrompere il sito, o parti di esso, in qualsiasi momento. Non garantiamo che sia sempre disponibile o privo di errori.'
				]
			},
			{
				heading: 'Limitazione di responsabilità',
				body: [
					"Nei limiti consentiti dalla legge, non siamo responsabili per danni derivanti dall'utilizzo del sito o dall'affidamento sui suoi contenuti. Ciò non limita la responsabilità per dolo o colpa grave, né i diritti che ti spettano in base alle norme inderogabili a tutela dei consumatori."
				]
			},
			{
				heading: 'Link ad altri siti',
				body: [
					'I link ad altri siti sono forniti per comodità. Non abbiamo alcun controllo su di essi e non siamo responsabili dei loro contenuti.'
				]
			},
			{
				heading: 'Privacy',
				body: [
					"Il modo in cui trattiamo i dati personali è descritto nell'Informativa sulla privacy e nella Cookie policy."
				]
			},
			{
				heading: 'Modifiche ai termini',
				body: [
					'Possiamo aggiornare i presenti termini. La versione pubblicata sul sito si applica dalla data di pubblicazione, indicata in alto.'
				]
			},
			{
				heading: 'Legge applicabile e controversie',
				body: [
					'I presenti termini sono regolati dalla legge della Repubblica di Serbia. Per le controversie è competente il tribunale di Belgrado. Se sei un consumatore, mantieni la tutela prevista dalle norme inderogabili del Paese in cui vivi.'
				]
			}
		]
	},

	legal: {
		title: 'Note legali',
		description: `Veneto.app è una piattaforma digitale privata e indipendente, sviluppata e gestita da ${c.name}. Non è un sito ufficiale di alcun ente pubblico.`,
		intro: `Veneto.app è una piattaforma digitale privata e indipendente, sviluppata e gestita da ${c.name}.`,
		sections: [
			{
				heading: 'Non è un sito ufficiale',
				body: [
					'Non è un sito ufficiale della Regione del Veneto, di alcuna provincia o comune, del Governo italiano, dell’Unione europea, di enti del turismo, camere di commercio, agenzie di finanziamento o autorità di gestione.'
				]
			},
			{
				heading: 'Informazioni sui finanziamenti',
				body: ['Le informazioni sui finanziamenti sono fornite a scopo puramente informativo.']
			},
			{
				heading: 'Nessun risultato garantito',
				body: [
					'La registrazione, l’abbonamento o la pubblicazione di un’opportunità non garantiscono l’ammissibilità, l’approvazione della domanda, il finanziamento, l’investimento o risultati commerciali.'
				]
			},
			{
				heading: 'Accordi separati per i servizi',
				body: [
					'Servizi professionali, domande di finanziamento, consulenza, gestione dei progetti e implementazione tecnica sono soggetti ad accordi, ambiti e compensi separati.'
				]
			},
			{
				heading: "Diritto d'autore",
				body: [
					`Salvo diversa indicazione, tutti i contenuti di questo sito appartengono a ${c.name}. Vedi i Termini di utilizzo.`
				]
			},
			{
				heading: 'Contatti',
				body: [`Richieste generali: ${c.email}. Domande sulla privacy: ${c.privacyEmail}.`]
			}
		]
	}
};
