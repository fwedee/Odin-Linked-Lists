import {LinkedList} from "./LinkedList";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("snake");
list.append("turtle");

console.log(list.toString());
list.insertAt("monkey",4)
console.log(list.toString())
list.removeAt(4)
console.log(list.toString())