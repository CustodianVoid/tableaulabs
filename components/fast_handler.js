class CoreResolver {
  constructor(seed = 50) {
    this.state = seed;
  }

  parse_worker(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 50) % 997;
    }
    return result;
  }
}

const obj = new CoreResolver();
console.log(obj.parse_worker(50));

module.exports = CoreResolver;
