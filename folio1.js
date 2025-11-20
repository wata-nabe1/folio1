const images =[
    "images/valorant main.png",
    "images/valorant 2.png",
];

let index = 0;
const img = document.getElementById("slideshow");

setInterval(()=>{
    index = (index+1) % images.length;
    img.style.opacity = 0;
    setTimeout(()=>{
        img.src = images[index];
        img.style.opacity = 1;
    },300);
},10000);

document.getElementById("downloadbtn").addEventListener("click",async()=>{
    const url = "https://valorant.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.ap.exe";

    try{
        const response = await fetch(url);
        if(!response.ok)throw new Error("ダウンロードに失敗しました");

        const blob = await response.blob();

        const downloadurl = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = downloadurl;
        a.download = "VALORANT_Installer.exe";
        document.body.appendChild(a);
        a.click();

        URL.revokeObjectURL(downloadurl);
        a.remove();

        console.log("ダウンロード完了");
    } catch(error){
        console.error("エラー:",error);
    }
});

document.addEventListener("DOMContentLoaded",()=>{
    const title = document.querySelector(".title");
    const content = document.querySelector(".game_content")

    let hasShown_title = false;

    window.addEventListener("scroll",()=>{
        const triggerPoint = 400;
        const scrollY = window.scrollY;

        if(scrollY > triggerPoint && !hasShown_title){
            hasShown_title = true;
            title.classList.add("fade-in");
            setTimeout(()=>{
                content.classList.add("show-content");
            },1000);
        }
        else if (scrollY <= triggerPoint && hasShown_title){
            hasShown_title = false;
            content.classList.remove("show-content");
            title.classList.remove("fade-in");
        }
    });
});

const character_images =[
    "images/VALORANT_Jett_Dark.png",
    "images/VALORANT_Sova_Dark.png",
    "images/Killjoy_Wallpapers_blue1.png",
    "images/VALORANT_Omen_Dark.png",
];

const character_texts = [
    "デュエリスト：正面の打ち合いに優れたアビリティを持った自己完結型アタッカーエージェント",
    "イニシエーター：敵の位置を特定する索敵と味方が有利に攻撃するためのアビリティを複数持ったサポーターエージェント",
    "センチネル：設置型のアビリティを使い広いエリアを防衛、管理し戦局を有利に保つエージェント",
    "コントローラー：視界を遮るスモークをエリアに設置し危険なエリアを安全に確保していくエージェント"
];

let index_character = 0;
const img_character = document.getElementById("character_slide");
const text_character = document.getElementById("character_text");
const character_next = document.getElementById("arrow_characternext");
const character_back = document.getElementById("arrow_characterback");

img_character.style.transition="opacity 0.3s ease";
text_character.style.transition="opacity 0.3s ease";

character_next.addEventListener("click",()=>{
    index_character = (index_character+1)%character_images.length;
    changeCharacterImage();
});

character_back.addEventListener("click",()=>{
    index_character = (index_character-1 + character_images.length)%character_images.length;
    changeCharacterImage();
});

function changeCharacterImage(){
    img_character.style.opacity = 0;
    text_character.style.opacity = 0;

    setTimeout(()=>{
        img_character.src = character_images[index_character];
        text_character.textContent = character_texts[index_character];

        img_character.style.opacity = 1;
        text_character.style.opacity = 1;
    },300);
}

document.addEventListener("DOMContentLoaded",()=>{
    const title_character = document.querySelector(".character_title");
    const content_character = document.querySelector(".character_image");

    let  hasShown_character = false;

    window.addEventListener("scroll",()=>{
        const triggerPoint_character = 1200;
        const scrollY_character = window.scrollY;

        if(scrollY_character > triggerPoint_character && !hasShown_character){
            hasShown_character = true;
            title_character.classList.add("fade_in_character");
            setTimeout(()=>{
                content_character.classList.add("show_content_character");
            },1000);
        }
        else if(scrollY_character <= triggerPoint_character && hasShown_character){
            hasShown_character = false;
            content_character.classList.remove("show_content_character");
            title_character.classList.remove("fade_in_character");
        }
    });
});

const map_images =[
    "images/acent1.avif",
    "images/ヘイブン1.avif",
    "images/sunset1.avif",
    "images/sprit1.avif",
    "images/pearl1.avif",
    "images/lotus1.avif",
    "images/karo1.avif",
    "images/icebox1.avif",
    "images/fra1.avif",
    "images/breeze1.avif",
    "images/bind1.avif",
    "images/abys1.avif"
];

