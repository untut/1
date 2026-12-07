
self.onmessage = function (event) {
  const number = event.data;

  try {
    let sum = 0;

    for (let i = 1; i <= number; i++) {
      sum += i;
    }

    self.postMessage({
      success: true,
      result: sum
    });
  } catch (error) {
    self.postMessage({
      success: false,
      error: error.message
    });
  }
};
