# React Bits integration note

React Bits components are authored for React/Next.js and are normally added component-by-component from the React Bits registry. The supplied TECHORA reference is plain HTML/CSS/JS and already contains the GSAP + Lenis animation architecture.

To use real React Bits components (rather than approximating them in vanilla JS), migrate the target sections to React first, then install React/ReactDOM and add selected components from https://reactbits.dev. Typical CLI form from the React Bits repository is `npx shadcn@latest add @react-bits/SplitText-JS-CSS` (choose a component/flavour from the official registry).

Do not convert the whole site blindly: preserve the existing pages, data model, robot SVG and store comparison behaviour while migrating one visual component at a time.
