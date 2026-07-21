import{a as f,S as u,i as n}from"./assets/vendor-BGqwtSVv.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(e){if(e.ep)return;e.ep=!0;const o=t(e);fetch(e.href,o)}})();const d="56671223-37e43b5ca49c43ffc47d09138",p="https://pixabay.com/api/";function m(s){return f.get(p,{params:{key:d,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(r=>r.data)}const l=document.querySelector(".gallery"),c=document.querySelector(".loader-container"),g=new u(".gallery a");function h(){l.innerHTML=""}function y(){c.classList.remove("is-hidden")}function v(){c.classList.add("is-hidden")}function L(s){const r=s.map(t=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${t.largeImageURL}">
            <img
              class="gallery-image"
              src="${t.webformatURL}"
              alt="${t.tags}"
            />
          </a>

          <div class="image-info">
            <div class="info-item">
              <p class="info-label">Likes</p>
              <p class="info-value">${t.likes}</p>
            </div>

            <div class="info-item">
              <p class="info-label">Views</p>
              <p class="info-value">${t.views}</p>
            </div>

            <div class="info-item">
              <p class="info-label">Comments</p>
              <p class="info-value">${t.comments}</p>
            </div>

            <div class="info-item">
              <p class="info-label">Downloads</p>
              <p class="info-value">${t.downloads}</p>
            </div>
          </div>
        </li>
      `).join("");l.insertAdjacentHTML("beforeend",r),g.refresh()}const b=document.querySelector(".form");b.addEventListener("submit",w);function w(s){s.preventDefault();const r=s.currentTarget.elements["search-text"].value.trim();if(r===""){n.error({message:"Please enter a search term!",position:"topRight"});return}h(),y(),m(r).then(t=>{if(t.hits.length===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(t.hits),s.currentTarget.reset()}).catch(t=>{n.Toast.error({message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(t)}).finally(()=>{v()}),console.log(r)}
//# sourceMappingURL=index.js.map
