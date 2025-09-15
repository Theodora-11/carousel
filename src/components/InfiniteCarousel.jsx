import { dataImages } from "../utils/dataImages";
import { Link } from "react-router-dom";
import { useCarousel } from "../hooks/useCarousel";

export default function InfiniteCarousel() {

  const { wrapperRef, nextBtnRef, backBtnRef, showNext, showPrev } =
  useCarousel({
    visibleSlides: 4,
    gap: 32,
    autoSlideInterval: 3000, 
  });

  function slugify(text) {
    return text.toLowerCase().replace("and", "&").replaceAll("-", " ");
  }


  return (
    <>
      <h1>Infinite Carousel</h1>
      <div className="container-carousel">
        <ul className="carousel-perfect-teas" ref={wrapperRef}>

          {dataImages.map((objTea, index) => {
            const imgUrl = new URL(
              `../assets/yourRightTeas/${objTea.src}`,
              import.meta.url
            ).href;

            return (
              <li key={index} className="li-right-tea">
                <Link to={`/`} className="link-perfect-tea">
                  <img
                    className="perfect-tea-img"
                    src={imgUrl}
                    alt={objTea.alt}
                  />
                </Link>
                <h3 className="title-tea-prefer">{slugify(objTea.title)}</h3>
              </li>
            );
          })}
        </ul>


        <div className="container__buttons">
          <button
            className="material-symbols-outlined buttons__back button-carousel"
            ref={backBtnRef}
            onClick={showPrev}
          >
            arrow_back_ios_new
          </button>

          <button
            className="material-symbols-outlined buttons__next button-carousel"
            ref={nextBtnRef}
            onClick={showNext}
          >
            arrow_forward_ios
          </button>
        </div>
      </div>
    </>
  );
}
