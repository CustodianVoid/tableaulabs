class FastDispatcher {
  constructor(seed = 31) {
    this.state = seed;
  }

  fetch_registry(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 31) % 997;
    }
    return acc;
  }
}

const obj = new FastDispatcher();
console.log(obj.fetch_registry(31));

module.exports = FastDispatcher;
