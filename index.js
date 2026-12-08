let items = [
    {
        name: "Graffiti",
        image: "images/littleguy.png",
        desc: "Underneath a building near the woods behind Colleges 9 and 10.",
        x: 63,
        y: 8
    },
    {
        name: "Doll",
        image: "images/doll.png",
        desc: "Doll found in the woods behind College 9",
        x: 65,
        y: 7
    },
    {
        name: "Do You Know Your Name?",
        image: "images/doyouknowyourname.png",
        desc: "Poster found in the Humanities building",
        x: 75,
        y: 31
    },
    {
        name: "McHenry Graffiti",
        image: "images/mchenry-graffiti.png",
        desc: "Silent study desk in McHenry library.",
        x: 55,
        y: 45
    },
    {
        name: "Sticker",
        image: "images/mchenry-sticker.png",
        desc: "Bench outside of McHenry library.",
        x: 55,
        y: 40
    },
    {
        name: "Magazine",
        image: "images/merril-magazine.png",
        desc: "Latin American and Latino Studies (LALS) academic department, Merrill College.",
        x: 80,
        y: 23
    },
    {
        name: "Flyer",
        image: "images/porter-flyer.png",
        desc: "Porter B, third floor hallway.",
        x: 25,
        y: 45
    },
    {
        name: "First day back",
        image: "images/firstdayback.png",
        desc: "Catalyst flyer found on the ground in the Porter quad",
        x: 27,
        y: 47
    },
    {
        name: "CD Collection",
        image: "images/cd-collection.png",
        desc: "KZSC exhibit in Eloise Pickard Smith Gallery, Stevenson College.",
        x: 82,
        y: 36
    },
    {
        name: "Stickers",
        image: "images/sad-spongebob.png",
        desc: "Mystery Spot and sad Spongebob on pole at East Field.",
        x: 80,
        y: 45
    },
    {
        name: "Subrosa Flyer",
        image: "images/subrosaflyer.png",
        desc: "Bookstore / Quarry Ampitheather Portapotty.",
        x: 65,
        y: 25
    },
    {
        name: "B206",
        image: "images/b206.png",
        desc: "Sticker outside room B206 at Earth and Marine Sciences",
        x: 52,
        y: 30
    },
    {
        name: "Catalyst Flyer",
        image: "images/catalystflyer.png",
        desc: "Flyer found for the Catalyst at the Bookstore bus stop.",
        x: 72,
        y: 33
    }

];

function updPage(name, desc, img) {
    $("#desc").text(desc);
    $("#name").text(name);
    $("#thumb").attr("src", img);
}

let count = 0;

function showItem(index) {
    count = index;
    let thC = items[count];
    updPage(thC.name, thC.desc, thC.image);

    $(".point").removeClass("active");
    $(`.point[data-index="${count}"]`).addClass("active");
}

// Create a clickable point on the map for each item using its x/y coordinates
items.forEach(function (item, index) {
    let $point = $("<button>", {
        class: "point",
        "data-index": index,
        title: item.name,
        "aria-label": item.name
    }).css({
        left: item.x + "%",
        top: item.y + "%"
    });

    $point.click(function () {
        showItem(index);
    });

    $("#map-wrapper").append($point);
});


showItem(0);

$("#left").click(function () {
    if (count > 0) {
        showItem(count - 1);
    }
});

$("#right").click(function () {
    if (count < items.length - 1) {
        showItem(count + 1);
    }
});


$("#map-img").click(function (e) {
    let rect = this.getBoundingClientRect();
    let x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    let y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    console.log(`Map coordinates -> x: ${x}, y: ${y}`);
});


$("#title").click(function () {
    $(this).fadeOut(1500);
    setTimeout(function () {
        $(this).toggleClass("invis");
    }, 1500)

})