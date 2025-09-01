const magic = {
    replace(a, b) {
        return String(a).split("").map(ch => b[ch] ?? ch).join("");
    },

    length(data) {
      return String(data).length;
    },

    toUpperCase(str) {
      const obj = {
        "a":"A","b":"B","c":"C","d":"D","e":"E","f":"F","g":"G",
        "h":"H","i":"I","j":"J","k":"K","l":"L","m":"M","n":"N",
        "o":"O","p":"P","q":"Q","r":"R","s":"S","t":"T","u":"U",
        "v":"V","w":"W","x":"X","y":"Y","z":"Z"
      };
         return String(str).split("").map(ch => obj[ch] ?? ch).join("");
    },

     repeat(data, n) {
      return Array(n).fill(data).join(" ");
      },

    count(str) {
     let res = {};
      for (let ch of str) {
        if (ch !== " ") {
          res[ch] = (res[ch] || 0) + 1;
        }
      }
      return res;
    }
};


console.log(magic.length(12345)); 
console.log(magic.toUpperCase("salom dunyo!")); 
console.log(magic.repeat("salom", 3)); 
console.log(magic.count("hello world")); 
