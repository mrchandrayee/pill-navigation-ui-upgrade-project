document.querySelectorAll(".demo").forEach((demo)=>{
  const items=demo.querySelectorAll(".pill-item");
  const output=demo.querySelector(".selection");
  items.forEach((item)=>{
    item.addEventListener("click",()=>{
      items.forEach((button)=>{
        const selected=button===item;
        button.classList.toggle("active",selected);
        button.setAttribute("aria-pressed",String(selected));
      });
      if(output) output.textContent=`Selected: ${item.dataset.tab.toUpperCase()}`;
    });
  });
});