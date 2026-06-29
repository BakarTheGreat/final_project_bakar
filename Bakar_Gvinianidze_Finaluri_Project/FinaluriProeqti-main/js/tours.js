const container = document.getElementById("toursContainer");

fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
  .then(res => res.json())
  .then(data => {
    data.forEach(item => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${item.title.slice(0, 15)}</h3>
        <p>${item.body.slice(0, 50)}</p>
      `;
      container.appendChild(div);
    });
  });
const tours = [
  {
    title: "პარიზი, საფრანგეთი",
    description: "აღმოაჩინე სიყვარულის, ხელოვნებისა და მოდის ქალაქი.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    duration: "5 დღე",
    price: "$899"
  },
  {
    title: "რომი, იტალია",
    description: "შეისწავლეთ უძველესი ისტორია და განსაცვიფრებელი არქიტექტურა.",
    image: "https://i.natgeofe.com/k/a6c9f195-de20-445d-9d36-745ef56042c5/OG_Colosseum_Ancient-Rome_KIDS_1122_square.jpg",
    duration: "4 დღე",
    price: "$799"
  },
  {
    title: "სანტორინი, საბერძნეთი",
    description: "ისიამოვნეთ მზის ჩასვლის ხედით და ლამაზი, ლურჯი გუმბათებით.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyj7EPhTlynZPUIJb2FZB1t23Ur8zG77M4Jw&s",
    duration: "6 დღე",
    price: "$1099"
  },
  {
    title: "კიოტო, იაპონია",
    description: "დატკბით ტრადიციული ტაძრების და ალუბლის ყვავილების სილამაზით.",
    image: "https://assets.hldycdn.com/cdn-cgi/image/format=webp,width=1024,quality=75/articles/4eeb57_e6f835f83fa640c48d991d3f3b8c8017~mv2.jpg",
    duration: "7 დღე",
    price: "$1299"
  },
  {
    title: "ნიუ იორკი, ა.შ.შ",
    description: "იგრძენი იმ ქალაქის ენერგია, რომელიც არასდროს იძინებს.",
    image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/07/bd/6f/17.jpg",
    duration: "5 დღე",
    price: "$999"
  },
  {
    title: "დუბაი, გ.ა.ე",
    description: "ფუფუნება, თანამედროვე არქიტექტურა და თავგადასავლები უდაბნოში.",
    image: "https://media.cntravellerme.com/photos/68b6f73e5582520a305ec87b/16:9/w_2560%2Cc_limit/1225427289",
    duration: "4 დღე",
    price: "$1199"
  }
];
const toursGrid = document.getElementById("toursGrid");

tours.forEach((tour) => {
  const card = document.createElement("div");
  card.className = "tour-card";
  card.style.backgroundImage = `url(${tour.image})`;

  card.innerHTML = `
    <div class="tour-overlay">
      <h3>${tour.title}</h3>
      <p>${tour.description}</p>
      <div class="tour-info">
        <span>${tour.duration}</span>
        <span>${tour.price}</span>
      </div>
      <a href="contact.html" class="tour-btn">Book Now</a>
    </div>
  `;

  toursGrid.appendChild(card);
});
