# DOM Manipulation Practice

Practice exercise from The Odin Project — learning how to manipulate the DOM using only JavaScript.

## What is the DOM?

The DOM (Document Object Model) is a tree-like representation of a webpage. JavaScript can interact with this tree to create, remove, and modify elements on the page — without touching the HTML file itself.

## What I Learned

### Key Concepts

- **Nodes vs Elements**: Nodes are any point in the DOM tree. Elements are a specific type of node (like `<div>`, `<p>`, `<h1>`) and are the ones we work with most.
- **Selectors**: You target elements using CSS-style selectors (`#id`, `.class`, `div.class`), or relational properties like `.firstElementChild` and `.previousElementSibling`.
- **NodeList vs Array**: `querySelectorAll()` returns a NodeList, not a true array. You can convert it with `Array.from()` or the spread operator if you need array methods.
- **The `defer` keyword**: Adding `defer` to a `<script>` tag ensures the JS runs after the HTML is fully parsed, so the elements exist before your code tries to find them.

### DOM Methods Used

| Method | What It Does |
|--------|-------------|
| `document.querySelector(selector)` | Grabs the first element matching a CSS selector |
| `document.createElement(tagName)` | Creates a new element in memory (not on the page yet) |
| `element.textContent = "text"` | Sets the text inside an element |
| `element.style.property = "value"` | Adds inline CSS (use camelCase for multi-word properties) |
| `parentNode.appendChild(childNode)` | Places a child element inside a parent element |

### CSS in JavaScript — camelCase

When a CSS property has a hyphen (like `background-color`), you use camelCase in JavaScript:

```js
// CSS:         background-color: pink;
// JavaScript:  element.style.backgroundColor = 'pink';
```

## The Exercise

**Goal**: Using ONLY JavaScript, add the following to an empty `<div id="container">`:

1. A `<p>` with red text that says "Hey I am red"
2. An `<h3>` with blue text that says "I am a blue h3!"
3. A `<div>` with a black border and pink background containing:
   - An `<h1>` that says "I am in a div"
   - A `<p>` that says "ME TOO!"

### Questions I Worked Through

**Q: How do you grab an existing element from the page?**
Use `document.querySelector()` with a CSS selector. For example, `document.querySelector('#container')` finds the element with `id="container"`.

**Q: How do you create a new element and add it to the page?**
Three steps — create it, style it, place it:
```js
const redP = document.createElement('p');    // 1. Create
redP.textContent = 'Hey I am red';           // 2. Add content
redP.style.color = 'red';                    // 2. Add style
container.appendChild(redP);                 // 3. Place on page
```

**Q: Can you style elements without a CSS file?**
Yes! `.style.property` adds inline styles directly through JavaScript. No CSS file needed.

**Q: How do you nest elements inside a new div?**
Create all elements separately with unique variable names, append the children to the div first, then append the div to the container:
```js
const newDiv = document.createElement('div');
const divH1 = document.createElement('h1');
newDiv.appendChild(divH1);       // h1 goes into the div
container.appendChild(newDiv);   // div goes into the container
```

**Q: Why can't you reuse `const div` for multiple elements?**
Each variable declared with `const` must have a unique name. More importantly, each element is a different thing — a `<div>`, an `<h1>`, and a `<p>` are not the same, so they need different variable names to reference them.

**Q: What's the difference between `appendChild(newDiv)` and `appendChild('div')`?**
`appendChild(newDiv)` passes the actual element variable. `appendChild('div')` passes a string of text — which won't work. No quotes!

## Files

- `index.html` — Basic HTML skeleton with a `<script defer>` tag and an empty container div
- `script.js` — All DOM manipulation logic
