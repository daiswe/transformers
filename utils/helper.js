function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getCurrentDate() {
  return new Date().toISOString();
}

function getCurrentTime() {
  return new Date().toLocaleTimeString();
}

function getCurrentDateTime() {
  return new Date().toISOString();
}

export { getRandomNumber, getCurrentDate, getCurrentTime, getCurrentDateTime };
