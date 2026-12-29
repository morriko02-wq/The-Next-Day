// Supabase connection
const SUPABASE_URL = "https://leepeloamxhgstaiqrku.supabase.co";
const SUPABASE_KEY = "sb_publishable_ipGggTIijw_g1ChYY8ZO0A_M1YPVDCQ";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Test Supabase connection
async function testSupabaseConnection() {
    const { data, error } = await supabaseClient
        .from("wishes")
        .select("id")
        .limit(1);

    if (error) {
        console.error("Supabase connection failed:", error.message);
    } else {
        console.log("Supabase connected successfully!");
    }
}

testSupabaseConnection();
const openButton = document.getElementById("openButton");

const firstPage = document.querySelector(".invitation");
const invitationPage = document.getElementById("invitationPage");

openButton.addEventListener("click", function () {
    firstPage.classList.add("hidden");
    invitationPage.classList.remove("hidden");
});

const continueButton = document.getElementById("continueButton");

const archivePage = document.getElementById("archivePage");

continueButton.addEventListener("click", function () {

    // Hide invitation page
    invitationPage.classList.add("hidden");

    // Show museum with curtains closed
    archivePage.classList.remove("curtains-open");
    archivePage.classList.remove("hidden");

    // Wait until the museum is rendered
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {

            // Open both curtains
            archivePage.classList.add("curtains-open");

        });
    });

});

/* 3D Inteaction museum */
{
    const room = document.querySelector('.museum-room');
    const scene = document.querySelector('.gallery-wall');
    let x = 50, y = 48, lastX = 0, lastY = 0, dragging = false;
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    room.addEventListener('pointerdown', e => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        room.setPointerCapture(e.pointerId);
    });

    room.addEventListener('pointermove', e => {
        if (!dragging) return;
        x = clamp(x + (e.clientX - lastX) / room.clientWidth * 100, 0, 100);
        y = clamp(y + (e.clientY - lastY) / room.clientHeight * 100, 15, 85);
        lastX = e.clientX;
        lastY = e.clientY;
        scene.style.perspectiveOrigin = `${x}% ${y}%`;
    });

    const stop = () => dragging = false;
    room.addEventListener('pointerup', stop);
    room.addEventListener('pointercancel', stop);
}

const photos = [
    { src: "Images/Ayi.jpg",            title: "Ayi Hirono",             text: "I'm not gonna lie when I say you're the cutest Hirono ever. I want this one for me, may I?" },
    { src: "Images/First chibi.jpg", title: "It's us",  text: "For Merlin's sake, I wanna kiss your hands then hold it" },
    { src: "Images/Nji.jpg",            title: "Nji Hirono",             text: "Kalau yang lain lovebird, aku mau gak jadi lovehirono Ayi? Mau mauu" },
    { src: "Images/Youre the good.jpg", title: "God's best painting", text: "I hate it when you wear that glasses, the way you slightly tilt your bangs, wear a casual tee, make it all look effortlessly good on you, and somehow had me falling for you like a fool" },
    { src: "Images/First time we meet.jpg", title: "Hi, my future lover",  text: "This would never be my regret" },
    { src: "Images/The best for last.jpg", title: "First kiss",  text: "If this is how you say hello, I'd hate to see you say goodbye" },
    { src: "Images/I'll always reach you.jpg", title: "Reach",  text: "Perhaps, it's the most familiar way back" },
    { src: "Images/Face card.jpg", title: "Face card never declined",  text: "Verification succeeded, may I ask for more verification?" },
    { src: "Images/Prettiest.jpg", title: "Sweetest",  text: "If you were my dream, I'd probably sleep a little longer" },
    { src: "Images/My Jose.jpg", title: "Morning", text: "You know how to fill my energy in the morning with being the prettiest human form" },
    { src: "Images/Daint Adnan Husain.jpg", title: "Hold you", text: "I'd like to hold you, if only for a moment" },
    { src: "Images/Happy weekend.jpg", title: "Best morning view", text: "Oh to wake up in the morning next to you" },
    { src: "Images/Pardon.jpg", title: "Prettiest", text: "I can tell you're the reason why love songs exist" },
    { src: "Images/Bodoamat.jpg", title: "Like a duck", text: "Lucu banget, Ay. Cantik, gemes, breathtaking, gorgeous, divine, lovely, graceful, stunning, admirable. Is the cutest people like to say bodoamat?" },
    { src: "Images/Christmas.jpg", title: "Christmas", text: "I owe you with all of my love" },
];

/* Hang all 15 photos */
(() => {
  const room = document.querySelector('.museum-room');
  const gallery = document.querySelector('.gallery-wall');
  gallery.querySelectorAll('.photo-frame').forEach(frame => frame.remove());

  const corridor = document.createElement('div');
  corridor.className = 'corridor';
  corridor.append(...gallery.children);
  gallery.append(corridor);

  function hang(wall, index, className) {
    const frame = document.createElement('button');
    frame.className = `photo-frame ${className}`;
    frame.dataset.photo = index;
    const img = document.createElement('img');
    img.src = photos[index].src;
    img.alt = photos[index].title;
    frame.append(img);
    corridor.querySelector(`.face.${wall}`).append(frame);
    return frame;
  }

  hang('back', 1, 'photo-center');
  const walls = { left: [0, 3, 4, 5, 6, 7, 8], right: [2, 9, 10, 11, 12, 13, 14] };
  Object.entries(walls).forEach(([wall, list]) => {
    list.forEach((index, i) => {
      hang(wall, index, 'wall-frame').style[wall] = `${55 + i * 34}cqw`;
    });
  });

  // Two more chandeliers 
  const lamp = corridor.querySelector('.chandelier');
  [130, 230].forEach(depth => {
    const copy = lamp.cloneNode(true);
    copy.style.setProperty('--lamp-depth', `${depth}cqw`);
    corridor.append(copy);
  });

  // Walking
  const END = 240;
  let position = 0;
  function walk(step) {
    const next = Math.min(END, Math.max(0, position + step));
    const moved = next !== position;
    position = next;
    corridor.style.transform = `translateZ(${position}cqw)`;
    return moved;
  }

  room.addEventListener('wheel', e => {
    if (walk(e.deltaY * 0.12)) e.preventDefault();
  }, { passive: false });

  const controls = document.createElement('div');
  controls.className = 'walk-controls';
  [['▲', 34, 'Walk forward'], ['▼', -34, 'Walk back']].forEach(([label, step, name]) => {
    const button = document.createElement('button');
    button.textContent = label;
    button.setAttribute('aria-label', name);
    button.addEventListener('pointerdown', e => e.stopPropagation());
    button.addEventListener('click', () => walk(step));
    controls.append(button);
  });
  room.append(controls);
})();

