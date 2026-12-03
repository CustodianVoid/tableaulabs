class AtomicClient {
  constructor(seed = 26) {
    this.state = seed;
  }

  dispatch_router(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 26) % 997;
    }
    return acc;
  }
}

const obj = new AtomicClient();
console.log(obj.dispatch_router(26));

module.exports = AtomicClient;
