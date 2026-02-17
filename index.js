
let allAzkar = {};
const iconsMap = {
  "أذكار الصباح": "fa-sun",
  "أذكار المساء": "fa-moon",
  "أذكار بعد السلام من الصلاة المفروضة": "fa-mosque",
  "تسابيح": "fa-pray",
  "أذكار النوم": "fa-bed",
  "أذكار الاستيقاظ": "fa-bell",
  "أدعية قرآنية": "fa-book-quran",
  "أدعية الأنبياء": "fa-person-praying"
};

const iconsColor = {
  "أذكار الصباح": "#f1c40f",  
  "أذكار المساء": "#2980b9", 
  "أذكار بعد السلام من الصلاة المفروضة": "#27ae60", 
  "تسابيح": "#8e44ad",         
  "أذكار النوم": "#34495e",      
  "أذكار الاستيقاظ": "#e67e22",  
  "أدعية قرآنية": "#16a085",     
  "أدعية الأنبياء": "#c0392b"    
};

fetch("https://raw.githubusercontent.com/nawafalqari/azkar-api/56df51279ab6eb86dc2f6202c7de26c8948331c1/azkar.json")
    .then(res => res.json())
    .then(data => {
        allAzkar = data;
        const categoriesDiv = document.getElementById("categories");

        Object.keys(allAzkar).forEach(category => {
            const btn = document.createElement("button");
            btn.innerHTML = `
                <div class="circle">
                    <i class="fa-solid ${iconsMap[category]}" style="color:${iconsColor[category]}; font-size:28px;"></i>
                </div>
                ${category}
            `;
            btn.onclick = () => showAzkar(category);
            categoriesDiv.appendChild(btn);
        });
    });

function showAzkar(category) {
    const azkarContainer = document.getElementById("azkar-container");
    azkarContainer.innerHTML = "";

    const items = allAzkar[category].flatMap(x => Array.isArray(x) ? x : [x]);

    items.forEach(item => {
        let counter = Number(item.count) || 1;

        const zekrDiv = document.createElement("div");
        zekrDiv.classList.add("zekr");

        const zekrText = document.createElement("p");
        zekrText.textContent = item.content;

        const descriptionText = document.createElement("small");
        descriptionText.textContent = item.description || "";

        const countDiv = document.createElement("div");
        countDiv.classList.add("count");
        countDiv.textContent = counter;

        zekrDiv.addEventListener("click", () => {
            if (counter > 0) {
                counter--;
                countDiv.textContent = counter;
            }
            if (counter === 0) {
                zekrDiv.classList.add("done");
            }
        });

        zekrDiv.appendChild(zekrText);
        if(item.description) zekrDiv.appendChild(descriptionText);
        zekrDiv.appendChild(countDiv);
        azkarContainer.appendChild(zekrDiv);
    });
}