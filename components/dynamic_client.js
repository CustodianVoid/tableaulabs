class SecureContext {
  constructor(seed = 13) {
    this.state = seed;
  }

  parse_builder(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 13) % 997;
    }
    return result;
  }
}

const obj = new SecureContext();
console.log(obj.parse_builder(13));

module.exports = SecureContext;
