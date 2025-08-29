const galleryItems = [
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg",
      description: "Hokkaido Flower",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg",
      description: "Container Haulage Freight",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg",
      description: "Aerial Beach View",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg",
      original: "https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg",
      description: "Flower Blooms",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg",
      original: "https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg",
      description: "Alpine Mountains",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg",
      description: "Mountain Lake Sailing",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
      description: "Alpine Spring Meadows",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
      description: "Nature Landscape",
    },
    {
      preview: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg",
      original: "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
      description: "Lighthouse Coast Sea",
    },
  ];
  

  const listRef = document.querySelector(".js-gallery");
  const lightboxRef = document.querySelector(".js-lightbox");
  const lightboxImage = document.querySelector(".lightbox__image");
  const closeModalBtn = document.querySelector(".lightbox__button");
  const lightboxOverlay = document.querySelector(".lightbox__overlay");
  const prevBtn = document.querySelector('[data-action="prev"]');
  const nextBtn = document.querySelector('[data-action="next"]');
  const counterRef = document.getElementById("lightbox-counter");
  
  let currentIndex = null;
  

  const galleryMarkup = galleryItems
    .map(
      ({ preview, original, description }) => `
      <li class="gallery__item">
        <a class="gallery__link" href="${original}">
          <img
            class="gallery__image"
            src="${preview}"
            data-source="${original}"
            alt="${description}"
          />
        </a>
      </li>`
    )
    .join("");
  
  listRef.innerHTML = galleryMarkup;
  

  listRef.addEventListener("click", onGalleryClick);
  closeModalBtn.addEventListener("click", closeModal);
  lightboxOverlay.addEventListener("click", onBackdropClick);
  window.addEventListener("keydown", onKeyDown);
  prevBtn.addEventListener("click", showPrevImage);
  nextBtn.addEventListener("click", showNextImage);
  

  function onGalleryClick(event) {
    event.preventDefault();
  
    if (event.target.nodeName !== "IMG") return;
  
    const originalSrc = event.target.dataset.source;
    const alt = event.target.alt;
  
    currentIndex = galleryItems.findIndex(item => item.original === originalSrc);
  
    openModal(originalSrc, alt);
  }
  
  function openModal(src, alt) {
    lightboxRef.classList.add("is-open");
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    updateCounter();
  }
  

  function closeModal() {
    lightboxRef.classList.remove("is-open");
    lightboxImage.src = "";
    lightboxImage.alt = "";
    currentIndex = null;
  }
  

  function onBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }
  

  function onKeyDown(event) {
    if (!lightboxRef.classList.contains("is-open")) return;
  
    switch (event.code) {
      case "Escape":
        closeModal();
        break;
      case "ArrowLeft":
        showPrevImage();
        break;
      case "ArrowRight":
        showNextImage();
        break;
    }
  }
  

  function showPrevImage() {
    if (currentIndex === null) return;
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightboxImage();
  }
  
  function showNextImage() {
    if (currentIndex === null) return;
    currentIndex = (currentIndex + 1) % galleryItems.length;
    updateLightboxImage();
  }
  
  function updateLightboxImage() {
    const item = galleryItems[currentIndex];
  
    lightboxImage.style.opacity = "0";
  
    setTimeout(() => {
      lightboxImage.src = item.original;
      lightboxImage.alt = item.description;
      lightboxImage.style.opacity = "1";
      updateCounter();
    }, 150);
  }
  

  function updateCounter() {
    if (counterRef) {
      counterRef.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
    }
  }
  