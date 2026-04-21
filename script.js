function scopeExample() {
  if (true) {
    var a = "I am var";
    let b = "I am let";
    const c = "I am const";

    console.log(a); // ✅
    console.log(b); // ✅
    console.log(c); // ✅
  }

  console.log(a); // ✅ (var is function scoped)

  // console.log(b); ❌ Error (let is block scoped)
  // console.log(c); ❌ Error (const is block scoped)
}

scopeExample();

var x = 1;
let y = 2;
const z = 3;

x = 10; // ✅ allowed
y = 20; // ✅ allowed
// z = 30; ❌ Error (const can't be reassigned)

console.log(x, y, z);
