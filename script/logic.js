$(()=>{
const soundsArray = [
    ["A-note", "./audio/A-note.mp3"],
    ["B-note", "./audio/B-note.mp3"],
    ["D-note", "./audio/D-note.mp3"],
    ["E-note", "./audio/E-note.mp3"],
    ["G-note", "./audio/G-note.mp3"]    
];
const gameArea = $(".game")
const inputArea = $(".start")

const randomNumberSelector = () => {
    let randomNumber = Math.floor(Math.random() * soundsArray.length)
    let randomNote = soundsArray[randomNumber]
    console.log(randomNote)
    const note = $(`<audio controls> <source src=${randomNote[1]} type=audio/mp3>`)
    gameArea.append(note)
}

const inputAreaButton = $("<button id=start-button type=button>")
inputAreaButton.addClass("button")
inputAreaButton.text("Start game")
inputArea.append(inputAreaButton)

const gameInfoText = $("<p>"); 
gameInfoText.text(`
    Welcome to guitar note guessing game. Games idea is simple. 
    Site selectes random note which then plays and your job is to guess what that note is.
    `);
gameInfoText.addClass("bread__text input")
$(".main__header").prepend(gameInfoText);

$("#start-button").click(function() {
    $("#start-button").addClass("hidden")
    $(".bread__text").addClass("hidden")
    $(".game").removeClass("hidden")
    randomNumberSelector()
})

})