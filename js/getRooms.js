// GET THE ROOM
// Read the randomized room index array from localStorage.
// The first index in the array is the current room. It stays the current room
// (across new riddles, giving up and reloads) until a riddle is solved.
let randomizedRoomIndexes = JSON.parse(window.localStorage.getItem("rooms_in_the_dark")) || []
if (randomizedRoomIndexes.length === 0) {
  // This is either the first time we visit this page or we are out of rooms, so we must create a new randomized storage
  randomizedRoomIndexes = getRandomRoomIndexList()
  window.localStorage.setItem("rooms_in_the_dark", JSON.stringify(randomizedRoomIndexes))
}
// Set the current room from the first index in the randomized array
scene.style.backgroundImage = `url('${roomImages[randomizedRoomIndexes[0]]}')`

// Called when a riddle is solved: drop the current room so the next page load shows a new one
function advanceToNextRoom() {
  randomizedRoomIndexes.splice(0, 1)
  window.localStorage.setItem("rooms_in_the_dark", JSON.stringify(randomizedRoomIndexes))
}

// Function for creating a list of randomized indexes of rooms
function getRandomRoomIndexList() {
  let indexArray = [...Array(roomImages.length).keys()]
  fisherYatesShuffle(indexArray)
  return indexArray
}
