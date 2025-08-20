import { gsap } from "gsap";

//? - ===========  ELEMENTS  =========== -//
//? - ===========  ELEMENTS  =========== -//
const title = document.querySelector(".title h1");
const pre = document.querySelector("pre");
const items = document.querySelectorAll(".item");

//? - ===========  LOOPS  =========== -//
gsap.from(".item3", {
  duration: 2,
  scale: 0.5,
  ease: "power2.inOut",
  repeat: -1,
  yoyo: true,
  repeatDelay: 1,
});
