// function cursorAnimation() {
//   document.addEventListener("mousemove", function (dets) {
//     gsap.to("#cursor", {
//       left: dets.x,
//       top: dets.y,
//     });
//   });
//   // document.querySelector("#child1").addEventListener("mouseenter",function(){

//   // })

//   // document.querySelector("#child1").addEventListener("mouseleave",function(){
//   //   gsap.to("#cursor",{
//   //     transform: 'translate(-50%,-50%) scale(0)'
//   //   })
//   // })
//   document.querySelectorAll(".skills-container").forEach(function (elem) {
//     elem.addEventListener("mouseenter", function () {
//       gsap.to("#cursor", {
//         transform: "translate(-50%,-50%) scale(1)",
//       });
//     });
//     elem.addEventListener("mouseleave", function () {
//       gsap.to("#cursor", {
//         transform: "translate(-50%,-50%) scale(0)",
//       });
//     });
//   });
// }
// cursorAnimation()


var clutter = "";

document.querySelector("#about-book>p>span").textContent.split("").forEach(function(dets){
    clutter += `<span>${dets}</span>`

    document.querySelector("#about-book>p>span").innerHTML = clutter;
})

gsap.to("#about-book>p>span",{
  scrollTrigger:{
      trigger:`#about-book>p>span`,
      start:`top bottom`,
      end:`bottom top`,
      scroller:`#main`,
      scrub:.5,
  },
  stagger:.2,
  color:`#fff`
})
