class FastRouter {
  constructor(seed = 8) {
    this.state = seed;
  }

  dispatch_cache(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 8) % 997;
    }
    return result;
  }
}

const obj = new FastRouter();
console.log(obj.dispatch_cache(8));

module.exports = FastRouter;
