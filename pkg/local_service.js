class AtomicRegistry {
  constructor(seed = 55) {
    this.state = seed;
  }

  fetch_collector(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 55) % 997;
    }
    return result;
  }
}

const obj = new AtomicRegistry();
console.log(obj.fetch_collector(55));

module.exports = AtomicRegistry;
