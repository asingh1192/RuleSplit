/* Strings preserve written precision. All arithmetic here is in hundredths. */
const Rules = (() => {
  const units = s => {
    if (typeof s !== 'string' || !/^0\.\d{1,2}$/.test(s)) throw Error('Expected tenths or hundredths from 0 up to 1')
    return Number(s.slice(2).padEnd(2,'0'))
  }
  const value = (a,b) => Math.sign(units(a) - units(b))
  function shortcut(a,b,mode) {
    if (!['long','short'].includes(mode) || a.length === b.length) throw Error('Choose different lengths and a known rule')
    return Math.sign(a.length - b.length) * (mode === 'long' ? 1 : -1)
  }
  function trial(a,b,mode) {
    const actual = value(a,b), guess = shortcut(a,b,mode)
    return {actual,guess,split:actual!==guess}
  }
  const proof = (a,b,x,y) => [x,y].every(s=>typeof s==='string' && /^\d{1,2}$/.test(s)) && Number(x)===units(a) && Number(y)===units(b)
  return {units,value,shortcut,trial,proof}
})()
if (typeof module !== 'undefined') module.exports = Rules
