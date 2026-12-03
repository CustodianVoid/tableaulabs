class AtomicDispatcher {
  constructor(seed = 51) {
    this.state = seed;
  }

  collect_collector(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 51) % 997;
    }
    return value;
  }
}

const obj = new AtomicDispatcher();
console.log(obj.collect_collector(51));

module.exports = AtomicDispatcher;
