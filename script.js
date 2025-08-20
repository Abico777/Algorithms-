1-REVERSE-ALGORITHMS
Way-1
function reverse (str) {
    let reversed = "";
    for (i = 0; i < str.length; i++) {
        reversed = str[i] + reversed;
    }
    return reversed;
}
console.log(reverse("By"))
console.log(reverse("madam"))
console.log(reverse("papa"))
Way-2
function reverse (str) {
    let reversed = "";
    for (let char of str) {
        reversed = char + reversed;
    }
    return reversed;
}
console.log(reverse("By"))
console.log(reverse("madam"))
console.log(reverse("papa"))
Way-3
function reverse (str) {
    let reversed = str.split('');
        reversed.reverse();
        return reversed.join('');
}
console.log(reverse("Panda"))
Way-4
function reverse (str) {
    return str.split('').reverse().join('');
}
console.log(reverse("note"))
Way-5
function reverse (n) {
    const reversed = n.toString().split('').reverse().join('');
    return parseInt (reversed) * Math.sign(n);
}
console.log(reverse("-54554"))
            2-Plindrone
function palindrone (str) {
    let palindroned = str.split('').reverse().join('');
    if (str.toLowerCase() === palindroned.toLowerCase()){
        return   true;
    }else  {
        return false;
    }
}
console.log(palindrone("madam"))
console.log(palindrone("kayak"))
console.log(palindrone("kaka"))
console.log(palindrone("papa"))
            3- Most-repetation
function maxchar (str)  {
let charmap = {};
let max = 0;
let maxchar = '';
for (let char of str) {
    charmap[char] = ++charmap[char] || 1
}
for (let key in charmap){
    if (charmap[key] > max) {
        max = charmap[key];
        maxchar = key;
    }
}
return maxchar;
}
console.log(maxchar("abccccccd"))
    4-Array-chunking
function chunk ( arr, size) {
    let result = [];
    let index = 0;
    while (index < arr.length) {
        result.push(arr.slice(index, index + size));
        index +=size;
    }
    return result;
}
console.log(chunk([1, 2, 3, 4,], 2))
console.log(chunk([1, 2, 3, 4, 5, 6, 7, 8, 9,], 3))
    5-Title-Case
function capitalize (str) {
    const words = str.split(' ');
    
    return words.map(word => word[0].toUpperCase() + word.slice (1)).join(' ');
}
console.log(capitalize('this is a basketball'))
6-Anagrams 
function cleanStr (str) {
    return str.toLowerCase().replace(/[\W]/g, '').split('').sort().join('');
}
function Anagrams(stringA, stringB) {
        return (cleanStr(stringA) === cleanStr(stringB))
}
console.log(Anagrams('RAILTY! SAFETY!', 'fairy tales'))
console.log(Anagrams('true', 'rute'))
console.log(Anagrams('Madam', 'madam'))
7-count-vowels
    Way-1
function countvowels (str) {
    let vowels = 'aeiou';
    let count = 0;
    for (let char of str.toLowerCase()) {
        if ( vowels.includes(char)) {
            count ++;
        }
    }
    return count;
}
console.log(countvowels('come on bro'))
console.log(countvowels('Barak husen obama'))
console.log(countvowels('Start small Think big'))
Way-2
function countvowels (str) {
    const matched = str.match(/[aeiou]/gi);
    return matched ? matched.length:0;
}
console.log(countvowels('Barak husen obama'))
console.log(countvowels('Barak obama'))
way-3
function countvowels (str) {
    let vowels = 'aeiou';
    return str.split('').filter(char =>vowels.includes(char) ).length;
}
console.log(countvowels('Barak obama'))
8-FIZZBUZZ
function fizzbuzz (n) {
    for (i = 1; i <= n; i++) {
        if (i % 3 ===0 && i % 5=== 0) {
            console.log('FizzBuzz')
        }else if (i % 3 ===0) {
            console.log("Fizz");
        }  else if (i % 5 ===0) {
            console.log("Buzz")
        } else  {
            console.log()
        }
    }
}
fizzbuzz(18)
9-steps-string-pattern
function pattern (hashtag) {
    let tag = ' ';
    for (let i = 1; i <= hashtag; i++) {
        tag += "#";
        console.log(tag)
    }
}
pattern(7)
// Way -2
function steps (n) {
    for (let row = 0; row <= n; row ++) {
        let line = ' ';
        for ( let col = 0; col <= n; col++) {
            if (col <= row) {
                line += "#"
            } else {
                line += " "
            }
        }
        console.log(line);
    }
}
steps (5)
10-pyramid-steps-pattern
function pyramid (n) {
    let mid =Math.floor((2*n -1)/2);
    for (let row = 0; row < n; row++) {
        let line = ' ';
        for (let col = 0; col < 2*n -1; col++) {
            if ( col >= mid - row && col <= mid +row) {
                line += '#';
            } else {
                line += ' '
            }
        }
        console.log(line)
    }
}
pyramid(21)