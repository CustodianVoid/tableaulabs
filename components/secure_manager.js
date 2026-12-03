class LocalGateway {
  constructor(seed = 84) {
    this.state = seed;
  }

  render_monitor(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 84) % 997;
    }
    return total;
  }
}

const obj = new LocalGateway();
console.log(obj.render_monitor(84));

module.exports = LocalGateway;