{
    const viewer = document.querySelector('.viewer');
    const track = viewer.querySelector('.viewer-track');
    const count = viewer.querySelector('.viewer-count');
    const room = document.querySelector('.museum-room');

    photos.forEach(photo => {
        const slide = document.createElement('figure');
        slide.className = 'viewer-slide';
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.title;
        const caption = document.createElement('figcaption');
        const title = document.createElement('h2');
        title.textContent = photo.title;
        const text = document.createElement('p');
        text.textContent = photo.text;
        caption.append(title, text);
        slide.append(img, caption);
        track.append(slide);
    });

    const current = () => Math.round(track.scrollLeft / track.clientWidth);
    const updateCount = () => count.textContent = `${current() + 1} / ${photos.length}`;
    const go = step => track.scrollBy({ left: step * track.clientWidth, behavior: 'smooth' });

    document.querySelectorAll('.photo-frame').forEach(frame => {
    
        frame.addEventListener('pointerdown', e => e.stopPropagation());
        frame.addEventListener('click', () => {
            const r = room.getBoundingClientRect();
            const f = frame.getBoundingClientRect();
            room.style.transformOrigin =
                `${f.left + f.width / 2 - r.left}px ${f.top + f.height / 2 - r.top}px`;

            const zoom = room.animate(
                [{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }],
                { duration: 450, easing: 'ease-in' }
            );
            zoom.onfinish = () => {
                if (viewer.open) return;
                viewer.showModal();
                track.scrollLeft = Number(frame.dataset.photo) * track.clientWidth;
                updateCount();
            };
        });
    });

    track.addEventListener('scroll', updateCount);
    viewer.querySelector('.viewer-prev').addEventListener('click', () => go(-1));
    viewer.querySelector('.viewer-next').addEventListener('click', () => go(1));
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft')  { e.preventDefault(); go(-1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    });
}

(() => {
  const room = document.querySelector('.museum-room');
  const hint = room.querySelector('.frame-hint');

  room.append(hint);
  room.querySelectorAll('.photo-frame').forEach(frame => {
    frame.addEventListener('click', () => { hint.hidden = true; });
  });
})();

// Navigation to wishing room
(() => {
    const archive = document.getElementById("archivePage");
    const wishing = document.getElementById("wishingPage");
    const nightRooms = document.getElementById("nightRooms");

    function syncRooms() {
        const open = !archive.classList.contains("hidden");

        nightRooms.classList.toggle("hidden", !open);
        wishing.classList.toggle("hidden", !open);

        document.documentElement.classList.toggle("rooms-on", open);
    }
    new MutationObserver(syncRooms).observe(archive, { attributes: true, attributeFilter: ["class"] });
    syncRooms();

    // Gachapon
    const wishes = [
        "Wishing happiness find you wherever you go, and may your happy pretty smile be what the world sees.",
        "I hope life keeps bringing kind people your way, that I get to be one of them.",
        "May we grow in our own directions, and still have things to share along the way."
    ];
    let left = [...wishes];
    let current = "";

    const machine = document.querySelector(".gacha");
    const knob = document.getElementById("gachaKnob");
    const capsule = document.getElementById("gachaCapsule");
    const status = document.getElementById("gachaStatus");
    const list = document.getElementById("wishList");
    const reset = document.getElementById("gachaReset");

    // Ayis's wish form
const ayiWishArea = document.getElementById("ayiWishArea");
const ayiWishForm = document.getElementById("ayiWishForm");
const ayiWishText = document.getElementById("ayiWishText");
const ayiWishProgress = document.getElementById("ayiWishProgress");
const ayiWishStatus = document.getElementById("ayiWishStatus");
const ayiWishStars = document.getElementById("ayiWishStars");
const submitAyiWish = document.getElementById("submitAyiWish");
const sendStarsButton = document.getElementById("sendStarsButton");

let ayiWishCount = 0;
let ayiSubmitting = false;

    knob.addEventListener("click", () => {
        if (!left.length || current) return;
        current = left.splice(Math.floor(Math.random() * left.length), 1)[0];
        knob.disabled = true;
        machine.classList.add("spin");
        status.textContent = "Spinning...";
        setTimeout(() => {
            machine.classList.remove("spin");
            capsule.hidden = false;
            status.textContent = "Tap the capsule to open it.";
        }, 1100);
    });

    capsule.addEventListener("click", () => {
        const item = document.createElement("li");
        item.textContent = current;
        list.appendChild(item);
        current = "";
        capsule.hidden = true;
        knob.disabled = !left.length;
        reset.hidden = left.length > 0;
        status.textContent = left.length ? "Turn the knob again." : "All three wishes are yours.";
        if (left.length === 0 && ayiWishCount < 3) {
        ayiWishArea.hidden = false;
        }
    });

/* Balls gachapon */
(() => {
  const dome = document.querySelector('.gacha-dome');
  const balls = [...dome.querySelectorAll('i')];

  function stackBalls(order) {
    if (!dome.clientWidth) return;
    const cx = dome.clientWidth / 2, cy = dome.clientHeight / 2;
    const limit = Math.min(cx, cy) - balls[0].offsetWidth / 2 - 4;
    let y = cy + limit * 0.9, i = 0;

    while (i < order.length) {
      const half = Math.sqrt(Math.max(limit ** 2 - (y - cy) ** 2, 0));
      const count = Math.min(Math.floor(half * 2 / 34) + 1, order.length - i);
      for (let k = 0; k < count; k++, i++) {
        const ball = order[i], r = ball.offsetWidth / 2;
        ball.style.left = `${cx + (k - (count - 1) / 2) * 34 - r + Math.random() * 4 - 2}px`;
        ball.style.top = `${y - r + Math.random() * 4 - 2}px`;
      }
      y -= 30;
    }
  }

  new ResizeObserver(() => stackBalls(balls)).observe(dome);

  document.getElementById('gachaKnob').addEventListener('click', () => {
    const before = balls.map(b => [b.offsetLeft, b.offsetTop]);
    stackBalls([...balls].sort(() => Math.random() - 0.5));
    const cx = dome.clientWidth / 2, cy = dome.clientHeight / 2;

        balls.forEach((ball, i) => {
      const x = ball.offsetLeft, y = ball.offsetTop, r = ball.offsetWidth / 2;
      const limit = Math.min(cx, cy) - r - 4;

      // Small hops around the pile, kept inside the glass
      const path = Array.from({ length: 4 }, () => {
        let dx = x + r - cx + Math.random() * 36 - 18;
        let dy = y + r - cy - Math.random() * 30;
        const scale = Math.min(1, limit / Math.hypot(dx, dy));
        dx *= scale;
        dy *= scale;
        return {
          translate: `${cx + dx - r - x}px ${cy + dy - r - y}px`,
          rotate: `${Math.random() * 60 - 30}deg`
        };
      });

      ball.animate(
        [{ translate: `${before[i][0] - x}px ${before[i][1] - y}px` }, ...path, { translate: '0px 0px' }],
        { duration: 1100, easing: 'ease-in-out' }
      );
    });
  });
})();

// Save wishes to Supabase
ayiWishForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (ayiSubmitting || ayiWishCount >= 3) return;

    const wishText = ayiWishText.value.trim();

    if (!wishText) return;

    ayiSubmitting = true;
    submitAyiWish.disabled = true;
    ayiWishStatus.textContent = "Saving your wish...";

    const nextWishNumber = ayiWishCount + 1;

    try {
        const { error } = await supabaseClient
            .from("wishes")
            .insert({
                author: "Ayi",
                wish_number: nextWishNumber,
                wish_text: wishText
            });

        if (error) {
            throw error;
        }

        // Successful saving
        ayiWishCount++;

        const star = document.createElement("details");
        star.className = "ayi-wish-star";

        const starTitle = document.createElement("summary");
        starTitle.textContent = "✦";
        starTitle.setAttribute("aria-label", "Open saved wish");

        const savedWish = document.createElement("p");
        savedWish.textContent = wishText;

        star.appendChild(starTitle);
        star.appendChild(savedWish);

        ayiWishStars.appendChild(star);

        ayiWishForm.reset();

        if (ayiWishCount < 3) {
    ayiWishProgress.textContent = `Wish ${ayiWishCount + 1} of 3`;
    ayiWishStatus.textContent = "Your wish has become a star. One more little wish?";
} else {
    ayiWishForm.hidden = true;
    sendStarsButton.hidden = false;

    ayiWishStatus.textContent =
        "Three little wishes, ready to find their place in the sky.";
}
    } catch (error) {
        console.error("Failed to save wish:", error);

        ayiWishStatus.textContent =
            "Something went wrong. Your wish hasn't been saved. Please try again.";
    } finally {
        ayiSubmitting = false;

        if (ayiWishCount < 3) {
            submitAyiWish.disabled = false;
        }
    }
});

