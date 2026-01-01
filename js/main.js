$(document).ready(function () {
  $("#productSlider").carousel({
    interval: 3000,
    wrap: true,
  });

  $(".product-thumbnail").on("click", function () {
    const product = $(this).data("product");
    updateHeroImage(product);

    $(".product-thumbnail").removeClass("active");
    $(this).addClass("active");
  });

  $(".add-to-cart").on("click", function (e) {
    e.preventDefault();

    const $card = $(this).closest(".product-card");

    const $clone = $card.find("img").clone();
    $clone.addClass("cart-animation");

    const offset = $card.find("img").offset();
    $clone.css({
      position: "fixed",
      left: offset.left,
      top: offset.top,
      width: $card.find("img").width(),
      height: $card.find("img").height(),
      zIndex: 1000,
    });

    $("body").append($clone);

    const cartIcon = $(".navbar-nav .nav-link i.fa-shopping-cart");
    const cartOffset = cartIcon.offset();

    $clone.animate(
      {
        left: cartOffset.left + cartIcon.width() / 2 - $clone.width() / 2,
        top: cartOffset.top + cartIcon.height() / 2 - $clone.height() / 2,
        width: 30,
        height: 30,
        opacity: 0,
      },
      800,
      function () {
        $(this).remove();

        showCartSuccessMessage();
      }
    );
  });

  function updateHeroImage(product) {
    let imageUrl = "";
    let priceTags = [];

    switch (product) {
      case "luxury-chair":
        imageUrl =
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Luxury Chair",
            price: "$500.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Standing Lamp",
            price: "$180.00",
            top: "50%",
            left: "20%",
          },
        ];
        break;
      case "wooden-chair":
        imageUrl =
          "https://images.unsplash.com/photo-1517705008128-361805f42e86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Wooden Chair",
            price: "$350.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Side Table",
            price: "$250.00",
            top: "50%",
            left: "20%",
          },
        ];
        break;
      case "rocking-chair":
        imageUrl =
          "https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Rocking Chair",
            price: "$450.00",
            top: "30%",
            left: "15%",
          },
          { name: "Pillow", price: "$50.00", top: "50%", left: "20%" },
        ];
        break;
      case "sofa-chair":
        imageUrl =
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Sofa Chair",
            price: "$600.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Throw Pillow",
            price: "$40.00",
            top: "50%",
            left: "20%",
          },
        ];
        break;
      case "dining-table":
        imageUrl =
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Dining Table",
            price: "$800.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Dining Chairs",
            price: "$200.00",
            top: "50%",
            left: "20%",
          },
        ];
        break;
      case "coffee-table":
        imageUrl =
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Coffee Table",
            price: "$300.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Decorative Vase",
            price: "$75.00",
            top: "50%",
            left: "20%",
          },
        ];
        break;
      case "side-table":
        imageUrl =
          "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Side Table",
            price: "$250.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Table Lamp",
            price: "$120.00",
            top: "50%",
            left: "20%",
          },
        ];
        break;
      case "luxury-sofa":
        imageUrl =
          "https://images.unsplash.com/photo-1540574163026-643ea20ade25?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Luxury Sofa",
            price: "$800.00",
            top: "30%",
            left: "15%",
          },
          { name: "Cushions", price: "$100.00", top: "50%", left: "20%" },
        ];
        break;
      case "modern-sofa":
        imageUrl =
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Modern Sofa",
            price: "$700.00",
            top: "30%",
            left: "15%",
          },
          { name: "Throw Blanket", price: "$80.00", top: "50%", left: "20%" },
        ];
        break;
      case "sectional-sofa":
        imageUrl =
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Sectional Sofa",
            price: "$1200.00",
            top: "30%",
            left: "15%",
          },
          { name: "Ottoman", price: "$250.00", top: "50%", left: "20%" },
        ];
        break;
      case "standing-lamp":
        imageUrl =
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Standing Lamp",
            price: "$180.00",
            top: "30%",
            left: "15%",
          },
          { name: "Base", price: "$30.00", top: "50%", left: "20%" },
        ];
        break;
      case "table-lamp":
        imageUrl =
          "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Table Lamp",
            price: "$120.00",
            top: "30%",
            left: "15%",
          },
          { name: "Bulb", price: "$15.00", top: "50%", left: "20%" },
        ];
        break;
      case "floor-lamp":
        imageUrl =
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Floor Lamp",
            price: "$200.00",
            top: "30%",
            left: "15%",
          },
          { name: "Shade", price: "$45.00", top: "50%", left: "20%" },
        ];
        break;
      case "decor":
        imageUrl =
          "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Wall Decor",
            price: "$150.00",
            top: "30%",
            left: "15%",
          },
          { name: "Vase", price: "$60.00", top: "50%", left: "20%" },
        ];
        break;
      case "rugs":
        imageUrl =
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Area Rug",
            price: "$300.00",
            top: "30%",
            left: "15%",
          },
          { name: "Runner", price: "$120.00", top: "50%", left: "20%" },
        ];
        break;
      case "cushions":
        imageUrl =
          "https://images.unsplash.com/photo-1582582621959-48d27397dc69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Cushion Set",
            price: "$80.00",
            top: "30%",
            left: "15%",
          },
          { name: "Throw Pillow", price: "$25.00", top: "50%", left: "20%" },
        ];
        break;
      default:
        imageUrl =
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        priceTags = [
          {
            name: "Standing Lamp",
            price: "$180.00",
            top: "30%",
            left: "15%",
          },
          {
            name: "Luxury Sofa",
            price: "$800.00",
            top: "50%",
            left: "20%",
          },
        ];
    }

    $(".hero-image").attr("src", imageUrl);

    updatePriceTags(priceTags);
  }

  function updatePriceTags(priceTags) {
    $(".price-tag").remove();

    priceTags.forEach((tag) => {
      const $tag = $('<div class="price-tag"></div>');
      const $content = $('<div class="price-tag-content"></div>');
      const $name = $("<span></span>").text(tag.name);
      const $price = $("<span></span>").text(tag.price);
      const $pointer = $('<div class="price-tag-pointer"></div>');

      $content.append($name, $price);
      $tag.append($content, $pointer);
      $tag.css({
        top: tag.top,
        left: tag.left,
        position: "absolute",
      });

      $(".hero-image-container").append($tag);
    });
  }

  function showCartSuccessMessage() {
    const $message = $(
      '<div class="alert alert-success position-fixed top-0 end-0 m-3" style="z-index: 9999;" role="alert">Item added to cart successfully!</div>'
    );

    $("body").append($message);

    setTimeout(function () {
      $message.fadeOut(500, function () {
        $(this).remove();
      });
    }, 3000);
  }

  $(".pillar-card").hover(
    function () {
      $(this).find("img").css("transform", "scale(1.05)");
    },
    function () {
      $(this).find("img").css("transform", "scale(1)");
    }
  );

  $(window).scroll(function () {
    $(".fade-in-up").each(function () {
      const elementTop = $(this).offset().top;
      const elementBottom = elementTop + $(this).outerHeight();
      const viewportTop = $(window).scrollTop();
      const viewportBottom = viewportTop + $(window).height();

      if (elementBottom > viewportTop && elementTop < viewportBottom) {
        $(this).addClass("animated");
      }
    });
  });

  $(window).trigger("scroll");
});

$(document).ready(function () {
  $("#collapseChair").addClass("show");

  $(".accordion-button").on("click", function () {
    $(".product-thumbnail").removeClass("active");
  });
});
