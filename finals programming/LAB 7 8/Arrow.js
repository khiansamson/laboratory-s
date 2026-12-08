const getInfo = (name, section, grade = 1.0) => {
    return "My name is " + name + " and section " + section;
  }
  
  const info = getInfo('LAGARIT, BRYAN MICCO', 'BSIT 1M', 4);
  console.log(info);
  
  const getDisplayObject = (obj) => {
    return `My name is ${obj.name} and section ${obj.section} balanace ${obj.balance};`
  }
  const objValues = {
    name: "SAMSON",
    section: "BSIT 1M",
    balance: 5000,
  }
  const display = getDisplayObject(objValues);
  console.log(display)
  
  function computeAverage(a, b, c) {
    if (typeof a === 'number' && typeof b === 'string' && typeof c === 'number') {
      const calculate = (a + Number(b) + c) / 3
      return "My average is: " + calculate.toFixed(2);
    } else {
      return "Parameter only accepts number";
    }
  }
  
  console.log(computeAverage(11, "7", 28));
  console.log(computeAverage( "b", 24 , "a"))
  
  const names = 'LAGARIT';
  console.log("Convert to uppercase " + names.toLowerCase());