// Send the stars
sendStarsButton.addEventListener("click", () => {
    sendStarsButton.hidden = true;
    ayiWishArea.hidden = true; 
    let startX = null;

nightRooms.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || !nightRooms.classList.contains("unlocked")) return;
    startX = e.clientX;
});

window.addEventListener("pointerup", e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 60) return;
    nightRooms.scrollBy({
        left: dx < 0 ? nightRooms.clientWidth : -nightRooms.clientWidth,
        behavior: "smooth"
    });
});
    const starts = [...ayiWishStars.querySelectorAll("summary")]
        .map(el => el.getBoundingClientRect());
    const spots = [[22, 24], [74, 38], [46, 68]]; 

    const gachaRoom = document.createElement("section");
    gachaRoom.id = "gachaRoom";
    nightRooms.before(gachaRoom);
    gachaRoom.append(...[...wishing.children].filter(el => !el.matches(".sky-star, #rightHint, .right-hint")));
    sendStarsButton.hidden = true;
    wishing.classList.add("released");;
    wishing.scrollIntoView({ behavior: "instant", block: "start" });

        starts.forEach((from, i) => {
        const star = document.createElement("span");
        star.className = "sky-star";
        star.textContent = "✦";
        star.style.left = `${spots[i][0]}%`;
        star.style.top = `${spots[i][1]}%`;
        wishing.appendChild(star);

        const rise = wishing.clientHeight * (1 - spots[i][1] / 100) + 40;

        star.animate(
            [
                { transform: `translateY(${rise}px) scale(1.8)` },
                { transform: "translateY(0) scale(1)" }
            ],
            { duration: 2200, delay: i * 250, easing: "ease-out", fill: "backwards" }
        );
    });
        setTimeout(() => {
        document.getElementById("fireworksPage").classList.add("ready");
        document.getElementById("rightHint").hidden = false;
        nightRooms.classList.add("unlocked");
    }, 2600);
});

    reset.addEventListener("click", () => {
        left = [...wishes];
        list.textContent = "";
        reset.hidden = true;
        knob.disabled = false;
        status.textContent = "Turn the knob.";
    });

    function toggleMuseum() {
        const awayFromWishing = nightRooms.scrollLeft > 2;
        const isLocked = document.body.classList.contains("museum-locked");

        if (awayFromWishing === isLocked) return;

        const before = nightRooms.getBoundingClientRect().top;
        document.body.classList.toggle("museum-locked", awayFromWishing);
        const after = nightRooms.getBoundingClientRect().top;

        window.scrollBy({ top: after - before, behavior: "instant" });
    }

    nightRooms.addEventListener("scroll", toggleMuseum);
})();

