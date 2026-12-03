class RemoteParser {
  constructor(seed = 66) {
    this.state = seed;
  }

  sync_registry(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 66) % 997;
    }
    return value;
  }
}

const obj = new RemoteParser();
console.log(obj.sync_registry(66));

module.exports = RemoteParser;
