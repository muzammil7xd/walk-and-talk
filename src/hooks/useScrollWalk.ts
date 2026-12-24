import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { catches, catchAt, roadTime, seated, seatedFrame, sprite, walkFrame } from "../config/character";

const end = 6.32;
const chapters = ["Intro", "About", "Skills", "Experience", "After hours", "Connect"];
const chapterStarts = [.5, 1.49, 2.71, 4.63, 5.62];

function addChapters(journey: gsap.core.Timeline, scene: HTMLElement, actor: HTMLElement) {
  const remaining = seated.bench - seated.end;
  for (const [layer, shift] of [[".far",-28], [".street",-94], [".marks",-163]] as const) {
    journey.to(layer, { xPercent:shift * roadTime(end) / seated.start, duration:remaining }, seated.end);
  }
  journey
    .to(".about", { x:()=>-innerWidth, autoAlpha:0, duration:.36 }, seated.end)
    .to(".street", { opacity:.47, duration:.4 }, seated.end)
    .to(".far", { opacity:.28, duration:.4 }, seated.end)
    .set(".skills", { visibility:"visible" }, 1.41)
    .fromTo(".skills-heading", { opacity:0, yPercent:40 }, { opacity:1, yPercent:0, duration:.22 }, 1.49)
    .fromTo(".skills-heading path", { strokeDasharray:1, strokeDashoffset:1 }, { strokeDashoffset:0, duration:.23 }, 1.68)
    .to(".skills", { yPercent:-44, autoAlpha:0, duration:.32 }, 2.51)
    .to(".street, .far", { opacity:.18, duration:.28 }, 2.62);

  scene.querySelectorAll<HTMLElement>(".badge").forEach((badge, i) => {
    const side = i % 2 ? 1 : -1;
    const hand = () => actor.offsetWidth * .25;
    const portrait = () => scene.offsetWidth <= scene.offsetHeight;
    const beat = catches[i];
    journey.fromTo(badge, {
      xPercent:-50, yPercent:50, x:()=>side*scene.offsetWidth*.23, y:()=>-scene.offsetHeight, rotation:side*65, scale:.65,
    }, {
      x:hand, y:0, rotation:0, scale:.24, ease:"power2.in", duration:.2,
    }, beat-.2)
    .to(badge, {
      x:()=>side*scene.offsetWidth*(portrait() ? .25 : i<2 ? .309 : .257),
      y:()=>scene.offsetHeight*(portrait() ? (i<2 ? .335 : .535) : (i<2 ? .275 : .555))
        - badge.offsetTop - badge.offsetHeight,
      rotation:side*(i<2 ? 3 : -2), scale:1, ease:"back.out(1.4)", duration:.19,
    }, beat);
  });

  const [first, second] = scene.querySelectorAll<HTMLElement>(".office");
  journey
    .fromTo(first, { xPercent:100, autoAlpha:0 }, { xPercent:0, autoAlpha:1, duration:.4, ease:"power1.out" }, 2.66)
    .to(first, { xPercent:-100, autoAlpha:0, duration:.43 }, 3.44)
    .fromTo(second, { xPercent:100, autoAlpha:0 }, { xPercent:0, autoAlpha:1, duration:.43, ease:"power1.out" }, 3.56)
    .to(second, { xPercent:-100, autoAlpha:0, duration:.43 }, 4.36)
    .fromTo(".after-hours", { xPercent:100, autoAlpha:0 }, { xPercent:0, autoAlpha:1, duration:.5, ease:"power1.out" }, 4.48)
    .fromTo(".meetup-line", { strokeDasharray:1, strokeDashoffset:1 }, { strokeDashoffset:0, duration:.26 }, 4.82)
    .to(".after-hours", { xPercent:-100, autoAlpha:0, duration:.42 }, 5.33)
    .fromTo(".connect", { autoAlpha:0 }, { autoAlpha:1, duration:.28 }, 5.57)
    .fromTo(".connect-copy", { yPercent:36 }, { yPercent:0, duration:.35, ease:"power2.out" }, 5.57)
    .fromTo(".link-border path", { strokeDasharray:1, strokeDashoffset:1 }, { strokeDashoffset:0, duration:.21, stagger:.04 }, 5.74)
    .set(".link-border path", { strokeDasharray:"none" }, seated.bench)
    .fromTo(".bench", { x:()=>innerWidth*.8 }, { x:0, duration:.45, ease:"power1.out" }, seated.bench-.45)
    .fromTo(".speech-bubble", { scale:.18, opacity:0 }, { scale:1, opacity:1, duration:.17, ease:"back.out(1.35)" }, seated.bench+.08)
    .to(".meter i", { scaleX:1, duration:end }, 0);
}

