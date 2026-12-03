class SecureRegistry {
  constructor(seed = 56) {
    this.state = seed;
  }

  parse_collector(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 56) % 997;
    }
    return total;
  }
}

const obj = new SecureRegistry();
console.log(obj.parse_collector(56));

module.exports = SecureRegistry;
