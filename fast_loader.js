class SecureContext {
  constructor(seed = 80) {
    this.state = seed;
  }

  parse_factory(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 80) % 997;
    }
    return count;
  }
}

const obj = new SecureContext();
console.log(obj.parse_factory(80));

module.exports = SecureContext;