(() => {
const page = document.getElementById("fireworksPage");
const boy = (x, shirt, rib, hair) => `<g transform="translate(${x})">
  <path d="M22 148Q55 128 88 148L92 168H18Z" fill="#2b2c4a"/>
  <path d="M38 70Q15 82 12 120L4 154L20 158L32 120L26 152Q55 160 84 152L78 120L90 158L106 154L98 120Q95 82 72 70Z" fill="${shirt}"/>
  <path d="M27 148Q55 156 83 148" stroke="${rib}" stroke-width="8" fill="none"/>
  <path d="M39 70Q55 80 71 70" stroke="${rib}" stroke-width="8" fill="none"/>
  <g fill="#d7a487"><ellipse cx="10" cy="159" rx="11" ry="5"/><ellipse cx="100" cy="159" rx="11" ry="5"/><circle cx="25" cy="44" r="7"/><circle cx="85" cy="44" r="7"/><rect x="45" y="58" width="20" height="14"/></g>
  <path d="${hair[1]}" fill="${hair[0]}"/></g>`;
  
function skyline(step, width, base, range, color, lit) {
  let out = "";
  for (let x = 0, n = 0; x < 1600; x += step, n++) {
    const h = base + (n * 53 % range), top = 320 - h;
    out += `<path d="M${x} 320V${top}h${width*.25}v-8h${width*.5}v8h${width*.25}V320Z" fill="${color}"/>`;
    if (!lit) continue;
    if (n % 3 === 0) out += `<path d="M${x+width/2} ${top-8}v-18" stroke="${color}" stroke-width="2"/>`;
    for (let y = top + 10, r = 0; y < 300; y += 14, r++)
      for (let k = 5, col = 0; k < width - 5; k += 9, col++)
        if ((n * 7 + r * 3 + col * 5) % 4 === 0) out += `<rect x="${x+k}" y="${y}" width="4" height="6" fill="#ffd58a"/>`;
  }
  return out;
}
const city = skyline(30, 28, 90, 70, "#1a2147") + skyline(46, 32, 110, 140, "#0f1433", true);

let leaves = "";
[[55,95,55],[105,75,50],[140,125,42],[100,140,55],[45,160,52],[15,110,45],[130,185,30],[70,45,35]].forEach(([x,y,r], i) => {
  leaves += `<circle cx="${x}" cy="${y}" r="${r}" fill="#16283a"/>`;
  for (let k = 0; k < 28; k++) {
    const a = k * 2.4, d = r * (.4 + (k * 17 % 10) / 14);
    leaves += `<circle cx="${x + Math.cos(a)*d}" cy="${y + Math.sin(a)*d}" r="7" fill="${(k+i)%3 ? "#1b3042" : "#2b4651"}"/>`;
  }
});

page.innerHTML = `<div class="nr">
 <canvas></canvas>
 <svg class="nr-city" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice">${city}</svg>
 <svg class="nr-hill" viewBox="0 0 400 100" preserveAspectRatio="none"><defs><linearGradient id="nrGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24393d"/><stop offset="1" stop-color="#111d25"/></linearGradient></defs><path d="M0 30C80 4 170 18 250 34S350 52 400 42V100H0Z" fill="url(#nrGround)"/></svg>
  <svg class="nr-tree" viewBox="0 0 200 400" style="overflow:visible">
 <defs>
  <linearGradient id="barkShade" gradientUnits="userSpaceOnUse" x1="10" x2="125"><stop offset="0" stop-color="#0e101d"/><stop offset=".45" stop-color="#2b2532"/><stop offset=".75" stop-color="#54414a"/><stop offset="1" stop-color="#2a222c"/></linearGradient>
  <path id="trunkShape" d="M-4 398C14 390 30 382 38 362C52 326 52 290 46 256C43 224 33 200 13 173L24 163C42 178 52 194 58 213C61 180 56 142 44 108L55 103C69 132 75 164 74 197C86 166 102 144 125 122L134 132C108 156 88 188 81 228C73 272 76 330 92 366C106 386 130 386 154 398C128 392 106 396 88 386C90 394 94 400 102 405C82 402 70 395 62 386C56 395 48 406 33 411C40 402 43 394 42 386C30 394 14 399 -4 398Z"/>
  <clipPath id="trunkClip"><use href="#trunkShape"/></clipPath>
  <filter id="barkSoft" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="1.8"/></filter>
 </defs>
 <use href="#trunkShape" fill="url(#barkShade)"/>
 <g clip-path="url(#trunkClip)" fill="none" stroke-linecap="round" filter="url(#barkSoft)">
  <path d="M48 392C58 350 66 320 60 278S56 230 40 196M70 390C66 350 58 320 64 290S66 236 66 210S62 150 52 115M82 380C68 330 68 270 80 220S104 160 128 128" stroke="#090a14" stroke-width="5" opacity=".45"/>
  <path d="M53 392C63 350 71 320 65 278S61 230 45 196M75 390C71 350 63 320 69 290S71 236 71 210S67 150 57 115M87 380C73 330 73 270 85 220S109 160 132 130" stroke="#a37c76" stroke-width="2.5" opacity=".35"/>
  <path d="M14 399C28 392 40 382 46 366M140 395C118 386 98 384 84 368M38 408C50 398 56 388 60 376" stroke="#8d6a69" stroke-width="3" opacity=".4"/>
 </g>
 ${leaves}</svg>
 <svg class="nr-boys" viewBox="0 0 260 170">${boy(8, "#c4888b", "#a96f74", ["#4a2f25", "M23 46Q17 24 30 13Q41 3 58 6Q72 3 81 13Q93 25 87 44Q91 54 84 60Q81 69 70 66Q56 73 42 67Q28 69 25 59Q19 55 23 46Z"])}${boy(142, "#f1e8d6", "#d8ccb4", ["#1d1a24", "M26 60Q18 32 29 18Q38 7 55 9Q75 6 83 22Q90 36 84 60L80 69L74 65L69 73L62 68L55 74L48 68L41 73L36 65L30 69Z"])}</svg>
 <p class="nr-hint" hidden></p>
 <div class="nr-talk" hidden><b>Nji</b>Mau nyalain petasan bareng?<br><button>Ayo!</button></div>
 <div class="nr-game" hidden>
 <p class="nr-hint"></p>
 <div class="nr-cracker"><span class="nr-fuse"></span></div>
 <div class="nr-box">gesek kayu nya di sini yaa ↓</div>
 <div class="nr-item nr-match"></div>
 </div></div>`;

const $ = s => page.querySelector(s);
const scene = $(".nr"), game = $(".nr-game"), match = $(".nr-match"),
      hint = $(".nr > .nr-hint"), tip = $(".nr-game .nr-hint"), fuse = $(".nr-fuse");

let talkTimer, talked = false;
new IntersectionObserver(([en]) => {
  clearTimeout(talkTimer);
  if (en.intersectionRatio < .9 || talked) return;
  talkTimer = setTimeout(() => { talked = true; $(".nr-talk").hidden = false; }, 3000);
}, { threshold: [0, .9] }).observe(scene);

for (let i = 0; i < 170; i++) {
  const d = document.createElement("span");
  d.className = "nr-star";
  d.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*60}%;animation-delay:${Math.random()*3}s`;
  $(".nr").prepend(d);
}

/* Sounds */
let ac;
const audioCtx = () => { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); return ac; };
function noise(dur, vol, type, freq, delay = 0) {
  const a = audioCtx(), t = a.currentTime + delay;
  const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf; f.type = type; f.frequency.value = freq; g.gain.value = vol;
  src.connect(f).connect(g).connect(a.destination); src.start(t);
}
function whistle() {
  const a = audioCtx(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1800, t + .7);
  g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + .7);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + .7);
}
function boom() {
  noise(1.4, .9, "lowpass", 500);
  for (let i = 0; i < 30; i++) noise(.05, .25, "highpass", 2500, .15 + Math.random() * 1.2);
}

/* Fireworks */
const cv = $("canvas"), c = cv.getContext("2d");
let parts = [], running = false, canLaunch = false;
function draw() {
  c.globalCompositeOperation = "destination-out";
  c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(0, 0, cv.width, cv.height);
  c.globalCompositeOperation = "lighter";
  parts = parts.filter(p => p.life-- > 0);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .04;
    c.fillStyle = `hsla(${p.hue},100%,70%,${p.life / 80})`;
    c.fillRect(p.x, p.y, 3, 3);
  });
  if (parts.length) requestAnimationFrame(draw);
  else { running = false; c.clearRect(0, 0, cv.width, cv.height); }
}
function launch(x, y) {
  whistle();
  setTimeout(() => {
    boom();
    const hue = Math.random() * 360;
    for (let i = 0; i < 110; i++) {
      const a = Math.random() * Math.PI * 2, v = Math.sqrt(Math.random()) * 6;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, hue, life: 50 + Math.random() * 40 });
    }
    if (!running) { running = true; draw(); }
  }, 600);
}
scene.addEventListener("click", e => {
  if (!canLaunch) return;
  const r = scene.getBoundingClientRect();
  if (e.clientY - r.top > r.height * .45) return;
  hint.hidden = true; 
  if (cv.width !== scene.clientWidth || cv.height !== scene.clientHeight) {
    cv.width = scene.clientWidth; cv.height = scene.clientHeight;
  }
  launch(e.clientX - r.left, e.clientY - r.top);
});

/* Mini game */
$(".nr-talk button").addEventListener("click", e => {
  e.stopPropagation();
  audioCtx();
  $(".nr-talk").hidden = true;
  game.hidden = false;
  tip.textContent = "Pull out then rub it on the box";
});
const hit = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
let drag = null, done = false;
game.addEventListener("pointerdown", e => e.stopPropagation()); 
match.addEventListener("pointerdown", e => {
  drag = { x: e.clientX - match.offsetLeft, y: e.clientY - match.offsetTop, sx: null };
  match.setPointerCapture(e.pointerId);
});
match.addEventListener("pointermove", e => {
  if (!drag || done) return;
  match.style.left = e.clientX - drag.x + "px";
  match.style.top = e.clientY - drag.y + "px";
  const m = match.getBoundingClientRect();
  const head = { left: m.left - 6, right: m.right + 6, top: m.top - 12, bottom: m.top + 18 };
  if (!match.classList.contains("lit")) {
    if (!hit(head, $(".nr-box").getBoundingClientRect())) { drag.sx = null; return; }
    drag.sx ??= e.clientX;
    if (Math.abs(e.clientX - drag.sx) > 45) {
      match.classList.add("lit");
      noise(.5, .4, "highpass", 3000);
      tip.textContent = "Yeyy, nyala! Bring it to the firecracker fuse.";
    }
  } else if (hit(head, fuse.getBoundingClientRect())) {
    done = true;
    fuse.classList.add("burn");
    noise(1.6, .3, "highpass", 4000);
    tip.textContent = "The firecracker fuse is burning...";
    setTimeout(() => {
      game.classList.add("out");
      setTimeout(() => {
        game.hidden = true;
        canLaunch = true;
        hint.hidden = false;
        hint.textContent = "Tap the sky to launch fireworks";
        launch(scene.clientWidth / 2, scene.clientHeight * .25);
        cv.width = scene.clientWidth; cv.height = scene.clientHeight;
      }, 600);
    }, 1700);
  }
});
["pointerup", "pointercancel"].forEach(t => match.addEventListener(t, () => drag = null));

/* Music */
const songs = {
  museum: ["audio/museum.mp3", .4],
  wishing: ["audio/wishing.mp3", .4],
  night: ["audio/night.mp3", .2]   
};

const players = {};
Object.entries(songs).forEach(([name, [src, volume]]) => {
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.loop = true;
  audio.volume = volume;
  players[name] = audio;
});

let room = "";
const rooms = document.getElementById("nightRooms"),
      archive = document.getElementById("archivePage"),
      wishing = document.getElementById("wishingPage");

function updateMusic() {
  let next = "";
  if (!rooms.classList.contains("hidden")) {
    const wishingRoom = document.getElementById("gachaRoom") || wishing;
    if (rooms.scrollLeft > rooms.clientWidth * 0.15) next = "night";
    else if (wishingRoom.getBoundingClientRect().top < innerHeight * 0.8) next = "wishing";
    else next = "museum";
  }

  if (next !== room) {
    if (room) players[room].pause();
    room = next;
    if (room) players[room].currentTime = 0;
  }

  if (room && players[room].paused) players[room].play().catch(() => {});
}
let audioUnlocked = false;
addEventListener("click", () => {
  if (audioUnlocked) return;
  audioUnlocked = true;
  Object.entries(players).forEach(([name, audio]) => {
    audio.muted = true;
    audio.play().then(() => {
      if (name !== room) audio.pause();
      audio.currentTime = 0;
      audio.muted = false;
    }).catch(() => {
      audio.muted = false;
      audioUnlocked = false;
    });
  });
}, true);
addEventListener("scroll", updateMusic, { passive: true });
rooms.addEventListener("scroll", updateMusic, { passive: true });
addEventListener("click", () => requestAnimationFrame(updateMusic));
addEventListener("pointerup", updateMusic);
})();

const REASONS = [ 
  ['You are easy to love', 'The way you treat others, how easily you become someone they can talk to. We need not wonder why people so easily fall for you. It is simply in your nature. You are not someone difficult to love; loving you has never felt like something I needed to think twice about. It comes as naturally as breathing. Seumpama mungkin kamu merasa aku berlebihan dalam menarasikan ini, I would gladly lend you my eyes, my ears, and my mind, so that perhaps you would find a little more kindness in the way you see yourself, and learn how effortlessly you can be loved by your own heart.'],
  ['You are such a good listener', 'You are always willing to listen, have a way of making people feel heard. I told you ya, Ay? Gimana cara kamu mendengar dan memberikan timbal balik dengan pertanyaan itu membuat orang lain merasa bahwa you care about them, you give them respect and space untuk benar-benar menyalurkan apa yang mereka pikirkan. And I appreciate it, thank you for being around me and listen to all of my things. I hope you remember that i am here, then you no need to always be the listener.'],
  ['You are talented', 'Probably you only know that I said kalau apa yang kamu buat itu bagus, keren, lucu. And honestly that is never enough to appreciate what you made. You deserve more than that, i believe. Like my love perhaps? Hahaha. You are totally admirable, Ay. Untuk apa yang kamu tulis, kamu gambar, dan tiap-tiap cantik yang menemukan bentuknya lewat tangan kamu. I swear, my friends knows how talented you are and how much I admire you. None of this is meant to become an expectation for you to fulfil. I just want you to know that you deserve every bit of appreciation. You are wonderful just as you are, Ay.'],
  ['The way you think', 'I have always admired the way you perceive things, how your thoughts introduce me to perspectives I might not have considered before. There is something so lovely about talking to you, finding new ways to understand things, wandering through all sorts of topics, and sharing the thoughts that come along. I hope we will have many more moments to do just that.'],
  ['How you act', 'I love how you can take on so many different roles in my conversations. Kadang kamu bisa jadi kakak cantik yang not gonna lie you will getting hotter everytime you babying me, kadang bisa jadi dede gemes, sillly friend one, and something even sweeter than a lovebird. You seem to know just how to meet each moment and find your place in it. Dan menurut aku itu attractive.'],
  ['Your honesty', 'I feel comfortable knowing that you can speak your mind and be honest about what is on it. You tell me when something does not feel right, and you let me know when you find yourself in an uncomfortable position. Mungkin bagi kamu, bilang kalau kamu drained, lost spark, wanna leave, miss somebody, semata-mata perkataan belaka. However Ay, I appreciate that more than you might realise. It makes me feel that the openness we share is mutual, and that my thoughts are not the only ones being given room. I feel valued when you let me in on what is going through your mind. Thank you for that.']
];

/* Confession room */
(() => {
const WAIT = 20; 

const rooms = document.getElementById('nightRooms'),
      fire = document.getElementById('fireworksPage'),
      room = document.getElementById('confessionPage');

document.head.insertAdjacentHTML('beforeend', `<style>
#nightRooms #confessionPage{height:auto;min-height:100vh;padding:0;background:#141c45;overflow:hidden}
#nightRooms #confessionPage.locked{display:none}
.cf-next{z-index:7;color:#fff1c2}
#confessionPage .cf-play{position:absolute;z-index:6;left:50%;top:38%;transform:translateX(-50%);padding:14px 38px;border:1px solid #ffe29a;border-radius:99px;background:#111638cc;color:#fff3d6;box-shadow:0 0 22px #ffc94d88}
#confessionPage .cf-hint{top:33%}
#confessionPage .cf-orb{position:absolute;z-index:5;left:0;top:0;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;transition:none;background:radial-gradient(circle,#fff 0 12%,#ffe29a 22%,#ffc04d55 38%,transparent 62%);animation:cfGlow 1.4s ease-in-out infinite}
@keyframes cfGlow{50%{filter:brightness(1.5) drop-shadow(0 0 8px #ffd66b)}}
#confessionPage .cf-card{position:absolute;z-index:8;left:7%;right:7%;top:12%;max-width:420px;max-height:72%;margin:auto;overflow-y:auto;padding:22px;border-radius:18px;background:#fdf6e9;color:#232a52;font-size:15px;line-height:1.7;box-shadow:0 0 34px #ffd66b88;user-select:none;transition:transform .30s,opacity .30s;animation:nrFade .4s}
#confessionPage .cf-card h3{font:italic 24px Georgia,serif;margin-bottom:4px}
#confessionPage .cf-card b{display:block;font-size:14px;color:#8a6a2f;margin-bottom:14px}
#confessionPage .cf-card button{margin-top:16px;padding:8px 24px;border:0;border-radius:99px;background:#232a52;color:#fff}
#confessionPage .cf-card.go{transform:translateY(-30%) scale(.02);opacity:0}
#confessionPage .nr-talk{z-index:7;width:min(78%,290px);max-width:none}
#confessionPage .nr-talk button{width:100%;letter-spacing:0;line-height:1.4}
</style>`);

room.classList.add('locked');

let seconds = 0;
const timer = setInterval(() => {
  const r = fire.getBoundingClientRect();
  const inside = !rooms.classList.contains('hidden') && !document.hidden &&
    rooms.scrollLeft > rooms.clientWidth * .9 &&
    r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
  if (!inside || ++seconds < WAIT) return;
  clearInterval(timer);
  room.classList.remove('locked');
  fire.querySelector('.nr').insertAdjacentHTML('beforeend', '<p class="right-hint cf-next">Swipe to the next room</p>');
}, 1000);

const watcher = new IntersectionObserver(([en]) => {
  if (en.intersectionRatio < .9) return;
  watcher.disconnect();
  fire.querySelector('.cf-next')?.remove();
  start();
}, { threshold: [0, .9] });
watcher.observe(room);

const rnd = (a, b) => a + Math.random() * (b - a);
let scene, cv, c, W, H, size, pts = [], parts = [], orbs = [], got = 0, mode = 'intro', next = 0, ac;
let hny = 1, fading = false, wish = null;

function add(cls, html = '', tag = 'div') {
  const e = document.createElement(tag);
  e.className = cls; e.innerHTML = html; scene.append(e);
  return e;
}

function start() {
  scene = fire.querySelector('.nr').cloneNode(true);
  scene.querySelectorAll('canvas,.nr-hint,.nr-talk,.nr-game,.cf-next').forEach(e => e.remove());
  room.replaceChildren(scene);
  cv = add('', '', 'canvas'); c = cv.getContext('2d');
  layout();
  addEventListener('resize', layout);
  const btn = add('cf-play', '▶ Play', 'button');
  btn.onclick = () => { btn.remove(); audio(); play(); };
  requestAnimationFrame(draw);
}

function play() {
  mode = 'play';
  add('nr-hint cf-hint', 'catch the light');
  orbs = REASONS.map((_, i) => {
    const a = rnd(0, 6.28), rows = Math.ceil(REASONS.length / 2);
    const o = {
      x: (i % 2 + rnd(.15, .75)) / 2 * (W - 44),
      y: H * (.1 + (Math.floor(i / 2) + rnd(.2, .8)) / rows * .64),
      vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6,
      el: add('cf-orb', '', 'button')
    };
    o.el.setAttribute('aria-label', 'Tangkap cahaya');
    o.el.onclick = () => catchLight(o);
    return o;
  });
}

function moveOrbs() {
  for (const o of orbs) {
    for (const q of orbs) { 
      const dx = o.x - q.x, dy = o.y - q.y, d = Math.hypot(dx, dy);
      if (q !== o && d < 110) { o.vx += dx / (d || 1) * .12; o.vy += dy / (d || 1) * .12; }
    }
    const s = Math.hypot(o.vx, o.vy) || 1;
    o.vx *= 1.6 / s; o.vy *= 1.6 / s;
    if (o.x < 0) o.vx = Math.abs(o.vx);
    if (o.x > W - 44) o.vx = -Math.abs(o.vx);
    if (o.y < H * .08) o.vy = Math.abs(o.vy);
    if (o.y > H * .78) o.vy = -Math.abs(o.vy);
    o.x += o.vx; o.y += o.vy;
    o.el.style.transform = `translate(${o.x}px,${o.y}px)`;
  }
}

function writeText(ctx) {
  ctx.font = `normal ${size}px Hallelujah, Signatura Monoline`;
  ctx.textAlign = 'center';
  ctx.fillText('HAPPY', W / 2, H * .17);
  ctx.fillText('NEW YEAR', W / 2, H * .17 + size * 1.1);
}
// Catch the dots
function dots(write, step) {
  const o = document.createElement('canvas'); o.width = W; o.height = H;
  const x2 = o.getContext('2d', { willReadFrequently: true });
  write(x2);
  const d = x2.getImageData(0, 0, W, H).data, found = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step)
    if (d[(y * W + x) * 4 + 3] > 40) found.push({ tx: x, ty: y });
  return found;
}
function layout() {
  W = cv.width = scene.clientWidth; H = cv.height = scene.clientHeight;
  size = Math.min(W / 11, 44);
  const found = dots(writeText, 2).map(p => ({ ...p, line: p.ty > H * .17 + size * .2 }));
  found.sort((a, b) => a.line - b.line || a.tx - b.tx);
  pts = found.map((p, i) => {
    const group = Math.floor(i * REASONS.length / found.length);
    return { ...p, group, x: p.tx, y: p.ty, on: group < got };
  });
}

function showWish(lines) {
  const s = Math.min(W / 13, 34);
  const write = ctx => {
    ctx.font = `italic normal ${s}px Hallelujah, Signatura Monoline`;
    ctx.textAlign = 'center';
    lines.forEach((l, i) => ctx.fillText(l, W / 2, H * .2 + i * s * 1.5));
  };
  wish = { write, t0: performance.now(), list: dots(write, 2).map(p => ({
    ...p, sx: p.tx < W / 2 ? rnd(-60, W * .1) : rnd(W * .9, W + 60),
    sy: p.ty + rnd(-90, 90), delay: rnd(0, 1800), r: rnd(.7, 1.6)
  })) };
}
function drawWish(t) {
  const age = t - wish.t0;
  c.fillStyle = '#ffe08a';
  for (const p of wish.list) {
    const k = Math.min(Math.max((age - p.delay) / 2400, 0), 1);
    if (!k) continue;
    const e = 1 - (1 - k) ** 3;
    c.beginPath();
    c.arc(p.sx + (p.tx - p.sx) * e, p.sy + (p.ty - p.sy) * e + Math.sin(k * 9 + p.delay) * 12 * (1 - e),
      p.r * (1 + .4 * Math.sin(t / 180 + p.delay)), 0, 6.29);
    c.fill();
  }
  c.globalAlpha = Math.min(Math.max((age - 3800) / 1500, 0), 1);
  c.fillStyle = '#fff3c4'; c.shadowColor = '#ffc94d'; c.shadowBlur = 14;
  wish.write(c);
  c.shadowBlur = 0; c.globalAlpha = 1;
}

function audio() {
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  ac.resume();
}
function noise(dur, vol, type, freq, delay = 0) {
  audio();
  const buf = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = buf; f.type = type; f.frequency.value = freq; g.gain.value = vol;
  src.connect(f).connect(g).connect(ac.destination); src.start(ac.currentTime + delay);
}
function boom(x, y, loud) {
  const hue = rnd(0, 360);
  for (let i = 0; i < 110; i++) {
    const a = rnd(0, 6.28), v = Math.sqrt(Math.random()) * 6;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, hue, life: rnd(50, 90) });
  }
  noise(1.4, loud ? .8 : .25, 'lowpass', 500);
  if (loud) for (let i = 0; i < 12; i++) noise(.05, .2, 'highpass', 2500, rnd(.15, 1.2));
}

function draw(t) {
  c.globalCompositeOperation = 'destination-out';
  c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over';
    if ((mode === 'blaze' || mode === 'calm') && t > next) {
        boom(rnd(W * .1, W * .9), rnd(H * .08, H * .35), mode === 'blaze');
    next = t + (mode === 'blaze' ? rnd(200, 500) : rnd(2000, 3500));
  }
  parts = parts.filter(p => p.life-- > 0 && p.y < H * .58);
    for (const p of parts) {
    p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .04;
    c.fillStyle = `hsla(${p.hue},100%,70%,${p.life / 80})`;
    c.fillRect(p.x, p.y, 3, 3);
  }
  if (fading) hny = Math.max(hny - .006, 0);
    if (hny > 0) {
    c.globalCompositeOperation = 'lighter';
    for (const p of pts) if (p.on) {
      p.x += (p.tx - p.x) * .16; p.y += (p.ty - p.y) * .16;
      const twinkle = Math.sin(t / 180 + p.tx + p.ty);

      // Soft golden 
      c.globalAlpha = hny * .05;
      c.fillStyle = '#ffc94d';
      c.beginPath();
      c.arc(p.x, p.y, 4, 0, Math.PI * 2);
      c.fill();

      // Bright twinkling 
      c.globalAlpha = hny * (.4 + .25 * twinkle);
      c.fillStyle = '#fff3c4';
      c.fillRect(p.x - .9, p.y - .9, 1.8, 1.8);
    }
    if (got === REASONS.length) {
      c.globalAlpha = hny * .35;
      c.fillStyle = '#ffe9a8';
      c.shadowColor = '#ffc94d';
      c.shadowBlur = 10;
      writeText(c);
      c.shadowBlur = 0;
    }
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
  }
  if (wish) drawWish(t);
  moveOrbs();
  requestAnimationFrame(draw);
}

function catchLight(orb) {
  if (scene.querySelector('.cf-card')) return;
  scene.querySelector('.cf-hint')?.remove();
  const n = got, [title, text] = REASONS[n];
  orb.el.remove(); orbs = orbs.filter(o => o !== orb);
  const card = add('cf-card', '<h3>If You Ever Wondered Why I Love You</h3><b></b><span></span><button>♥ Next</button>');
  card.querySelector('b').textContent = title;
  card.querySelector('span').textContent = text;
  card.querySelector('button').onclick = e => {
    e.target.disabled = true;
    card.classList.add('go');
    setTimeout(() => {
      card.remove();
      for (const p of pts) if (p.group === n) Object.assign(p, { on: true, x: W / 2 + rnd(-30, 30), y: H * .45 + rnd(-30, 30) });
      if (++got === REASONS.length) setTimeout(finale, 600);
    }, 350);
  };
}

function finale() {
  mode = 'blaze';
  setTimeout(() => { mode = 'calm'; setTimeout(talk, 3000); }, 9000);
}

const say = (text, choices = ['Next']) => new Promise(done => {
  const b = add('nr-talk', '<b>Nji</b><span></span>');
  b.querySelector('span').textContent = text;
  choices.forEach((label, i) => {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.onclick = () => { b.remove(); done(i); };
    b.append(btn);
  });
});

async function save(answer, answer_text) {
  const { error } = await supabaseClient
    .from('confession_responses')
    .insert({ answer, answer_text });
  if (error) console.error('Your answer could not be saved:', error.message);
}

async function talk() {
  fading = true;
  const a = ["I think it's lovely, i like it. You've done well, Nji.", "Well, this could be better, don't you think so, Nji?"];
  const first = await say('What do you think? Do you like it, Ay?', a);
  await say(["I'm glad you think so, hahaha. Thanks, Ay.", "Hahaha fr, i think so. I'll do better for next."][first]);
  for (const line of [
    'You know, Ay. I actually imagined this scene right after I wrote about you.',
    "When I wrote that, I've always liked the thought of being air, simply so I could keep you close in the gentlest way possible.",
    "I'm glad our paths cross. You've turned me into an idealistic man who wishes to be more than air, perhaps even a falling leaf that find its way softly to your head.",
    'On certain days, I also think barangkali sebagian teduh yang sempat melipir bermuara di kamu. Terima kasih ya, Ay.',
    'Selain jadi muaranya teduh, would you mind to be the one I long to hold as my muara?'
  ]) await say(line);
  const b = ["That's what I'd like, too. I suppose you already are.", "I think I'm not quite ready for that."];
  const last = await say('Would you let me be someone you call yours?', b);
  save(last === 0 ? 'accepted' : 'not_ready', b[last]);
  await say(["YEYYY, hahhaah i'm totally gladdd, thank you for letting me be, Ay.",
    "Astaga kasihannya Nji NT hahaha, but it's fine. We can still be friends if you willing to. Terima kasih ya, Ay."][last]);
  await say('Aku sayang kamu.');
  showWish(last === 0 ? ['Wish You a', 'Lovely Year, sayang', '01 01 2027'] : ['Wishing You a', 'Lovely Year, Ayi']);
}
})();

/* Leaves and grass */
(() => {
  const mounted = new WeakSet();
  const random = (min, max) => min + Math.random() * (max - min);

  function mount(scene) {
    const tree = scene.querySelector('.nr-tree');
    const hill = scene.querySelector('.nr-hill');
    if (!tree || !hill) return;
    mounted.add(scene);

    const createCanvas = zIndex => {
      const canvas = document.createElement('canvas');
      canvas.style.zIndex = zIndex;
      canvas.style.pointerEvents = 'none';
      scene.appendChild(canvas);
      return canvas;
    };

    const grassCanvas = createCanvas(3);
    const leafCanvas = createCanvas(4);
    const grassContext = grassCanvas.getContext('2d');
    const leafContext = leafCanvas.getContext('2d');
    let width = 0, height = 0, leaves = [], blades = [];

    function createLeaves() {
      leaves = [];
      const sceneBox = scene.getBoundingClientRect();
      const treeBox = tree.getBoundingClientRect();
      const trunk = tree.querySelector('#trunkShape');
      const trunkUse = tree.querySelector('use[fill]');
      const sources = [...tree.querySelectorAll('circle')]
        .map(circle => [circle, circle.getScreenCTM()]);
      if (trunk && trunkUse) sources.push([trunk, trunkUse.getScreenCTM()]);

      sources.forEach(([shape, matrix]) => {
        if (!matrix) return;
        const length = shape.getTotalLength();
        for (let s = 0; s < length; s += 7) {
          const point = shape.getPointAtLength(s).matrixTransform(matrix);
          if (point.y > treeBox.top + treeBox.height * 0.55) continue;
          for (let i = 0; i < 4; i++) {
            leaves.push({
              x: point.x - sceneBox.left + random(-12, 12),
              y: point.y - sceneBox.top + random(-10, 10),
              size: random(3, 6.5),
              angle: random(0, 7),
              phase: random(0, 7),
              color: `hsl(${random(140, 180)} 32% ${random(12, 30)}%)`
            });
          }
        }
      });

      leaves = leaves.sort(() => Math.random() - 0.5).slice(0, 1800);
    }

    function createGrass() {
      blades = [];
      const sceneBox = scene.getBoundingClientRect();
      const hillBox = hill.getBoundingClientRect();
      const ground = hill.querySelector('path');
      const inverse = ground.getScreenCTM().inverse();
      const probe = hill.createSVGPoint();

      for (let x = 0; x < width; x += 3) {
    
        let y = hillBox.top;
        for (; y < hillBox.bottom; y += 3) {
          probe.x = x + sceneBox.left;
          probe.y = y;
          if (ground.isPointInFill(probe.matrixTransform(inverse))) break;
        }
        const top = y - sceneBox.top;

        for (let i = 0; i < 5; i++) {
          blades.push({
            x: x + random(-2, 2),
            y: i ? random(top, height + 8) : top + 2,
            length: random(8, 24),
            lean: random(-5, 5),
            color: `hsla(${random(115, 165)}, 30%, ${random(18, 40)}%, 0.75)`
          });
        }
      }

      blades.sort((a, b) => a.y - b.y);
    }

    function draw(time) {
      if (!scene.isConnected) return;

      const w = scene.clientWidth, h = scene.clientHeight;
      if (w && h && (w !== width || h !== height)) {
        width = grassCanvas.width = leafCanvas.width = w;
        height = grassCanvas.height = leafCanvas.height = h;
        createLeaves();
        createGrass();
      }

      grassContext.clearRect(0, 0, width, height);
      leafContext.clearRect(0, 0, width, height);

      for (const leaf of leaves) {
        leafContext.fillStyle = leaf.color;
        leafContext.beginPath();
        leafContext.ellipse(
          leaf.x + Math.sin(time / 900 + leaf.phase) * 2,
          leaf.y,
          leaf.size,
          leaf.size * 0.42,
          leaf.angle + Math.sin(time / 500 + leaf.phase) * 0.25,
          0, Math.PI * 2
        );
        leafContext.fill();
      }

      grassContext.lineWidth = 0.9;
      for (const blade of blades) {
        const wind = Math.sin(time / 800 - blade.x / 70) * blade.length * 0.22
          + Math.sin(time / 310 + blade.x / 23);
        grassContext.strokeStyle = blade.color;
        grassContext.beginPath();
        grassContext.moveTo(blade.x, blade.y);
        grassContext.quadraticCurveTo(
          blade.x, blade.y - blade.length * 0.6,
          blade.x + blade.lean + wind, blade.y - blade.length
        );
        grassContext.stroke();
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // The confession room later
  setInterval(() => {
    document.querySelectorAll('.nr').forEach(scene => mounted.has(scene) || mount(scene));
  }, 500);
})();

/* Characters and city */
(() => {
  const scene = document.querySelector('#fireworksPage .nr');
  const boys = scene.querySelector('.nr-boys');
  const city = scene.querySelector('.nr-city');

  boys.insertAdjacentHTML('afterbegin', `<defs>
        <radialGradient id="boyShade" cx=".75" cy=".2" r=".9">
      <stop offset="0" stop-color="#b8c6ff" stop-opacity=".22"/>
      <stop offset=".5" stop-color="#05061a" stop-opacity=".05"/>
      <stop offset="1" stop-color="#05061a" stop-opacity=".6"/></radialGradient>
    <filter id="boySoft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="1.6"/></filter></defs>`);

  boys.querySelectorAll(':scope > g').forEach(boy => {
    const hair = boy.lastElementChild;
    boy.querySelectorAll('circle').forEach(ear => ear.remove());

    boy.querySelectorAll('path, ellipse, rect').forEach(shape => {
      if (shape.getAttribute('fill') === 'none') return;
      const shade = shape.cloneNode();
      shade.setAttribute('fill', 'url(#boyShade)');
      shape.after(shade);
    });

    const hairShade = hair.nextElementSibling;
    boy.insertAdjacentHTML('beforeend', '<g class="boy-hair"></g>');
    const head = boy.lastElementChild;
    // Small ears, drawn behind the hair
    head.innerHTML = '<g fill="#b98a74"><circle cx="24" cy="45" r="4"/><circle cx="86" cy="45" r="4"/></g>';
    head.append(hair, hairShade);
        // Soft light and shadow instead of drawn lines
    head.insertAdjacentHTML('beforeend',
      '<ellipse cx="66" cy="23" rx="15" ry="8" fill="#a9bcff" opacity=".22" filter="url(#boySoft)"/>');
    head.insertAdjacentHTML('beforebegin', `<g fill="#05061a" opacity=".22" filter="url(#boySoft)">
      <ellipse cx="55" cy="77" rx="20" ry="6"/>
      <ellipse cx="35" cy="120" rx="4" ry="26"/>
      <ellipse cx="75" cy="120" rx="4" ry="26"/></g>`);

    boy.insertAdjacentHTML('beforeend', '<g class="boy-body"></g>');
    const body = boy.lastElementChild;
    body.append(...[...boy.children].filter(el => el !== body));
    boy.insertAdjacentHTML('afterbegin',
      '<ellipse cx="55" cy="165" rx="58" ry="7" fill="#000" opacity=".45" filter="url(#boySoft)"/>');
  });

  city.querySelectorAll('path').forEach(building => {
    const match = building.getAttribute('d').match(/^M([\d.]+) 320V([\d.]+)h/);
    if (!match) return;
    const x = Number(match[1]), top = Number(match[2]);
    const width = building.getAttribute('fill') === '#0f1433' ? 32 : 28;
    building.insertAdjacentHTML('afterend',
      `<rect x="${x + width * .65}" y="${top}" width="${width * .35}" height="${320 - top}" fill="#05061a" opacity=".35"/>
       <rect x="${x}" y="${top}" width="1.5" height="${320 - top}" fill="#8fa3e0" opacity=".35"/>`);
  });

  city.querySelectorAll('rect[fill="#ffd58a"]').forEach(light => {
    if (Math.random() > 0.3) return;
    light.classList.add('city-light');
    light.style.animationDelay = `${-Math.random() * 6}s`;
  });
})();

/* Shading */
(() => {
  const boys = document.querySelector('#fireworksPage .nr-boys');

  boys.querySelectorAll('[fill="url(#boyShade)"]').forEach(shade => {
    if (!shade.closest('.boy-hair')) shade.remove();
  });
  boys.querySelectorAll('g[filter="url(#boySoft)"]').forEach(folds => folds.remove());

  boys.insertAdjacentHTML('afterbegin', `<defs>
    <linearGradient id="sweaterLight" gradientUnits="userSpaceOnUse" x1="4" x2="106">
      <stop offset="0" stop-color="#1a1430" stop-opacity=".38"/>
      <stop offset=".35" stop-color="#1a1430" stop-opacity=".1"/>
      <stop offset=".65" stop-color="#1a1430" stop-opacity="0"/>
      <stop offset="1" stop-color="#c3d0ff" stop-opacity=".22"/></linearGradient>
    <filter id="clothBlur" x="-200%" y="-100%" width="500%" height="300%">
      <feGaussianBlur stdDeviation="5"/></filter></defs>`);

  boys.querySelectorAll(':scope > g').forEach((boy, i) => {
    const sweater = boy.querySelector('path[d^="M38 70Q15"]');
    const collar = boy.querySelector('path[d^="M39 70"]');
    if (!sweater || !collar) return;

    collar.insertAdjacentHTML('afterend', `
      <clipPath id="sweaterClip${i}"><path d="${sweater.getAttribute('d')}"/></clipPath>
      <g clip-path="url(#sweaterClip${i})">
        <rect x="0" y="60" width="110" height="110" fill="url(#sweaterLight)"/>
        <g filter="url(#clothBlur)" fill="#1a1430" opacity=".3">
          <ellipse cx="55" cy="74" rx="24" ry="9"/>
          <ellipse cx="30" cy="132" rx="5" ry="24" transform="rotate(10 30 132)"/>
          <ellipse cx="80" cy="132" rx="5" ry="24" transform="rotate(-10 80 132)"/>
          <ellipse cx="55" cy="154" rx="30" ry="6"/>
        </g>
        <ellipse cx="82" cy="90" rx="11" ry="16" fill="#dfe6ff" opacity=".2" filter="url(#clothBlur)"/>
      </g>`);
  });
})();