$(()=>{
    const soundsArray = [
    ["A-note", "./audio/A-note.mp3"],
    ["B-note", "./audio/B-note.mp3"],
    ["D-note", "./audio/D-note.mp3"],
    ["E-note", "./audio/E-note.mp3"],
    ["G-note", "./audio/G-note.mp3"]    
];

const gameInfoText = $("<p>"); 
gameInfoText.text(`
    Welcome to guitar note guessing game. Games idea is simple. 
    Site selectes random note which then plays and your job is to guess what that note is.
    Example answer would be: f-note. So type your answer in this way.
    `);
gameInfoText.addClass("bread__text input")
$(".main__header").prepend(gameInfoText);

const gameStartText = $("<p>"); 
gameStartText.text(`Are you ready to start the game?`)
gameStartText.addClass("bread__text input")
$(".main__header").append(gameStartText);
})