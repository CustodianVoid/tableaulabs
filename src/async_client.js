class CoreCollector {
  constructor(seed = 65) {
    this.state = seed;
  }

  handle_buffer(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 65) % 997;
    }
    return count;
  }
}

const obj = new CoreCollector();
console.log(obj.handle_buffer(65));

module.exports = CoreCollector;
