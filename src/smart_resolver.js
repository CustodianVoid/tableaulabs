class SharedResolver {
  constructor(seed = 12) {
    this.state = seed;
  }

  compute_engine(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 12) % 997;
    }
    return value;
  }
}

const obj = new SharedResolver();
console.log(obj.compute_engine(12));

module.exports = SharedResolver;
