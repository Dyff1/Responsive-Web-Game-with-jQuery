$(()=>{
const soundsArray = [
    ["A-note", "./audio/A-note.mp3", false],
    ["B-note", "./audio/B-note.mp3", false],
    ["D-note", "./audio/D-note.mp3", false],
    ["E-note", "./audio/E-note.mp3", false],
    ["G-note", "./audio/G-note.mp3", false]    
];

let randomNote = "";
let attemps = 0;
const gameArea = $(".game")
const inputArea = $(".start")
const globalText = $("<p>")
const gameButtons = $(".game__buttons")
const globalButton = $("<button type=button>")
globalButton.addClass("button")
globalText.addClass("bread__text hidden")

const randomNoteSelector = () => {
    randomNote = ""
    let randomNumber = Math.floor(Math.random() * soundsArray.length)
    randomNote = soundsArray[randomNumber]
    console.log(`Random note is ${randomNote}`)
    const note = $(`<audio controls> <source src=${randomNote[1]} type=audio/mp3>`)
    gameArea.append(note)
}

const attempsTextCreation = () => {
    const attempText = globalText.clone()
    attempText.html(`Total attemps <br> <p id="point">${attemps}`)
    attempText.attr('id', 'attemps-text')
    attempText.addClass("attemps__text")
    $(".attemps").append(attempText)
}

const startButtonCreation = () => {
    const gameStartButton = globalButton.clone()
    gameStartButton.text("Start game")
    gameStartButton.attr('id', 'start-button')
    inputArea.append(gameStartButton)
}

const againButtonCreation = () => {
    console.log("creating again button..")
    const playAgain = globalButton.clone()
    playAgain.text("Play again?")
    playAgain.attr('id', 'again-button')
    playAgain.addClass("hidden")
    inputArea.append(playAgain)
}

const guessButtons = () => {
    $(soundsArray).each((index, item)=> {
        let noteButton = globalButton.clone()
        noteButton.attr('id', `${item[0]}`)
        noteButton.text(`${item[0]}`)
        $(".game__buttons").append(noteButton)
    })
}

const attempsButtonCreation = () => {
    const attempsButtonCreation = globalButton.clone()
    attempsButtonCreation.text("Show attemps")
    attempsButtonCreation.attr('id', 'attemp-button')
    attempsButtonCreation.addClass("attemps__button")
    $(".attemps").append(attempsButtonCreation)
}

const resultsTextCreation = () => {
    const wrongGuess = globalText.clone()
    wrongGuess.attr('id', 'wrong-guess')
    const rightGuess = globalText.clone()
    rightGuess.attr('id', 'right-guess')
    wrongGuess.text("Guess is wrong!")
    rightGuess.text("Guess is right!")
    $(".main__header").append(wrongGuess, rightGuess)
}

const gameInfoText = () => {
    const infoText = globalText.clone()
    infoText.text(`
    Welcome to guitar note guessing game. Games idea is simple. 
    Site selectes random note which then plays and your job is to guess what that note is.
    `);
    infoText.addClass("input")
    infoText.removeClass("hidden")
    infoText.attr('id', 'info-text')
    $(".main__header").prepend(infoText);
}

const gamePlayText = () => {
    const guessNoteText = globalText.clone()
    guessNoteText.text('Guess the right note, that is being played!')
    guessNoteText.attr('id', 'note-text')
    guessNoteText.removeClass("hidden")
    $(".main__header").append(guessNoteText);
}

const resultsText = (state) => {
    if (state === false) {
        $("#wrong-guess").removeClass("hidden")
        $("#point").empty()
        attemps++
        $("#point").append(attemps)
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
        if ($(object.target).attr("id") === randomNote[0]) {
            resultsText(true)
            console.log("Match!")
            $(".game__buttons").slideUp(2000)
            $("#note-text").fadeOut(2000)
            $("#again-button").delay(2000).fadeIn(0).queue(()=> {
                $("#again-button").removeClass("hidden")
            })
        } else {
            resultsText(false)
            console.log("Wrong")
        }
    })
}

const startCycle = ()=> {
    for (let i = 0; i < 1; i++) {
        startButtonCreation()
        resultsTextCreation()
        attempsTextCreation()
        attempsButtonCreation()
        againButtonCreation()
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

$("#attemp-button").on("click", ()=> {
    $("#attemps-text").toggleClass("hidden")
})

$("#again-button").on("click", ()=> {
    console.log("click??")
    $("#again-button").remove()
    $(".game__buttons").remove()
    $("#note-text").fadeIn(2000)
    $("audio").remove()
    randomNoteSelector()
    const gameButtons = $("<div class=game__buttons>")
    $(".content").append(gameButtons)
    guessButtons()
    againButtonCreation()
    $("#again-button").addClass("hidden")
    noteMatch()
})

})