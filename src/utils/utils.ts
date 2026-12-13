
export function getElement<T extends Element>(
    selector: string, 
    root: ParentNode = document): T {
        const element = root.querySelector<T>(selector);
        if(!element){
            throw new Error(`No se encontró el elemento ${element}`);
        }
        return element;
    }