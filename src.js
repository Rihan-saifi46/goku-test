const lenis = new Lenis({
    smooth: true
  });
  
  // Lenis aur ScrollTrigger ko Sync Karna
  lenis.on('scroll', () => {
    ScrollTrigger.update();
  });
  
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  
  // GSAP Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);
  
  // ScrollTrigger ko Lenis ka custom scroller batao
  ScrollTrigger.scrollerProxy(document.body, {
    scrollTop(value) {
      return arguments.length ? lenis.scrollTo(value) : lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0, left: 0, width: window.innerWidth, height: window.innerHeight
      };
    }
  });

gsap.registerPlugin(ScrollTrigger);
let tl = gsap.timeline();
tl.to(".r>img",{
    x:-450,y:300,height:"70vh",width:"28vw",
    scrollTrigger:{
        scrub:2,pin:true,scroller:"body",   start: "15% 40%", 
        end: "65% 88%"
    }
})
tl.from(".img1", {
    y:200, 
    opacity: 0, delay:1, 
   scrollTrigger:{
    scrub:2,pin:true,scroller:"body",start:"25% 50%",end:"40% 52%"
   }
  });
tl.from(".img2", {
    y:200, 
    opacity: 0,
   scrollTrigger:{
    scrub:2,pin:true,scroller:"body",start:"45% 50%",end:"40% 52%",
   }
  });
tl.from(".i2", {
    y:-200, 
    opacity: 0,
   scrollTrigger:{
    scrub:2,pin:true,scroller:"body",start:"45% 50%",end:"40% 52%",
   }
  });
tl.from(".img3", {
    y:200, 
    opacity: 0,
   scrollTrigger:{
    scrub:2,pin:true,scroller:"body",start:"47% 50%",end:"40% 52%"
   }
  });
  tl.from(".i3", {
    y:-200, 
    opacity: 0,delay:1,
   scrollTrigger:{
    scrub:2,pin:true,scroller:"body",start:"47% 50%",end:"40% 52%",
   }
  });

// Responsive scroll trigger adjustment

ScrollTrigger.refresh();