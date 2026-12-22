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
const globalText = $("<p>")
const gameButtons = $(".game__buttons")
const globalButton = $("<button type=button>")
globalButton.addClass("button")

const randomNumberSelector = () => {
    let randomNumber = Math.floor(Math.random() * soundsArray.length)
    let randomNote = soundsArray[randomNumber]
    console.log(randomNote)
    const note = $(`<audio controls> <source src=${randomNote[1]} type=audio/mp3>`)
    gameArea.append(note)
}
const startButton = () => {
    const gameStartButton = globalButton.clone()
    gameStartButton.text("Start game")
    gameStartButton.attr('id', 'start-button')
    inputArea.append(gameStartButton)
}

const guessButtons = () => {
    $(soundsArray).each((index, item)=> {
        console.log(index)
        console.log(item)
        const noteButton = globalButton.clone()
        noteButton.attr('id', `${item[0]}`)
        noteButton.text(`${item[0]}`)
        gameButtons.append(noteButton)
    })
}

const gameInfoText = () => {
    const infoText = globalText.clone()
    infoText.text(`
    Welcome to guitar note guessing game. Games idea is simple. 
    Site selectes random note which then plays and your job is to guess what that note is.
    `);
    infoText.addClass("bread__text input")
    infoText.attr('id', 'info-text')
    $(".main__header").prepend(infoText);
}

const gamePlayText = ()=> {
    const guessNoteText = globalText.clone()
    guessNoteText.text('Guess the right note, that is being played!')
    guessNoteText.addClass("bread__text")
    guessNoteText.attr('id', 'note-text')
    $(".main__header").append(guessNoteText);
}

const startCycle = ()=> {
    for (let i = 0; i < 1; i++) {
        startButton()
    }
}

gameInfoText()
startCycle()

$("#start-button").on("click", ()=> {
    $("#start-button").addClass("hidden")
    $(".bread__text").addClass("hidden")
    $(".game").removeClass("hidden")
    gamePlayText()
    randomNumberSelector()
    guessButtons()
})

})