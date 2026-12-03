class HybridScheduler {
  constructor(seed = 53) {
    this.state = seed;
  }

  run_provider(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 53) % 997;
    }
    return value;
  }
}

const obj = new HybridScheduler();
console.log(obj.run_provider(53));

module.exports = HybridScheduler;
