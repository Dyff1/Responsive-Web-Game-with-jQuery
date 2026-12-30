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
let nameTag = "";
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

const gamerTagCreation = () => {
    const tagButton = $("<input type=text>").attr('placeholder', 'Your gamertag','id', 'gamer-tag').addClass("user__input hidden")
    $(".content").append(tagButton)
}

const attempsTextCreation = () => {
    const attempText = globalText.clone()
    attempText.html(`Total attemps <br> <p id="point">${attemps}`).attr('id', 'attemps-text').addClass("attemps__text")
    $(".attemps").append(attempText)
}

const startButtonCreation = () => {
    const gameStartButton = globalButton.clone()
    gameStartButton.text("Start game").attr('id', 'start-button')
    inputArea.append(gameStartButton)
}

const againButtonCreation = () => {
    console.log("creating again button..")
    const playAgain = globalButton.clone()
    playAgain.text("Play again?").attr('id', 'again-button').addClass("hidden")
    inputArea.append(playAgain)
}

const guessButtons = () => {
    $(soundsArray).each((index, item)=> {
        let noteButton = globalButton.clone()
        noteButton.attr('id', `${item[0]}`).text(`${item[0]}`)
        $(".game__buttons").append(noteButton)
    })
}

const attempsButtonCreation = () => {
    const attempsButtonCreation = globalButton.clone()
    attempsButtonCreation.text("Show attemps").attr('id', 'attemp-button').addClass("attemps__button hidden")
    $(".attemps").append(attempsButtonCreation)
}

const resultsTextCreation = () => {
    const wrongGuess = globalText.clone()
    const rightGuess = globalText.clone()
    wrongGuess.text("Guess is wrong!").attr('id', 'wrong-guess')
    rightGuess.text("Guess is right!").attr('id', 'right-guess')
    $(".main__header").append(wrongGuess, rightGuess)
}

const gameInfoText = () => {
    const infoText = globalText.clone()
    infoText.text(`
    Welcome to guitar note guessing game. Games idea is simple. 
    Site selectes random note which then plays and your job is to guess what that note is.
    `);
    infoText.addClass("input").removeClass("hidden").attr('id', 'info-text')
    $(".main__header").prepend(infoText);
}

const gamePlayText = () => {
    const guessNoteText = globalText.clone()
    guessNoteText.text(`Guess the right note ${nameTag}, that is being played!`).attr('id', 'note-text').removeClass("hidden")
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
        attemps++
    }
}

const noteMatch = () => {
    $(".game__buttons").children().on("click", (object)=> {
        if ($(object.target).attr("id") === randomNote[0]) {
            resultsText(true)
            $("#right-guess").removeClass("hidden")
            $(".game__buttons").slideUp(2000)
            $("#note-text").fadeOut(2000)
            $("#again-button").show(2000)
        } else {
            resultsText(false)
        }
    })
}

const gamerTag = () => {
    let isTagCreated = false
    $(".user__input").removeClass("hidden")
    $(".user__input").on("input", ()=> {
        let nameTagText = globalText
        nameTagText.removeClass("hidden")
        nameTag = ($(".user__input").val())
        nameTagText.text(`Welcome ${nameTag}`)
        console.log(nameTagText)
        $(".main__header").append(nameTagText)
    })
}

const startCycle = ()=> {
    for (let i = 0; i < 1; i++) {
        startButtonCreation()
        gamerTagCreation()
        gamerTag()
        resultsTextCreation()
        attempsTextCreation()
        attempsButtonCreation()
        againButtonCreation()
    }
}

gameInfoText()
startCycle()

$("#start-button").on("click", ()=> {
    if (nameTag === "") {
        nameTag = "Player"
    }
    $("#start-button, .bread__text").addClass("hidden")
    $(".game, #attemp-button").removeClass("hidden")
    $(".user__input").hide()
    gamePlayText()
    randomNoteSelector()
    guessButtons()
    noteMatch()
})

$("#attemp-button").on("click", ()=> {
    $("#attemps-text").toggleClass("hidden")
})

$("#again-button").on("click", ()=> {
    $("#right-guess").addClass("hidden")
    $("#again-button").hide(2000)
    $(".game__buttons, audio").remove()
    $("#note-text").fadeIn(2000)
    randomNoteSelector()
    const gameButtons = $("<div class=game__buttons>")
    $(".content").append(gameButtons)
    guessButtons()
    noteMatch()
})

})