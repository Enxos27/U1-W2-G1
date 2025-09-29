/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.

/* RISPOSTA
 I principali tipi di datatype in JavaScript sono:
 - Datatype di tipo String --> Sono delle lettere, parole o frasi che andranno inserite dentro il contenitore tra "" o ''
 - Datatype di tipo Numerico --> Sono dei numeri, che possono essere positivi, negativi, interi e decimali come: 1 ; 10 ; -10 ; 10.50; -12.10
 - Datatype di tipo Booleano --> Hanno come valore o true (vero) o false (falso)
 - Datatype di tipo Undefined --> Hanno un valore non ancora definito
 - Datatype di tipo null --> Hanno come valore il niente, non uno 0 o uno spazio vuoto, ma proprio nulla, come dal loro nome "null"
*/
//Esempi di dichiarazioni

let Nome = "Mario"; //string
let anni = 10; //number
let faFreddo = si; //boolean
let pippo; //undefined
let hoSoldi = null; //null

/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

/* RISPOSTA */
let myName = "Vincenzo";

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

/* RISPOSTA */
let n1 = 12;
let n2 = 20;

let somma = n1 + n2;
Console.log("La somma è: ", somma);

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

/* RISPOSTA */

let x = 12;

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/

/* RISPOSTA */

//Assegnazione nuovo valore a myName
myName = "Calvaruso";

//Riassegnare valore ad un const

// (Commento per poter continuare il codice)
// const colorePreferito = "green";
colorePreferito = "red".Console.log(colorePreferito); //Segnerà un errore

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

/* RISPOSTA */

let somma2 = x - 4;

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/

/* RISPOSTA */
let name1 = "john";
let name2 = "John";

// Controllo se sono diversi
console.log(name1 !== name2); // true, perché la J maiuscola rende le stringhe diverse

// Oppure: verifico che NON siano uguali
console.log(name1 === name2); // false

// EXTRA

// Converto entrambe in minuscolo grazie al metodo .toLowerCase() che imposta tutte le lettere in minuscolo
console.log(name1.toLowerCase() === name2.toLowerCase()); // true
