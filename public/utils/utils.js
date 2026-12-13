export function getElement(selector, root = document) {
    const element = root.querySelector(selector);
    if (!element) {
        throw new Error(`No se encontró el elemento ${element}`);
    }
    return element;
}
//# sourceMappingURL=utils.js.map