export default function useScrollWalk(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scene = root.current!;
    const canvas = scene.querySelector("canvas")!;
    const ctx = canvas.getContext("2d");
    const sheet = new Image();
    const seatSheet = new Image();
    const media = gsap.matchMedia();
    gsap.registerPlugin(ScrollTrigger);

    function showError() {
      scene.querySelector<HTMLElement>('[role="alert"]')!.hidden = false;
    }
    if (!ctx) return showError();

    sheet.onerror = seatSheet.onerror = showError;
    let loaded = 0;
    sheet.onload = seatSheet.onload = () => {
      if (++loaded !== 2) return;
      if (sheet.width !== sheet.height * sprite.frames ||
          seatSheet.width !== seatSheet.height * seated.frames) return showError();
      let last = -1;
      let lastSource = sheet;
      function draw(frame: number, source = sheet) {
        if (frame === last && source === lastSource) return;
        last = frame;
        lastSource = source;
        const size = source.height;
        ctx!.clearRect(0, 0, canvas.width, canvas.height);
        ctx!.drawImage(source, frame * size, 0, size, size, 0, 0, canvas.width, canvas.height);
      }
      media.add("(prefers-reduced-motion: reduce)", () => {
        draw(8);
        gsap.set(".actor", { opacity: 1 });
      }, scene);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({ lerp: .105 });
        lenis.on("scroll", ScrollTrigger.update);
        const actor = scene.querySelector<HTMLElement>(".actor")!;
        const replay = scene.querySelector<HTMLButtonElement>(".replay")!;
        const road = scene.querySelector<HTMLElement>(".street")!;
        const hint = scene.querySelector(".hint")!;
        const chapter = scene.querySelector(".chapter strong")!;
        const name = scene.querySelector(".chapter span")!;
        const about = scene.querySelector<HTMLElement>(".about")!;
        const trail = scene.querySelector<SVGElement>(".ink-trail")!;
        const dust = gsap.utils.toArray<HTMLElement>(".dust i", scene);
        const moveY = gsap.quickSetter(canvas, "y", "px");
        const shake = gsap.quickSetter(scene.querySelector(".camera"), "x", "px");
        const rush = gsap.quickSetter(scene.querySelector(".rush"), "opacity");
        const streaks = gsap.quickSetter(scene.querySelector(".marks"), "filter");
        let distance = 0, direction = 1, speed = 0, previous = 0;
        let landed = false;
        const puff = gsap.fromTo(dust, { x: 0, y: 0, opacity: 1 }, {
          x: i => (i % 2 ? -1 : 1) * (26 + i*6), y: i => -8 - (i*11 % 31),
          opacity: 0, duration: .56, paused: true, immediateRender: false,
        });
        const intro = gsap.timeline({ paused: true })
          .call(() => { landed = false; draw(9); })
          .fromTo(".actor", { y: "-100svh", opacity: 1 }, { y: 0, duration: .72, ease: "power3.in" })
          .fromTo(".shadow-ink", { scale: .12 }, { scale: 1, duration: .7 }, 0)
          .call(() => { puff.restart(); draw(8); })
          .fromTo(".actor", { scaleY: .89 }, { scaleY: 1, duration: .26, ease:"back.out(3)", immediateRender:false })
          .call(() => draw(10))
          .call(() => { landed = true; draw(8); }, [], "+=.76");
        const lettering = gsap.timeline({ paused:true })
          .from("h1 b", { yPercent: 45, opacity: 0, stagger: .044, duration:.53, ease:"power3.out" })
          .from(".title p svg", { scaleX:0, transformOrigin:"left", duration:.4 }, .48);
        const journey = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: scene, start: "top top", end: () => `+=${innerHeight * 2.6 * end}`,
            pin: true, scrub: true, invalidateOnRefresh: true,
            onUpdate: self => {
              const text = self.progress >= .999 ? "Scroll back" : "Scroll to walk";
              if (hint.textContent !== text) hint.textContent = text;
              const position = self.progress * end;
              const index = chapterStarts.filter(start => position >= start).length;
              const section = `0${index + 1}`;
              if (chapter.textContent !== section) {
                chapter.textContent = section;
                name.textContent = chapters[index];
              }
            },
          },
        })
          .to(".far", { xPercent:-28, duration:seated.start }, 0)
          .to(".street", { xPercent:-94, duration:seated.start }, 0)
          .to(".marks", { xPercent:-163, duration:seated.start }, 0)
          .to(".plane", { x:()=>innerWidth*-1.2, y:()=>innerHeight*-.5, rotation:-17, duration:.65 }, 0)
          .to(".label, .greeting", { opacity:0, y:-24, duration:.13 }, 0)
          .to("h1 span", {
            x: i => (i-3.5)*innerWidth*.042, yPercent:i=>-40-Math.sin(i)*20, skewX:-14,
            opacity:0, duration:.32, stagger:.021, ease:"power1.inOut",
          }, .025)
          .to(".bleed", { opacity:.85, yPercent:14, duration:.14, stagger:.021 }, .025)
          .to(".title p", { yPercent:-100, opacity:0, duration:.22 }, .18)
          .to(".street", { opacity:.13, duration:.38 }, .48)
          .to(".far", { opacity:.12, duration:.38 }, .48)
          .set(about, { visibility:"visible" }, .39)
          .fromTo(".about h2 span", { opacity:0, yPercent:64, skewX:12 },
            { opacity:1, yPercent:0, skewX:0, stagger:.015, duration:.19, ease:"power2.out" }, .4)
          .fromTo(".about-title .note", { opacity:0 }, { opacity:1, duration:.17 }, .45)
          .fromTo(".underline-ink", { strokeDasharray:1, strokeDashoffset:1 }, { strokeDashoffset:0, duration:.22 }, .56)
          .fromTo(".bio", { xPercent:170, opacity:0 }, { xPercent:0, opacity:1, duration:.32, ease:"power2.out" }, .49)
          .fromTo(".desk", { x:()=>innerWidth*.8 }, { x:0, duration:.35, ease:"power1.out" }, .53)
          .fromTo(".chair", { x:()=>-innerWidth*.62 }, { x:0, duration:.21, ease:"power1.out" }, .67);
        addChapters(journey, scene, actor);

        let stride = 1, travel = 0;
        function measure() {
          stride = actor.offsetWidth * .108;
          travel = road.offsetWidth * .94 / seated.start;
          previous = roadTime(journey.time());
        }
        measure();
        ScrollTrigger.addEventListener("refresh", measure);
        function play() {
          trail.style.opacity = "0";
          canvas.style.scale = "1";
          moveY(0);
          direction = 1;
          intro.restart();
          lettering.restart();
        }
        function restart() {
          lenis.scrollTo(0, { immediate:true });
          previous = 0;
          speed = distance = 0;
          play();
        }
        replay.addEventListener("click", restart);
        if (!window.scrollY) play();
        else intro.progress(1);

        const guide = scene.querySelector<HTMLElement>(".guide")!;
        let visit: gsap.core.Tween | undefined;
        function enter(event: Event) {
          const building = event.currentTarget as HTMLButtonElement;
          if (visit) {
            visit.play();
            return;
          }
          const door = building.querySelector(".door")!.getBoundingClientRect();
          const start = guide.getBoundingClientRect();
          lenis.stop();
          trail.style.opacity = "0";
          speed = 0;
          canvas.style.scale = "1";
          visit = gsap.to(guide, {
            x:door.left + door.width/2 - start.left - start.width/2, scale:.33,
            transformOrigin:"50% 98%", duration:.53, ease:"power1.inOut",
            onUpdate() { draw(walkFrame(this.progress()*16, true)); },
            onReverseComplete() {
              visit = undefined;
              gsap.set(guide, { clearProps:"transform,transformOrigin" });
              lenis.start();
            },
          });
        }
        function leave() {
          if (!visit) return;
          canvas.style.scale = "-1 1";
          if (visit.progress() === 0) visit.progress(.01);
          visit.reverse();
        }
        const entrances = scene.querySelectorAll<HTMLButtonElement>(".enter");
        const interiors = scene.querySelectorAll("dialog");
        entrances.forEach(button => button.addEventListener("click", enter));
        interiors.forEach(dialog => dialog.addEventListener("close", leave));

        function tick(time: number, ms: number) {
          lenis.raf(time * 1000);
          if (visit) return;
          const progress = journey.time();
          const roadProgress = roadTime(progress);
          const delta = (roadProgress - previous) * travel;
          previous = roadProgress;
          // ScrollTrigger offsets a pin at the page origin by a fraction of a pixel.
          const moving = Math.abs(delta) > .02;
          if (moving) {
            if (!landed) intro.progress(1);
            direction = Math.sign(delta);
            canvas.style.scale = `${direction} 1`;
            distance += Math.abs(delta) / stride;
          }
          if (!landed) return;
          const velocity = Math.abs(delta) * 1000 / Math.max(ms, 1);
          speed = Math.max(Math.min(velocity, stride * 85), speed * Math.exp(-ms/95));
          const run = gsap.utils.clamp(0, 1, (speed/stride - 22)/40);
          if (speed > .1) {
            const strength = Math.min(1, speed / (stride * 4));
            trail.style.opacity = `${strength * .86}`;
            trail.style.transform = `scale(${direction * (.6 + run * .55)},${.68 + .2*Math.sin(distance*.68) + run*.35})`;
          } else {
            trail.style.opacity = "0";
          }
          const pose = seatedFrame(progress, time);
          if (pose !== null) {
            canvas.style.scale = "1";
            draw(pose, seatSheet);
            moveY(0);
          } else if (catchAt(progress)) {
            canvas.style.scale = "1";
            draw(10);
            moveY(0);
          } else {
            canvas.style.scale = `${direction} 1`;
            draw(walkFrame(distance, moving, progress, direction));
            moveY(moving ? -Math.abs(Math.sin(distance*Math.PI/4))*3 : Math.sin(time*2.8)*1.2);
          }
          shake(run * Math.sin(time*105)*2);
          rush(run * (.45 + .2*Math.cos(time*42)));
          streaks(run ? `blur(${run*2}px) drop-shadow(14px 0 0 #1118)` : "none");
          if (run && moving && !puff.isActive()) puff.restart();
        }
        gsap.ticker.add(tick);
        return () => {
          entrances.forEach(button => button.removeEventListener("click", enter));
          interiors.forEach(dialog => dialog.removeEventListener("close", leave));
          visit?.kill();
          gsap.set(guide, { clearProps:"transform,transformOrigin" });
          replay.removeEventListener("click", restart);
          ScrollTrigger.removeEventListener("refresh", measure);
          gsap.ticker.remove(tick);
          lenis.destroy();
          canvas.removeAttribute("style");
          trail.removeAttribute("style");
          about.style.removeProperty("visibility");
          scene.querySelector<HTMLElement>(".skills")!.style.removeProperty("visibility");
          shake(0);
          rush(0);
          streaks("none");
        };
      }, scene);
    };
    sheet.src = sprite.src;
    seatSheet.src = seated.src;
    return () => {
      sheet.onload = sheet.onerror = null;
      seatSheet.onload = seatSheet.onerror = null;
      media.revert();
    };
  }, [root]);
}
