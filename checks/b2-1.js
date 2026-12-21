// MTS-0902: check b2-1.
module.exports = (calc) => {
  if (calc.add(1, 1) !== 2) throw new Error('b2-1');
};
