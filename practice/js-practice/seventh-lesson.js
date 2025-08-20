import { gsap } from "gsap";

//? - ===========  ELEMENTS  =========== -//
//? - ===========  ELEMENTS  =========== -//

const items = document.querySelectorAll(".item");

//? - ===========  CALLBACK  =========== -//
gsap.to(".item3", {
  duration: 3,
  scale: 0,

  onStart: () => {
    console.log("Animation started!");
  },
  onComplete: onCompleteExternal,
  onUpdate: onUpdateExternal,
  onRepeat: () => {
    console.log("Animation repeated!");
  },
});

function onUpdateExternal() {
  console.log("Animation is in progress!");
}

function onCompleteExternal() {
  console.log("Animation has finished!");

  gsap.to(items, {
    duration: 3,
    opacity: 0,
  });
}
