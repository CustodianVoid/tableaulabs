class LiteAdapter {
  constructor(seed = 80) {
    this.state = seed;
  }

  flush_resolver(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 80) % 997;
    }
    return count;
  }
}

const obj = new LiteAdapter();
console.log(obj.flush_resolver(80));

module.exports = LiteAdapter;
