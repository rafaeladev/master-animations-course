import { gsap } from "gsap";

//? - ===========  ELEMENTS  =========== -//
//? - ===========  ELEMENTS  =========== -//
const item3 = document.querySelectorAll(".item3");
const item4 = document.querySelectorAll(".item4");

//? - ===========  SET method  =========== -//
/* gsap.set([item3, item4], {
  opacity: 0.5,
  backgroundColor: "red",
  x: "15vw",
  y: "20vh",
});
 */

//? - ===========  FROM method  =========== -//
/* gsap.from([item3, item4], { duration: 3, opacity: 0.5, x: -100, y: 50 }); */

//? - ===========  TO method  =========== -//
/* gsap.to([item3, item4], { duration: 3, opacity: 0.5, x: 100, y: 50 }); */

//? - ===========  fromTO method  =========== -//
gsap.fromTo(
  [item3, item4],
  { x: -50, y: -50 },
  { duration: 3, opacity: 0.5, x: 100, y: 50 }
);
