class CounterButton extends HTMLElement {
  static observedAttributes = ["data-label", "data-value"];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    // Add a default value if the attribute if not set explicitly from outside
    if (!this.hasAttribute("data-value")) {
      this.setAttribute("data-value", 0);
    }
    this.shadowRoot.innerHTML = `
      <div class="container" part="container">
        <button type="button" part="button">${this.dataset.label}</button>
        <div id="value">0</div>
      </div>    
      <style>
        .container {
          height: 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          user-select: none;
        }
        .container > * {
          font-size: 1rem;
          font-family: sans-serif;
          line-height: 1rem;  
          padding: 0 0.5rem;
        }
        button {
          height: 100%;
          border: 0;
        }
      </style
    `;

    // Left click, arrow up and right are used to increment the counter
    ["keydown", "click"].forEach(eventType => {
      this.shadowRoot.querySelector(".container").addEventListener(eventType, (e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.type !== "click") { return; }
        this.increment();
      });
    });
    this._counter = this.shadowRoot.querySelector("#value");

    // Right click, arrow down and left are used to decrement the counter
    ["keydown", "contextmenu"].forEach(eventType => {
      this.shadowRoot.querySelector(".container").addEventListener(eventType, (e) => {
        if (eventType === "contextmenu") e.preventDefault();
        if (e.key !== "ArrowDown" && e.key !== "ArrowLeft" && e.type !== "contextmenu") { return; }
        this.decrement();
      });
    });
  }

  attributeChangedCallback(attrName, oldValue, newValue) {
    if (this._counter !== undefined && attrName === "data-value") {
      this._counter.textContent = newValue;
    }
  }

  increment() {
    this.dataset.value = (parseInt(this.dataset.value) + 1) % 10;
  }

  decrement() {
    this.dataset.value = (parseInt(this.dataset.value) + 9) % 10;
  }

  get value() {
    // Exposes the value as an integer rather than a string
    return parseInt(this.dataset.value);
  }

  reset() {
    this._counter.textContent = 0;
  }
}

customElements.define("button-counter", CounterButton);
