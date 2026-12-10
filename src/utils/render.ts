/**
 *  WBE practical
 *  Task: render SJDON notation into an HTML string.
 *
 *  A SJDON node is
 *    - a string (or number): a text node, rendered as text
 *    - an array: an element. The first item is the tag name (string).
 *      The remaining items are either attribute objects, which are merged
 *      for the element, or child nodes (arrays or text).
 *
 *  Examples:
 *    render(["h1", "Hello World"])                       => "<h1>Hello World</h1>"
 *    render(["p", {style: "color: red"}, "Hi"])          => '<p style="color: red">Hi</p>'
 */
export const render = (node: string[] | string): string => {
  if (node === null || node === undefined) {
    return "";
  }

  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    const [tag, ...rest] = node;
    const attributes = {};
    const children = [];

    for (const item of rest) {
      if (typeof item === "object" && !Array.isArray(item)) {
        Object.assign(attributes, item);
      } else {
        children.push(item);
      }

    }

    const attrString = Object.entries(attributes)
      .map(([key, value]) => ` ${key}="${String(value)}"`)
      .join("");

    const childrenString = children.map(render).join("");

    return `<${tag}${attrString}>${childrenString}</${tag}>`;
  }

  return "";
}