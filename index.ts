function reverseStringWords(text: string): string {
  return text.split(' ').reverse().join(' ');
}

console.log(reverseStringWords('hello world this is typescript'));
