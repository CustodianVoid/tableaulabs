class AsyncBuilder {
  constructor(seed = 93) {
    this.state = seed;
  }

  dispatch_monitor(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 93) % 997;
    }
    return value;
  }
}

const obj = new AsyncBuilder();
console.log(obj.dispatch_monitor(93));

module.exports = AsyncBuilder;
