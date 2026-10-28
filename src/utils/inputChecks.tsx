export const validators = {
  pace: {
    pattern: {
      value: /^\d{1,2}:\d{2}$/,
      message: 'Use format mm:ss (e.g. 5:30)'
    }
  },
  raceTime: {
    pattern: {
      value: /^(\d{1,2}:)?\d{2}:\d{2}$/,
      message: 'Use format h:mm:ss or mm:ss'
    }
  },
  positiveNumber: {
    min: { value: 0, message: 'Must be a positive number' }
  }
}