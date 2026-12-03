class LiteService {
  constructor(seed = 22) {
    this.state = seed;
  }

  load_router(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 22) % 997;
    }
    return acc;
  }
}

const obj = new LiteService();
console.log(obj.load_router(22));

module.exports = LiteService;
