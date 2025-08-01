// example: findBestSpot(6, 4, 2, 2, [{x: 1, y: 0}, {x: 5, y: 0}, {x: 2, y: 2}, {x: 3, y: 3}]) => {coordinates: {x: 2, y: 2}, goldMines: 2}

function findBestSpot(
  landWidth,
  landHeight,
  exploitationWidth,
  exploitationHeight,
  goldMines
) {
  // I assume that all test cases are valid; the exploitation areas are within bounds and all mine coordinates are valid
  // create a matrix of land coordinates for better iteration
  const landMatrix = []
  for (let i = 0; i < landWidth * landHeight; i++) {
    landMatrix.push({
      x: i % landWidth,
      y: Math.floor(i / landWidth),
    })
  }

  // iterate over land coordinates, count how many mines are in the exploitation area and keep track of the most mines
  const minesPerCoord = {}
  let maxMines = 0
  landMatrix.forEach((coord, idx) => {
    // return early if the exploitation area goes out of bounds
    if (
      coord.x + exploitationWidth > landWidth ||
      coord.y + exploitationHeight > landHeight
    ) {
      return
    }

    goldMines.forEach((mine) => {
      if (
        mine.x >= coord.x &&
        mine.x < coord.x + exploitationWidth &&
        mine.y >= coord.y &&
        mine.y < coord.y + exploitationHeight
      ) {
        minesPerCoord[idx] = (minesPerCoord[idx] || 0) + 1
        maxMines = Math.max(maxMines, minesPerCoord[idx])
      }
    })
  })

  // narrow down the coordinates with the most mines
  const bestCoords = Object.keys(minesPerCoord).filter((coord) => {
    return minesPerCoord[coord] === maxMines
  })
  let bestCoord = bestCoords[0]

  // if there are more than one best coordinate, choose the one with the lowest x and y
  if (bestCoords.length > 1) {
    bestCoords.forEach((coord, idx) => {
      if (idx > 0) {
        if (
          landMatrix[bestCoord].x > landMatrix[coord].x ||
          (landMatrix[bestCoord].x === landMatrix[coord].x &&
            landMatrix[bestCoord].y > landMatrix[coord].y)
        ) {
          bestCoord = coord
        }
      }
    })
  }

  return {
    coordinates: landMatrix[bestCoord] ?? { x: 0, y: 0 },
    goldMines: minesPerCoord[bestCoord] ?? 0,
  }
}

module.exports = findBestSpot
