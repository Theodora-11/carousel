import { useRef, useState, useEffect } from "react";

export function useCarousel({ visibleSlides = 4, gap = 32, autoSlideInterval = 3000 }) {

  const wrapperRef = useRef(null);
  const nextBtnRef = useRef(null);
  const backBtnRef = useRef(null);

  const [transitioning, setTransitioning] = useState(false);
  const index = useRef(visibleSlides);
  const slideWidthRef = useRef(0);
  const countSlideRef = useRef(0);
  const transitioningRef = useRef(false);

  useEffect(() => {
    transitioningRef.current = transitioning;
  }, [transitioning]);


  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const teas = wrapper.querySelectorAll(".li-right-tea");
    const originalTeas = [...teas];
    const slideWidth = teas[0].offsetWidth + gap;
    slideWidthRef.current = slideWidth;
    countSlideRef.current = originalTeas.length;

    for (let i = 0; i < visibleSlides; i++) {
      const firstClone = originalTeas[i].cloneNode(true);
      const lastClone = originalTeas[originalTeas.length - 1 - i].cloneNode(true);
      wrapper.appendChild(firstClone);
      wrapper.insertBefore(lastClone, wrapper.firstChild);
    }

    wrapper.style.transform = `translateX(-${slideWidth * visibleSlides}px)`;
  }, [visibleSlides, gap]);


  function startTransition(i) {
    const wrapper = wrapperRef.current;
    const slideWidth = slideWidthRef.current;
    if (!wrapper) return;

    setTransitioning(true);
    wrapper.style.transition = "transform 0.7s ease-in-out"; 
    wrapper.style.transform = `translateX(-${slideWidth * i}px)`;
  }

  function showNext() {
    if (transitioning) return;
    index.current++;
    startTransition(index.current);
  }

  function showPrev() {
    if (transitioning) return;
    index.current--;
    startTransition(index.current);
  }

 
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const handleTransitionEnd = () => {
      const slideWidth = slideWidthRef.current;
      const countSlide = countSlideRef.current;

      if (index.current >= countSlide + visibleSlides) {
        wrapper.style.transition = "none";
        index.current = visibleSlides;
        wrapper.style.transform = `translateX(-${slideWidth * index.current}px)`;
        setTimeout(() => setTransitioning(false), 0);
        return;
      }

      if (index.current < visibleSlides) {
        wrapper.style.transition = "none";
        index.current = countSlide + visibleSlides - 1;
        wrapper.style.transform = `translateX(-${slideWidth * index.current}px)`;
        setTimeout(() => setTransitioning(false), 0);
        return;
      }

      setTransitioning(false);
    };

    wrapper.addEventListener("transitionend", handleTransitionEnd);
    return () => wrapper.removeEventListener("transitionend", handleTransitionEnd);
  }, [visibleSlides]);


  useEffect(() => {
    const handleResize = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const teas = wrapper.querySelectorAll(".li-right-tea");
      if (teas.length === 0) return;

      const slideWidth = teas[0].offsetWidth + gap;
      slideWidthRef.current = slideWidth;

      wrapper.style.transition = "none";
      wrapper.style.transform = `translateX(-${slideWidth * index.current}px)`;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [gap]);


  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    function moveSlide() {
      if (!transitioningRef.current && nextBtnRef.current) showNext();
    }

    let autoSlide = setInterval(moveSlide, autoSlideInterval);

    const handleMouseEnter = () => clearInterval(autoSlide);
    const handleMouseLeave = () => {
      autoSlide = setInterval(moveSlide, autoSlideInterval / 1.5); 
    };

    wrapper.addEventListener("mouseenter", handleMouseEnter);
    wrapper.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      wrapper.removeEventListener("mouseenter", handleMouseEnter);
      wrapper.removeEventListener("mouseleave", handleMouseLeave);
      clearInterval(autoSlide);
    };
  }, [autoSlideInterval]);

  return {
    wrapperRef,
    nextBtnRef,
    backBtnRef,
    showNext,
    showPrev,
  };
}
