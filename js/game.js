function getCurrentYear() {
  const currentYear = new Date().getFullYear();
  document.getElementById('current-year').textContent = currentYear;
}

window.addEventListener('load', () => {
  getCurrentYear()

  // Read the randomized riddle index array from localStorage.
  let randomizedRiddles = JSON.parse(window.localStorage.getItem("riddles_in_the_dark")) || []
  if (randomizedRiddles.length === 0) {
    // This is either the first time we visit this page or we are out of riddles, so we must create a new randomized storage
    randomizedRiddles = getRandomIndexList()
  }
  // Set the current riddle from the first index in the randomized array
  currentRiddle = riddles[randomizedRiddles[0]]
  // Remove the current riddle index
  randomizedRiddles.splice(0, 1)
  // Save new array to localStorage for next time
  window.localStorage.setItem("riddles_in_the_dark", JSON.stringify(randomizedRiddles))

  pointsEl.textContent = window.localStorage.getItem('points') ?? 0
  potentialPointsEl.textContent = window.localStorage.getItem('potential_points') ? parseInt(window.localStorage.getItem('potential_points')) + 1 : 1
  window.localStorage.setItem('potential_points', potentialPointsEl.textContent)

  questionEl.textContent = currentRiddle.question
  questionEl.style.top = verticalPositions[theRandomVerticalIndex]
  questionEl.classList.add(horizontalPositions[theRandomHorizontalIndex])

  placeholderEl.classList.add('hidden')
  sceneFrame.classList.remove('hidden')
  sceneFrame.classList.add('block')

  // Play beginning sound (if audio permission is on)
  const beginningSoundIndex = Math.floor(Math.random() * beginningSounds.length)
  setTimeout(()=> {
    playSound(beginningSounds[beginningSoundIndex].name, beginningSounds[beginningSoundIndex].type)
  }, 500)


  // initiate timer
  timer = new Timer();
  timer.start();
  setInterval(() => {
    const timeInSeconds = Math.round(timer.getTime() / 1000)
    timerEl.textContent = timeInSeconds
  }, 100)
})

let timer = null
const timerEl = document.getElementById('time')

let currentRiddle = null // Declaration of current riddle. Will be overridden in the load function above

const verticalPositions = [
  '2%', '75%', '78%', '44%', '59%', '15%', '23%', '65%', '55%'
]
const horizontalPositions = ['text-center', 'text-left', 'text-right']
const scene = document.getElementById('scene')
const sceneFrame = document.getElementById('scene-frame')
const placeholderEl = document.getElementById('placeholder')
const questionEl = document.getElementById('current-question')
const riddleAnswerForm = document.getElementById('answer-form')
const answerInput = document.getElementById('riddle-answer')
const responseEl = document.getElementById('response')

// Get user's mode preferences
const modeCheckboxEl = document.getElementById('wipe-mode')
const wipeModeOn = JSON.parse(window.localStorage.getItem('wipe_mode_on'))
if (wipeModeOn) {
  modeCheckboxEl.checked = true
} else {
  modeCheckboxEl.checked = false
}

modeCheckboxEl.addEventListener('change', (e) => {
  if (e.target.checked) {
    window.localStorage.setItem('wipe_mode_on', true)
  } else {
    window.localStorage.setItem('wipe_mode_on', false)
  }
})

// Draw mask over room
var room = document.getElementById('room'),
  roomCanvas = room.getContext('2d'),
  brushRadius = 300,
  img = new Image()
img.src = 'images/cover.gif'
img.onload = function () {
  roomCanvas.drawImage(img, 0, 0, room.width, room.height)
  roomCanvas.font = '16px Arial'
  roomCanvas.fillStyle = 'yellow'
  roomCanvas.fillText('look around for the riddle', 10, 50)
}

// Image for drawing flash-light area
const flashArea = new Image()
flashArea.src = 'images/flash-area.png'

// Get current score and display it
const pointsEl = document.getElementById('points')
const potentialPointsEl = document.getElementById('potential-points')

// Grab elements needed for displaying riddle and add the riddle's question
const theRandomVerticalIndex = Math.floor(Math.random() * verticalPositions.length)
const theRandomHorizontalIndex = Math.floor(Math.random() * horizontalPositions.length)

const submitButton = document.getElementById('submit')
const newRiddleButton = document.getElementById('new-riddle')
const giveUpButton = document.getElementById('give-up')
const resetScoreButton = document.getElementById('reset-score')
let answerIndex = -1

