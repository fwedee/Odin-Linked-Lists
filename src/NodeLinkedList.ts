export class NodeLinkedList {
    public value: string;
    public nextNode: NodeLinkedList | null;

    public constructor(value: string, nextNode: NodeLinkedList | null = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}
