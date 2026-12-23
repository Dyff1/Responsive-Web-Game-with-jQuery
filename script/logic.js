$(()=>{
const soundsArray = [
    ["A-note", "./audio/A-note.mp3", false],
    ["B-note", "./audio/B-note.mp3", false],
    ["D-note", "./audio/D-note.mp3", false],
    ["E-note", "./audio/E-note.mp3", false],
    ["G-note", "./audio/G-note.mp3", false]    
];
let randomNote = "";
const gameArea = $(".game")
const inputArea = $(".start")
const globalText = $("<p>")
const gameButtons = $(".game__buttons")
const globalButton = $("<button type=button>")
globalButton.addClass("button")

const randomNoteSelector = () => {
    let randomNumber = Math.floor(Math.random() * soundsArray.length)
    randomNote = soundsArray[randomNumber]
    console.log(`Random note is ${randomNote}`)
    const note = $(`<audio controls> <source src=${randomNote[1]} type=audio/mp3>`)
    gameArea.append(note)
}

const startButton = () => {
    const gameStartButton = globalButton.clone()
    gameStartButton.text("Start game")
    gameStartButton.attr('id', 'start-button')
    inputArea.append(gameStartButton)
}

const resultsTextCreation = () => {
    const wrongGuess = globalText.clone()
    wrongGuess.attr('id', 'wrong-guess')
    wrongGuess.addClass("bread__text hidden")
    const rightGuess = globalText.clone()
    rightGuess.attr('id', 'right-guess')
    rightGuess.addClass("bread__text hidden")
    wrongGuess.text("Guess is wrong!")
    rightGuess.text("Guess is right!")
    $(".main__header").append(wrongGuess, rightGuess)
}

const guessButtons = () => {
    $(soundsArray).each((index, item)=> {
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

const gamePlayText = () => {
    const guessNoteText = globalText.clone()
    guessNoteText.text('Guess the right note, that is being played!')
    guessNoteText.addClass("bread__text")
    guessNoteText.attr('id', 'note-text')
    $(".main__header").append(guessNoteText);
}

const resultsText = (state) => {
    if (state === false) {
        $("#wrong-guess").removeClass("hidden")
    } else if (state === true) {
        $("#wrong-guess").addClass("hidden")
        $("#right-guess").removeClass("hidden")
    }
}

const noteMatch = () => {
    //I thougt i needed this function but while building this note matching functionality it's not nessecery. I keep it tho for now!
    $(".game__buttons").children().each((index, item)=> {
        if ($(item).attr("id") === randomNote[0]) {
            console.log(`${randomNote[0]} is a match`)
            randomNote[2] = true
        }
    })

    $(".game__buttons").children().on("click", (object)=> {
        console.log("Click")
        if ($(object.target).attr("id") === randomNote[0]) {
            resultsText(true)
            console.log("Match!")
        } else {
            resultsText(false)
            console.log("Wrong")
        }
    })
}

const startCycle = ()=> {
    for (let i = 0; i < 1; i++) {
        startButton()
        resultsTextCreation()
    }
}

gameInfoText()
startCycle()

$("#start-button").on("click", ()=> {
    $("#start-button").addClass("hidden")
    $(".bread__text").addClass("hidden")
    $(".game").removeClass("hidden")
    gamePlayText()
    randomNoteSelector()
    guessButtons()
    noteMatch()
    console.log($(".game__buttons").children())
})


})