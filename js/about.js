const images = [
  "../image/Brand Quality 100% Cotton Men T-shirt V-neck Fashion Design Slim Fit Soild T-shirts Male Tops Tees Short Sleeve T Shirt For Men v1 - F038-O-ArmyGreen _ CN Size S 50-55kg.jpg",
  "../image/Women's & Men's Clothing, Shop Online Fashion.jpg",
  "../image/Zeus - polohemd mit tigerdruck - Zebra _ 3XL.jpg",
  "../image/Retro vintage denim shirt - Blue Gray _ M.jpg",
  "../image/Women's Ivory Sneakers _ Womens Vergas Shoes _ Kizik.jpg",
  "../image/Harber London _ Luxury leather goods_ Wallets, Covers & Bags.jpg",
  "../image/29d3f6db-0b8e-4755-a175-6162735680ff.jpg",
  "../image/Premium by Jack & Jones casual formel.jpg",
  "../image/Leichtes Einfarbiges Herren Kurzarm Hemd mit Brusttasche - Hellblau _ L.jpg",
  "../image/Homme Tenant Une Veste Grise Sur Cintre, à La Recherche, En Choisissant_ _ Photo Gratuite.jpg"
];


// Function to switch images
const imageElements = document.querySelectorAll('.image-item');
let imageIndex = 0;

// Function to set images
function setImages() {
  if (imageElements.length === 0) return;
  for (let i = 0; i < imageElements.length; i++) {
    const img = images[(imageIndex + i) % images.length];
    imageElements[i].style.backgroundImage = `url('${img}')`;
    imageElements[i].style.backgroundSize = 'cover';
    imageElements[i].style.backgroundPosition = 'center';
  }
  imageIndex = (imageIndex + 1) % images.length;
}

// Start showing images
if (imageElements.length > 0) {
  setImages();
  setInterval(setImages, 3000);
}

const faqs = [
  {
    question: "Maxay yihiin alaabta HalArag ay bixiso?",
    answer: "HalArag waxay bixisaa alaabooyin kala duwan, oo ay ka mid yihiin dharka, qalabka elektaroonigga ah, agabka quruxda, iyo agabka muhiimka ah ee guriga. Waxaan hiigsaneynaa inaan idiin keeno tayada ugu wanaagsan qiimo jaban.",
  },
  {
    question: "Sideen dalab uga samayn karaa HalArag?",
    answer: "Kaliya dhex gal website-kayaga, ku dar alaabta aad jeceshahay gaariga (cart), ka dibna u gudub bixinta (checkout). Waxaan taageernaa habab lacag bixin oo sugan oo degdeg ah.",
  },
  {
    question: "HalArag ma bixisaa dhoofinta caalamiga ah?",
    answer: "Hadda, waxaan ku dhoofinaa gudaha dalka oo kaliya. Si kastaba ha ahaatee, waxaan ka shaqeyneynaa inaan dhowaan bixino dhoofinta caalamiga ah. nala soco!",
  },
  {
    question: "Ma soo celin karaa ama ma beddelan karaa alaab aan ka iibsaday HalArag?",
    answer: "Haa, waad soo celin kartaa ama beddelan kartaa alaabta 14 maalmood gudahood ka dib markaad hesho dalabkaaga. Fadlan hubi in alaabtu aysan xirnayn oo ay ku jirto baakaddeedii asalka ahayd.",
  },
];

const accordion = document.querySelector(".accordion");

if (accordion) {
  faqs.forEach((faq) => {
    const accordionItem = document.createElement("div");
    accordionItem.classList.add("accordion-item");

    accordionItem.innerHTML = `
          <h3 class="accordion-question">${faq.question}</h3>
          <div class="accordion-content">
            <p>${faq.answer}</p>
          </div>
        `;

    const accordionQuestion = accordionItem.querySelector(".accordion-question");

    accordionQuestion.addEventListener("click", () => {
      accordionItem.classList.toggle('active');
    });

    accordion.appendChild(accordionItem);
  });
}
