const menu = [
    {
      id: 1,
      title: "Broccolli & Sun-dried Omelette",
      category: "breakfast",
      price: 120.00,
      img: "./menuItems/brocolliomlette.png",
      desc: `Broccoli, sun-dried tomatoes, omelette with a side of homemade fries. `,
      rating: "★★★☆☆",
    },
    {
      id: 2,
      title: "Eggs Florentine Sandwich",
      category: "breakfast",
      price: 110.00,
      img: "./menuItems/eggflorentinesand.png",
      desc: `Poached eggs, hollandaise sauce, beef bacon and spinach on a sour dough bun with a side of mix greens and homemade fries.`,
      rating: "★★★★☆",
    },
    {
      id: 3,
      title: "Broccolli Soup",
      category: "soup",
      price: 60.00,
      img: "./menuItems/brocollisoup.png",
      desc: `Broccoli, ginger, miso paste, peas and pumpkin seeds.`,
      rating: "★★☆☆☆",
    },
    {
      id: 4,
      title: "Chicken Soup",
      category: "soup",
      price: 70.00,
      img: "./menuItems/chickensoup.png",
      desc: `Diced chicken and cream served with a lemon wedge, croutons, and some chopped Parsely.`,
      rating: "★★★★☆",
    },
    {
      id: 5,
      title: "Chicken Picatta",
      category: "lunch",
      price: 150.00,
      img: "./menuItems/chickenpicatta.png",
      desc: `Chicken cutlet in creamy mushroom and caramelized onion sauce served with fettuccine cream pasta. `,
      rating: "★★★★★",
    },
    {
      id: 6,
      title: "Mongolian Beef",
      category: "lunch",
      price: 190,
      img: "./menuItems/mongolianbeef.png",
      desc: `Thin slices of caramelized beef in a soy ginger sauce tossed with nipped green onion served with white basmati rice.`,
      rating: "★★★☆☆",
    },
    {
      id: 7,
      title: "Grilled Salmon Steak",
      category: "lunch",
      price: 195.00,
      img: "./menuItems/salmonsteak.png",
      desc: `Marinated Norwegian grilled salmon with your choice of butter, lemon sauce or teriyaki sauce served with white basmati rice`,
      rating: "★★☆☆☆",
    },
    {
      id: 8,
      title: "Roasted Peaches and Honey Comb",
      category: "desserts",
      price: 85.00,
      img: "./menuItems/roastedpeach.png",
      desc: `Roasted peaches with honeycomb crumbles and vanilla ice cream.`,
      rating: "★★★★☆",
    },
    {
      id: 9,
      title: "Lotus French Toast",
      category: "desserts",
      price: 70.00,
      img: "./menuItems/lotusfrenchtoast.png",
      desc: `Lotus biscuit spread on French toast topped with vanilla ice cream`,
      rating: "★★★☆☆"
    },
    {
      id: 10,
      title: "Moroccan Tea",
      category: "Drinks",
      price: 30.00,
      img: "./menuItems/moroccantea.png",
      desc: `Refreshing imported Moroccan Tea with mint leaves, served with sugar to your taste.`,
      rating: "★★★★☆",
    },
    {
        id: 11,
        title: "Spanish Latte",
        category: "Drinks",
        price: 45.00,
        img: "./menuItems/latte.png",
        desc: `Freshly brewed coffee slowly poured onto a layer of sweetened condensed milk and topped with frothed milk. Flavour added to your taste.`,
        rating: "★★★★★",
      },
      {
        id: 12,
        title: "Water",
        category: "Drinks",
        price: 15.00,
        img: "./menuItems/water.png",
        desc: `Refreshing coldwater from our elite sources. Tip: ask for a lemon wedge and a mint leaf for extra freshness and a good detox!`,
        rating: "☆☆☆☆☆",
      },
  ];

  const buttonContainer = document.querySelector('.btn-container');
  const sectionContainer = document.querySelector('.section-center');


  function displaymenu(menu){

     let menuarray =  menu.map(function(item){

        return  `<article class="menu-item">
          <img src="${item.img}" alt="menu item" class="photo" />
          <div class="item-info">
            <header>
              <h4>${item.title}</h4>
              <h4 class="price">${item.price}</h4>
            </header>
            <p class="item-text">
               ${item.desc}
            </p>
          </div>
        </article>`


      })


      menuarray = menuarray.join("")
      sectionContainer.innerHTML = menuarray;


  }

function displaybuttons(){

const categories = menu.reduce(function(mycategories,item){



  if(!mycategories.includes(item.category))
  {

  mycategories.push(item.category)
  }

  return mycategories;




},["All"])


   let categorybuttons = categories.map(function(item){


    return `<button class="filter-btn" data-id="${item}" >      ${item}     </button>`



  })


  categorybuttons = categorybuttons.join("");
  buttonContainer.innerHTML = categorybuttons;

  const filterbuttons = document.querySelectorAll('.filter-btn');
  filterbuttons.forEach(function(btn){

    btn.addEventListener("click",(e)=>{

      const category = e.currentTarget.dataset.id;

      const filteredmenu =   menu.filter(function(item){

        if(item.category == category){


          return item;
        }




      })


      if(category == "All"){

        displaymenu(menu);

      }
      else{


        displaymenu(filteredmenu)
      }




    })



  })




}




window.addEventListener("DOMContentLoaded",()=>{


displaymenu(menu);
displaybuttons();




})
function previewImage(event) {
        const reader = new FileReader();
        const imageField = document.getElementById('image-preview');
        
        reader.onload = function() {
            if (reader.readyState === 2) {
                imageField.src = reader.result;
                imageField.style.display = 'block';
            }
        }
        reader.readAsDataURL(event.target.files[0]);
    }