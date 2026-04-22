function generateWinningNumbers() {
  const numbers = new Set();

  while (numbers.size < 5) {
    numbers.add(Math.floor(Math.random() * 15) + 1);
  }

  return Array.from(numbers);
}

export function getWinningNumbers() {
    return generateWinningNumbers();
}