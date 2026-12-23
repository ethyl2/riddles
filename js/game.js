function getCurrentYear() {
  const currentYear = new Date().getFullYear();
  document.getElementById('current-year').textContent = currentYear;
}

window.addEventListener('load', () => {
  getCurrentYear()

  // A shared link (?riddle=<id>) shows that riddle; otherwise take the next one
  currentRiddle = getRiddleFromUrl() ?? takeNextRiddle()
  setFacebookShareUrl(urlWithRiddle(currentRiddle.id))

  pointsEl.textContent = window.localStorage.getItem('points') ?? 0
  potentialPointsEl.textContent = window.localStorage.getItem('potential_points') ? parseInt(window.localStorage.getItem('potential_points')) + 1 : 1
  window.localStorage.setItem('potential_points', potentialPointsEl.textContent)

  questionEl.textContent = currentRiddle.question
  questionEl.style.top = verticalPositions[theRandomVerticalIndex]
  questionEl.classList.add(horizontalPositions[theRandomHorizontalIndex])

  placeholderEl.classList.add('hidden')
  sceneFrame.classList.remove('hidden')
  sceneFrame.classList.add('block')

  showClueImage(currentRiddle)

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

// Optional clue image: hidden under the mask like the riddle text, at a random
// spot that doesn't cover the question
const clueImageEl = document.getElementById('clue-image')
const CLUE_IMAGE_WIDTH_PERCENT = 15 // of the scene's width
const CLUE_IMAGE_GAP_PX = 8 // minimum space between the image and the question
const CLUE_IMAGE_MAX_TRIES = 50

function showClueImage(riddle) {
  if (!riddle.clueImage) return
  clueImageEl.onload = () => {
    clueImageEl.style.width = `${CLUE_IMAGE_WIDTH_PERCENT}%`
    clueImageEl.classList.remove('hidden')
    placeClueImage()
    // Text wraps differently at other widths, so move the image if it now overlaps
    window.addEventListener('resize', () => {
      if (clueImageOverlapsQuestion()) placeClueImage()
    })
  }
  clueImageEl.src = riddle.clueImage
}

function placeClueImage() {
  const sceneRect = scene.getBoundingClientRect()
  const imgWidth = sceneRect.width * CLUE_IMAGE_WIDTH_PERCENT / 100
  const imgHeight = imgWidth * clueImageEl.naturalHeight / clueImageEl.naturalWidth
  const maxLeft = Math.max(0, sceneRect.width - imgWidth)
  const maxTop = Math.max(0, sceneRect.height - imgHeight)

  let best = null
  for (let i = 0; i < CLUE_IMAGE_MAX_TRIES; i++) {
    const left = Math.random() * maxLeft
    const top = Math.random() * maxTop
    const overlap = overlapArea(
      { left, top, right: left + imgWidth, bottom: top + imgHeight },
      questionRectInScene()
    )
    if (!best || overlap < best.overlap) best = { left, top, overlap }
    if (overlap === 0) break
  }

  // Store as percentages so the image scales with the scene
  clueImageEl.style.left = `${best.left / sceneRect.width * 100}%`
  clueImageEl.style.top = `${best.top / sceneRect.height * 100}%`
}

function questionRectInScene() {
  const sceneRect = scene.getBoundingClientRect()
  const qRect = questionEl.getBoundingClientRect()
  return {
    left: qRect.left - sceneRect.left - CLUE_IMAGE_GAP_PX,
    top: qRect.top - sceneRect.top - CLUE_IMAGE_GAP_PX,
    right: qRect.right - sceneRect.left + CLUE_IMAGE_GAP_PX,
    bottom: qRect.bottom - sceneRect.top + CLUE_IMAGE_GAP_PX,
  }
}

function clueImageOverlapsQuestion() {
  const sceneRect = scene.getBoundingClientRect()
  const imgRect = clueImageEl.getBoundingClientRect()
  return overlapArea(
    {
      left: imgRect.left - sceneRect.left,
      top: imgRect.top - sceneRect.top,
      right: imgRect.right - sceneRect.left,
      bottom: imgRect.bottom - sceneRect.top,
    },
    questionRectInScene()
  ) > 0
}

function overlapArea(a, b) {
  const width = Math.min(a.right, b.right) - Math.max(a.left, b.left)
  const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
  return width > 0 && height > 0 ? width * height : 0
}

const submitButton = document.getElementById('submit')
const newRiddleButton = document.getElementById('new-riddle')
const giveUpButton = document.getElementById('give-up')
const resetScoreButton = document.getElementById('reset-score')
let answerIndex = -1

riddleAnswerForm.addEventListener('submit', (e) => {
  e.preventDefault()

  // removes "a " or "an " if present at the start of a user's answer
  let userAnswer = answerInput.value.trim().toLowerCase();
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
    responseEl.classList.add('text-black')
    responseEl.textContent = `congratulations, smarty pants! ${currentRiddle.answer[answerIndex]} is correct & you solved it in ${Math.round(timer.getTime() / 1000)} seconds!`
    giveUpButton.classList.add('hidden')
    riddleAnswerForm.classList.add('invisible')
    const newPoints = parseInt(pointsEl.textContent) + 1
    pointsEl.textContent = newPoints
    window.localStorage.setItem('points', newPoints)
    // Solving a riddle is the only way to move on to a new room (defined in getRooms.js)
    advanceToNextRoom()
    playSound('correct')
    newRiddleButton.focus()
  } else {
    responseEl.classList.remove('text-black')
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
      // Drop any ?riddle=<id> so we get a fresh riddle instead of the shared one
      window.location.href = urlWithRiddle(null)
  }, 500)
})

const vowels = ['a', 'e', 'i', 'o', 'u']
giveUpButton.addEventListener('click', () => {
  giveUpButton.classList.add('hidden')
  playSound('giveup')
  riddleAnswerForm.classList.add('invisible')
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
    const brushPos = getBrushPos(touch.clientX, touch.clientY)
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
  let brushX, brushY
  // Flashlight mode: the beam shines up and to the left of the flashlight cursor
  if (!modeCheckboxEl.checked) {
    brushRadius = 300
    roomCanvas.globalCompositeOperation = "source-over";
    roomCanvas.drawImage(img, 0, 0, room.width, room.height)
    roomCanvas.font = '16px Arial'
    roomCanvas.fillStyle = 'yellow'
    roomCanvas.fillText('look around for the riddle', 10, 50)
    brushX = mouseX - 220 * brushScale
    brushY = mouseY - 220 * brushScale
  // Wipe mode: center the brush on the pointer so every edge can be reached
  } else {
    brushRadius = 200
    brushX = mouseX - (brushRadius * brushScale) / 2
    brushY = mouseY - (brushRadius * brushScale) / 2
  }
  roomCanvas.globalCompositeOperation = "destination-out"
  roomCanvas.drawImage(flashArea, brushX, brushY, brushRadius * brushScale, brushRadius * brushScale)
}
