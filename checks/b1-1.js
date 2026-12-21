// MTS-0901: check b1-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('b1-1');
};
