import { gsap } from "gsap";

//? - ===========  ELEMENTS  =========== -//
//? - ===========  ELEMENTS  =========== -//

const items = document.querySelectorAll(".item");
const title = document.querySelector(".title h1");
const code = document.querySelector("pre");

//? - ===========  TIMELINE  =========== -//
/* gsap.from(title, { duration: 1, opacity: 0, y: -50 });
gsap.from(code, { duration: 1, opacity: 0, y: 50 });
gsap.from(items, { duration: 1, opacity: 0, y: 50, stagger: 0.2 });
 */

const tl = gsap
  .timeline()
  .from(title, { duration: 1, opacity: 0, y: -50 })
  .from(code, { duration: 1, opacity: 0, y: 50 })
  .from(items, { duration: 1, opacity: 0, y: 50, stagger: 0.2 });