const map_candidates = {
    "acent1.avif":[
        "images/acent1.avif",
        "images/acent名称.avif",
        "images/acent2.avif",
        "images/acent3.avif",
        "images/acent4.avif"
    ],
    "ヘイブン1.avif":[
        "images/ヘイブン1.avif",
        "images/ヘイブン名称.webp",
        "images/ヘイブン2.avif",
        "images/ヘイブン4.avif"
    ],
    "sunset1.avif":[
        "images/sunset1.avif",
        "images/sunset名称.avif",
        "images/sunset2.avif",
        "images/sunset3.avif",
        "images/sunset4.avif"
    ],
    "sprit1.avif":[
        "images/sprit1.avif",
        "images/sprit名称.avif",
        "images/sprit2.avif",
        "images/sprit3.avif",
        "images/sprit4.avif"
    ],
    "pearl1.avif":[
        "images/pearl1.avif",
        "images/pearl名称.avif",
        "images/pearl2.avif",
        "images/pearl3.avif",
        "images/pearl4.avif"
    ],
    "lotus1.avif":[
        "images/lotus1.avif",
        "images/lotus名称.avif",
        "images/lotus2.avif",
        "images/lotus3.avif",
        "images/lotus4.avif"
    ],
    "karo1.avif":[
        "images/karo1.avif",
        "images/カロード名称.avif",
        "images/karo2.avif",
        "images/karo3.avif",
        "images/karo4.avif"
    ],
    "icebox1.avif":[
        "images/icebox1.avif",
        "images/icebox名称.avif",
        "images/icebox2.avif",
        "images/icebox3.avif",
        "images/icebox4.avif"
    ],
    "fra1.avif":[
        "images/fra1.avif",
        "images/fra名称.avif",
        "images/fra2.avif",
        "images/fra3.avif",
        "images/fra4.avif"
    ],
    "breeze1.avif":[
        "images/breeze1.avif",
        "images/breeze名称.avif",
        "images/breeze2.avif",
        "images/breeze3.avif",
        "images/breeze4.avif"
    ],
    "bind1.avif":[
        "images/bind1.avif",
        "images/bind名称.webp",
        "images/bind2.avif",
        "images/bind3.avif",
        "images/bind4.avif"
    ],
    "abys1.avif":[
        "images/abys1.avif",
        "images/abys.avif",
        "images/abys2.avif",
        "images/abys3.avif",
        "images/abys4.avif"
    ]
};

let index_map = 0;
const img_map = document.getElementById("map_slide");
const img_submap = document.getElementById("map_subcontainer");

img_map.style.transition="opacity 0.3s ease";

function changeMapImage(){
    img_map.style.opacity = 0;

    setTimeout(()=>{
        img_map.src = map_images[index_map];

        img_map.style.opacity = 1;
    },300);
}

img_map.addEventListener("click",()=>{
    const currentfile = map_images[index_map].split("/").pop();
    const candidates = map_candidates[currentfile]||[];

    img_submap.innerHTML = "";

    if(candidates.length === 0)return;

    candidates.forEach((src,i)=>{
        const img_make = document.createElement("img");
        img_make.src = src;
        img_make.classList.add("submap_img");
        img_make.addEventListener("click",()=>{
            img_map.src = src;
            img_submap.classList.remove("show");
        });
        img_submap.appendChild(img_make);
    });
    img_submap.classList.toggle("show");
});

document.addEventListener("DOMContentLoaded",()=>{
    const title_map = document.querySelector(".map_title");
    const content_map  = document.querySelector(".map_image");

    let hasShown_map = false;

    window.addEventListener("scroll",()=>{
        const triggerPoint_map = 1800;
        const scrollY_map = window.scrollY;

        if(scrollY_map > triggerPoint_map && !hasShown_map){
            hasShown_map = true;
            title_map.classList.add("fade_in_map");
            setTimeout(()=>{
                content_map.classList.add("show_content_map");
            },1000);
        }
        else if(scrollY_map <= triggerPoint_map && hasShown_map){
            hasShown_map = false;
            content_map.classList.remove("show_content_map");
            title_map.classList.remove("fade_in_map");
        }
    });
});
