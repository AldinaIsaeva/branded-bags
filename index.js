let list = [
    {
        title: "LOUIS VUITTON",
        price: "$200",
        from: " from France",
        color: "color:brown",
        image: "https://luxbags.com.ua/wp-content/uploads/1-359.jpg",
        buy: "BUY"
    },

    {
        title: "Channel",
        price: "$300",
        from: "from France",
        color: "color:white",
        image: "https://lazurka-mall.ru/assets/images/products/20275/kub/333-1.jpg",
        buy: "BUY"
    },

    {
        title: "Christian Dior",
        price: "$400",
        from: "from France",
        color: "color:dark blue",
        image: "https://royalhom.ru/upload/iblock/f32/ycpuu1juid9g4e4dvwxepg6p72p1li44.jpg",
        buy: "BUY"
    },

    {
        title: "Celine",
        price: "$500",
        from: "from France",
        color: "color:brown",
        image: "https://moreno.com.ua/files/product/2/1802/1802.jpg",
        buy: "BUY"
    },

    {
        title: "Prada",
        price: "$600",
        from: "from Italy",
        color: "color:white",
        image: "https://m.buro247.ru/images/2021/01/161052456770167.jpg ",
        buy: "BUY"
    },

    {
        title: "Calvin Klein",
        price: "$700",
        from: "from USA",
        color: "color:brown",
        image: "https://ir.ozone.ru/s3/multimedia-j/6876848863.jpg",
        buy: "BUY"
    },

    {
        title: "Gucci",
        price: "$800",
        from: "from Italy",
        color: "color:black",
        image: "https://vanity-mall.ru/assets/images/products/3164/21236-zhenskaya-sumka-gucci-chernaya-1.png",
        buy: "BUY"
    },

    {
        title: "Tiffany&Co",
        price: "$900",
        from: "from USA",
        color: "color:blue",
        image: "https://preview.redd.it/did-anyone-get-the-tiffany-x-fendi-bag-v0-6tmo62nyz9aa1.jpg?width=1800&format=pjpg&auto=webp&s=ce9535b480f9534717fd971e2887a34fed51c33f",
        buy: "BUY"
    },

    {
        title: "Michael Kors",
        price: "$1000",
        from: "from USA",
        color: "color:beige",
        image: "https://neva-time-mk.ru/wp-content/uploads/2020/07/sumka-michael-kors-30h9gj4l3b-vanilla-acorn-large-jade.jpg",
        buy: "BUY"
    },

    {
        title: "Hermes",
        price: "$1100",
        from: "from France",
        color: "color:orange",
        image: "https://luxbags.com.ua/wp-content/uploads/photo_2023-10-31_22-16-44.jpg?v=1701772665",
        buy: "BUY"
    },

    {
        title: "Fendi",
        price: "$1200",
        from: "from Italy",
        color: "color:beige",
        image: "https://lazurka-mall.ru/assets/images/products/20200/kub/1.jpg",
        buy: "BUY"
    },

    {
        title: "Balenciaga",
        price: "$1300",
        from: "from Spain",
        color: "color:black",
        image: "https://qwintry.com/en/file/view/IMG_4182-2-600x600.jpg",
        buy: "BUY"
    },

    {
        title: "Versace",
        price: "$1400",
        from: "from Italy",
        color: "color:white-gold",
        image: "https://royalhom.ru/upload/iblock/337/vn7xaen5xfhgo0coelk0nhchhduov292.jpg",
        buy: "BUY"
    },

    {
        title: "Saint Laurent",
        price: "$1500",
        from: "from France",
        color: "color:black",
        image: "https://luxbags.com.ua/wp-content/uploads/2020/10/photo_2020-10-18_19-38-00-1024x1024.jpg",
        buy: "BUY"
    },


    {
        title: "Givenchy",
        price: "$1600",
        from: "from France",
        color: "color:beige",
        image: "https://www.mechta.moscow/published/publicdata/MECHTA/attachments/SC/products_pictures/072D803B-3963-4C7E-B709-46637ED4BB15_enl.jpeg",
        buy: "BUY"
    },

    {
        title: "Pinko",
        price: "$2000",
        from: "from Italy",
        color: "color:black",
        image: "https://bagsetc.ua/image/cache/catalog/data/792392/2D_792392-01-2000x2000.jpg",
        buy: "BUY"
    },
]


const bag = document.querySelector(".bag")

bag.innerHTML = list.map((item) => {
    return `<div>
          <img class="wawa" src="${item.image}" alt="" />
          <h2>${item.title}</h2
          <p>${item.color}</p>           
          <p>${item.price}</p>
          <h3>${item.from}</h3>
          <button class="buy">${item.buy}</button>

    </div>`
}).join("") 