riddleAnswerForm.addEventListener('submit', (e) => {
  e.preventDefault()

  // removes "a " or "an " if present at the start of a user's answer
  const userAnswer = answerInput.value.trim().toLowerCase();
  if (userAnswer.length > 1) {
    const aCheck = userAnswer.slice(0, 2)
    if (aCheck === "a ") {
        userAnswer = userAnswer.slice(2)
    }
  }
  if (userAnswer.length > 2) {
    const aCheck = userAnswer.slice(0, 3)
    if (aCheck === "an ") {
        userAnswer = userAnswer.slice(3)
    }
  }

  const answerIndex = currentRiddle.answer.indexOf(userAnswer)
  if (answerIndex !== -1) {
    timer.stop()
    responseEl.classList.remove('text-red-500')
    responseEl.classList.add('text-black', 'pt-4')
    responseEl.textContent = `congratulations, smarty pants! ${currentRiddle.answer[answerIndex]} is correct & you solved it in ${Math.round(timer.getTime() / 1000)} seconds!`
    giveUpButton.classList.add('hidden')
    riddleAnswerForm.classList.add('hidden')
    const newPoints = parseInt(pointsEl.textContent) + 1
    pointsEl.textContent = newPoints
    window.localStorage.setItem('points', newPoints)
    playSound('correct')
    newRiddleButton.focus()
  } else {
    responseEl.classList.remove('text-black', 'pt-4')
    responseEl.classList.add('text-red-500')
    responseEl.textContent = 'sorry, not what I was looking for. try again.'
    playSound('wrong')
  }
})

answerInput.addEventListener('input', () => {
  if (answerInput.value.length > 0) {
    submitButton.disabled = false
    submitButton.classList.remove('bg-gray-500', 'cursor-not-allowed')
    submitButton.classList.add('bg-black', 'hover:bg-gray-800', 'focus:bg-gray-600')
  } else {
    submitButton.classList.remove('bg-black', 'hover:bg-gray-800', 'focus:bg-gray-600')
    submitButton.classList.add('bg-gray-500', 'cursor-not-allowed')
    submitButton.disabled = true
  }
})

newRiddleButton.addEventListener('click', () => {
  playSound('getanother')
  window.localStorage.setItem('potential_points', potentialPointsEl.textContent)
  setTimeout(()=> {
      window.location.reload()
  }, 500)
})

const vowels = ['a', 'e', 'i', 'o', 'u']
giveUpButton.addEventListener('click', () => {
  giveUpButton.classList.add('hidden')
  playSound('giveup')
  riddleAnswerForm.classList.add('hidden')
  responseEl.classList.add('pt-4')
  responseEl.textContent = `ok, better luck next time...`
  setTimeout(() => {
      responseEl.textContent = `the answer you seek is a${vowels.includes(currentRiddle.answer[0][0].toLowerCase()) ? 'n' : ''} ${currentRiddle.answer[0]}.`
      newRiddleButton.focus()
  }, 1500)
})

resetScoreButton.addEventListener('click', () => {
  window.localStorage.setItem('potential_points', 0)
  window.localStorage.setItem('points', 0)
  potentialPointsEl.textContent = 0
  pointsEl.textContent = 0
  setTimeout(() => {
    window.location.reload()
  }, 300)
})

room.addEventListener("mousemove", function (e) {
  const brushPos = getBrushPos(e.clientX, e.clientY)
  if (detectLeftButton(e) == 1) {
    drawDot(brushPos.x, brushPos.y)
  }
}, false);

room.addEventListener("touchmove", function (e) {
  e.preventDefault();
  const touch = e.targetTouches[0]
  if (touch) {
    const brushPos = getBrushPos(touch.pageX, touch.pageY)
    drawDot(brushPos.x, brushPos.y)
  }
}, false);

function detectLeftButton(event) {
  if ('buttons' in event) {
    return event.buttons === 1
  } else if ('which' in event) {
    return event.which === 1
  } else {
    return event.button === 1
  }
}

function getBrushPos(xRef, yRef) {
  const roomRect = room.getBoundingClientRect()
  return {
    x: Math.floor((xRef - roomRect.left) / (roomRect.right - roomRect.left) * room.width),
    y: Math.floor((yRef - roomRect.top) / (roomRect.bottom - roomRect.top) * room.height)
  };
}

function drawDot(mouseX, mouseY) {
  const brushScale = Math.min(1, 650 / room.getBoundingClientRect().width)
  // Flashlight mode
  if (!modeCheckboxEl.checked) {
    brushRadius = 300
    roomCanvas.globalCompositeOperation = "source-over";
    roomCanvas.drawImage(img, 0, 0, room.width, room.height)
    roomCanvas.font = '16px Arial'
    roomCanvas.fillStyle = 'yellow'
    roomCanvas.fillText('look around for the riddle', 10, 50)
  // Wipe mode
  } else {
    brushRadius = 200
  }
  roomCanvas.globalCompositeOperation = "destination-out"
  roomCanvas.drawImage(flashArea, mouseX - 220 * brushScale, mouseY - 220 * brushScale, brushRadius * brushScale, brushRadius * brushScale)
}
// Function for creating a list of randomized indexes of riddles
function getRandomIndexList() {
  let allRiddles = riddles.map((_, idx) => idx)
  let n = allRiddles.length
  let result = []
  for (let i = 0; i < n; i++) {
      let randomValue = Math.floor(Math.random() * allRiddles.length) // Pick out a random index from all riddles array
      result.push(allRiddles[randomValue])
      allRiddles.splice(randomValue, 1) // Remove the picked index from list to not be used again
  }
  return result
}
