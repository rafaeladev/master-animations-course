import { gsap } from "gsap";

//? - ===========  ELEMENTS  =========== -//
//? - ===========  ELEMENTS  =========== -//
const items = document.querySelectorAll(".item");

//? - ===========  STAGGER  =========== -//
/* stagger is the delay of animations */
//? - ===========  simple  =========== -//
/* gsap.from(items, { duration: 2, scale: 0.2, stagger: -0.2 }); */

//? - ===========  advanced  =========== -//
gsap.from(items, {
  duration: 2,
  scale: 0,
  stagger: {
    each: 0.2,
    grid: "auto", // "auto" | [x, y] | "horizontal" | "vertical"
    from: "edges", // "start" | "center" | "edges" | "random" | "none"
  },
});
