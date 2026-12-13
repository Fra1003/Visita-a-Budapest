BUDAPEST - versione con modifiche condivise online

Questa cartella contiene il sito e la funzione di salvataggio per Cloudflare Pages.

Configurazione necessaria in Cloudflare Pages:
1. Collega questo progetto a un repository GitHub (o carica questi file in un nuovo repository).
2. In Workers & Pages crea un namespace KV chiamato, ad esempio, BUDAPEST_DATA_STORE.
3. Nelle impostazioni del progetto Pages > Settings > Functions > KV namespace bindings, aggiungi il binding con Variable name: BUDAPEST_DATA e seleziona il namespace creato.
4. In Settings > Variables and Secrets aggiungi EDIT_PASSWORD come secret e scegli una password che condividerete solo voi.
5. Fai un nuovo deploy.

La lettura dei dati è pubblica per chi apre il sito; la scrittura richiede la password di modifica. Il sito chiede la password quando si salva la prima modifica e la conserva solo per la sessione corrente.

Immagine di sfondo del titolo: panorama del Danubio da budapest.org; è caricata tramite URL esterno, quindi richiede connessione Internet e che l immagine resti disponibile sul sito sorgente.
