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
        desc: "Woods behind Colleges 9 and 10.",
        x: 65,
        y: 7
    },
    {
        name: "Sticker",
        image: "images/doyouknowyourname.png",
        desc: "Bathroom next to Humanities Lecture Hall.",
        x: 75,
        y: 31
    },
    {
        name: "Graffiti",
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
        name: "Flyer",
        image: "images/firstdayback.png",
        desc: "Ground in the Porter quad.",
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
        desc: "Pole near East Field.",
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
        name: "Graffiti",
        image: "images/b206.png",
        desc: "Room B206 at Earth and Marine Sciences.",
        x: 52,
        y: 30
    },
    {
        name: "Flyer",
        image: "images/catalystflyer.png",
        desc: "Bookstore, Cowell & Stevenson bus stop.",
        x: 72,
        y: 33
    }

];

function updPage(name, desc, img) {
 const $targets = $("#name, #desc, #thumb");
    $targets.removeClass("item-enter");

    $("#desc").text(desc);
    $("#name").text(name);
    $("#thumb").attr("src", img);
    $targets.addClass("item-enter");
}

let count = 0;

function showItem(index) {
    count = (index + items.length) % items.length;
    const thC = items[count];
    const entryNumber = String(count + 1).padStart(2, "0");
    const entryTotal = String(items.length).padStart(2, "0");
    
    updPage(
        `${entryNumber} / ${entryTotal} — ${thC.name}`,
    thC.desc,
    thC.image
);

    $(".point").removeClass("active");
    $(`.point[data-index="${count}"]`).addClass("active");
}

items.forEach(function (item, index) {
    let $point = $("<button>", {
        type: "button",
        class: "point",
        "data-index": index,
        title: item.name,
        "aria-label": `${item.name} — ${item.desc}`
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


$("#credits-btn").on("click", function () {
    const isOpen = $("#credits-panel").toggleClass("is-open").hasClass("is-open");
    $(this).attr("aria-expanded", isOpen);
});


$(document).on("keydown", function (e) {
    if (e.key === "ArrowRight") {
        e.preventDefault();
        showItem(count + 1);
    } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showItem(count - 1);
    } else if (e.key === "Escape") {
        $("#credits-panel").removeClass("is-open");
        $("#credits-btn").attr("aria-expanded", "false");
        showItem(0);
    }
});

$("#map-img").on("click", function (e) {
    const rect = this.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    console.log(`Map coordinates -> x: ${x}, y: ${y}`);
});


$("#title").on("click", function () {
    const $title = $(this);
    isTitleDismissed = true;
    $title.addClass("is-leaving").fadeOut(600, function () {
        $title.addClass("invis");
    });
});

