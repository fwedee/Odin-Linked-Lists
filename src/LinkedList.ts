import {NodeLinkedList} from "./NodeLinkedList";


export class LinkedList {
    private headNode: null | NodeLinkedList

    public constructor() {
        this.headNode = null;
    }

    public append(value: string) :void{
        const newNode = new NodeLinkedList(value);
        if (!this.headNode){
            this.headNode = newNode;
            return
        }
        let current = this.headNode;
        while (current.nextNode){
            current = current.nextNode;
        }
        current.nextNode = newNode;
    }

    public prepend(value: string): void{
        this.headNode = new NodeLinkedList(value, this.headNode);
    }

    public size(): number{
        let count :number  = 0;
        let current = this.headNode;
        while (current){
            count ++;
            current = current.nextNode
        }
        return count
    }

    public head(): NodeLinkedList{
        if (this.headNode == null){
            throw new Error("There is no Node in this linked list.")
        }
        return this.headNode;
    }

    public tail(): NodeLinkedList {
        let current = this.headNode;

        if (current === null){
            throw new Error("There is no Node in this linked list.")
        }

        while (current.nextNode){
            current = current.nextNode;
        }
        return current;
    }

    public at(index: number): NodeLinkedList{
        let count = 0;
        let current = this.headNode;

        if (current == null){
            throw new Error("There is no Node in this linked list.")
        }

        while (current){
            if (count === index) return current;
            current = current.nextNode;
            count++;
        }
        throw new Error(`Node at index ${index} doesn't exist.`)
    }

    public pop(){
        if (this.headNode === null) {
            throw new Error("There is no Node in this liked list.")
        }
        if (this.headNode.nextNode === null){
            this.headNode = null;
            return
        }

        let current = this.headNode;
        let prev: NodeLinkedList | null = null;

        while(current.nextNode){
            prev = current;
            current = current.nextNode;
        }
        // @ts-ignore
        prev.nextNode = null;
    }

    public contains(value: String) :boolean{
        let current = this.headNode;
        while(current){
            if (current.value === value) return true;
            current = current.nextNode;
        }
        return false;
    }

    public find(value: String) :number | null{
        let index = 0;
        let current = this.headNode;
        while (current){
            if (current.value === value) return index;
            current = current.nextNode;
            index++;
        }
        return null;
    }

    public toString():string{
        let result = "";
        let current = this.headNode;
        while (current){
            result += `( ${current.value} ) -> `;
            current = current.nextNode;
        }
        result += "null"
        return result;
    }

   public insertAt(value: string, index: number){
        let current = this.headNode;
        let prev: NodeLinkedList | null = null;
        let count = 1;

        if (current === null){ throw new Error("There is no Node in this linked list.");}

        if(index === 0) { this.prepend(value); }

        while (current.nextNode){
           prev = current;
           current = current.nextNode;

           if (count === index) {
               prev.nextNode = new NodeLinkedList(value, current);
               return
           }
           count ++;
        }
        throw new Error("Index doesn't exist")
   }


    public removeAt(index: number){
        if (index === 0 && this.headNode){
            this.headNode = this.headNode.nextNode;
            return
        }

        let prev = this.at(index -1);
        if (!prev || !prev.nextNode) return;
        prev.nextNode = prev.nextNode.nextNode
    }

}
