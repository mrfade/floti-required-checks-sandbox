// Base check: add and sub agree.
module.exports = (calc) => {
  if (calc.sub(calc.add(2, 3), 3) !== 2) throw new Error('base');
};
