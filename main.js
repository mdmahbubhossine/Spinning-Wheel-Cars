// add on your wordpress website
// send data
//<a href="http://yourgame.com/index.html?values=4" class="btn">
//  Play Game
//</a>
//recive data
// const params = new URLSearchParams(window.location.search);
// let resultValues = params.get("values")?.split(",").map(Number);
// Your wordpress game Page URL
let spinsForCheck = 10;
let redirectUrl = "http://yourwordpress.com/results-page/?values=";
let homeURL = "http://yourwordpress.com/results-page/?values=";

// Configureability
let sliceNumber = 40;
let spinDuration = 8;
let perSpinCost = 1;
let pointThresholds = 3000;
let SetsepColor = 0x007bc9;
let bgShadowColor = "0x0000ff";
let NiceTryColors = "black"; //"dark" or "light" or "any" or "black"
let wheelPrizesColor = "any"; //"dark" or "light" or "any" or "black"
let wheelPrizes = [
  {
    name: "Rolls-Royce",
    value: 1000,
    probability: 2.5,
    color: getRandomColor(),
  },
  { name: "Ferrari", value: 500, probability: 2.5, color: getRandomColor() },
  { name: "Bentley", value: 250, probability: 2.5, color: getRandomColor() },
  {
    name: "Aston Martin",
    value: 150,
    probability: 2.5,
    color: getRandomColor(),
  },
  { name: "Lamborghini", value: 90, probability: 2.5, color: getRandomColor() },
  { name: "Porsche", value: 80, probability: 2.5, color: getRandomColor() },
  { name: "Maserati", value: 50, probability: 2.5, color: getRandomColor() },
  { name: "McLaren", value: 20, probability: 2.5, color: getRandomColor() },
  {
    name: "Mercedes-Benz",
    value: 10,
    probability: 2.5,
    color: getRandomColor(),
  },
  { name: "BMW", value: 5, probability: 2.5, color: getRandomColor() },

  { name: "Audi", value: -3000, probability: 2.5, color: getRandomColor() },
  {
    name: "Land Rover",
    value: -2000,
    probability: 2.5,
    color: getRandomColor(),
  },
  { name: "Jaguar", value: -1000, probability: 2.5, color: getRandomColor() },
  { name: "Lexus", value: -850, probability: 2.5, color: getRandomColor() },
  { name: "Mini", value: -650, probability: 2.5, color: getRandomColor() },
  { name: "VW", value: -450, probability: 2.5, color: getRandomColor() },
  { name: "Toyota", value: -250, probability: 2.5, color: getRandomColor() },
  { name: "Honda", value: -150, probability: 2.5, color: getRandomColor() },
  { name: "Ford", value: -100, probability: 2.5, color: getRandomColor() },
  { name: "Nissan", value: -50, probability: 2.5, color: getRandomColor() },
];

function getQueryParams() {
  const params = new URLSearchParams(window.location.search);
  return params.get("values")?.split(",").map(Number); // array of numbers
}
let spinNumber = getQueryParams();
function getRandomColor() {
  if (wheelPrizesColor == "light") {
    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);
    return (r << 16) + (g << 8) + b;
  } else if (wheelPrizesColor == "dark") {
    let r = Math.floor(Math.random() * 128);
    let g = Math.floor(Math.random() * 128);
    let b = Math.floor(Math.random() * 128);
    return (r << 16) + (g << 8) + b;
  } else if (wheelPrizesColor == "black") {
    let r = 25;
    let g = 25;
    let b = 25;
    return (r << 16) + (g << 8) + b;
  } else {
    let r = 230;
    let g = 230;
    let b = 230;
    do {
      r = Math.floor(Math.random() * 255);
      g = Math.floor(Math.random() * 255);
      b = Math.floor(Math.random() * 255);
    } while (r > 100 && g > 100 && b > 100);
    return (r << 16) + (g << 8) + b;
  }
}

class Game extends Phaser.Scene {
  constructor() {
    super({
      key: "Game",
      physics: {
        default: "arcade",
        arcade: {
          debug: false,
        },
      },
    });

    this.configure();
    this.gameConfig();
  }
  gameConfig() {
    this.playerName = "John";
    if (typeof spinNumber === "undefined") {
      spinNumber = 0;
    }

    if (spinsForCheck > 0) {
      spinNumber = spinsForCheck;
    }
    this.playerPoint = spinNumber;
    this.segments = null;

    this.resultsBoxWheelPrizes = [...wheelPrizes];
  }
  configure() {
    this.screen = "home";

    this.score = localStorage.getItem("axa-bird-game-score");

    if (this.score === null) {
      this.score = 0;
    }

    this.highScore = localStorage.getItem("axa-bird-game-highScore");

    if (this.highScore === null) {
      this.highScore = 0;
    }

    this.remember = localStorage.getItem("axa-bird-game-remember");

    if (this.remember === null) {
      this.remember = false;

      this.username = null;

      this.email = null;

      this.news = null;
    } else if (this.remember) {
      this.username = localStorage.getItem("axa-bird-game-username");

      this.email = localStorage.getItem("axa-bird-game-email");

      this.news = localStorage.getItem("axa-bird-game-news");
    }

    this.codes = [];
    this.unlocked = null;
    this.soundOn = true;
  }

  preload() {
    this.load.setBaseURL("assets");
    this.load.image("wheel", "spin/wheel.png");
    this.load.image("spark", "spin/spark.png");
    for (let i = 0; i < wheelPrizes.length; i++) {
      this.load.image(
        `${wheelPrizes[i].name}`,
        `spin/${wheelPrizes[i].name}.png`,
      );
    }

    this.load.plugin(
      "rexroundrectangleplugin",
      "plugins/rexroundrectangleplugin.min.js",
      true,
    );

    this.load.video("fr", "videos/a.mp4", "loadeddata", true, true);
    this.load.video("bg", "videos/b.mp4", "loadeddata", true, true);

    this.load.image("home", "UI/home-icon.png");
    this.load.image("info", "UI/info.png");
    this.load.image("close", "UI/close.png");
    this.load.image("infoIcon", "UI/info-icon.png");
    this.load.image("soundOn", "UI/soundon-button.png");
    this.load.image("soundOff", "UI/soundoff-button.png");

    for (let i = 1; i <= 3; ++i) {
      this.load.image(`product${i}`, `products/product${i + 1}.png`);
    }

    this.load.audio("jump", "sounds/jump.mp3");
    this.load.audio("product", "sounds/product.mp3");
    this.load.audio("enemy", "sounds/enemy.mp3");
    this.load.audio("lost", "sounds/lost.mp3");
    this.load.audio("lost2", "sounds/lost2.mp3");
    this.load.audio("woosh", "sounds/Woosh.mp3");
  }

  create() {
    this.scoreText2 = this.add
      .text(400, 200, this.score, {
        fontFamily: "MyLocalFont",
        stroke: "#000000",
        fontSize: "100px",
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(-2)
      .setVisible(false);

    this.loader = document.querySelector("#loader");
    if (this.loader) {
      this.loader.style.display = "none";
    }

    this.addUI();
    this.canJump = true;
  }

  addUI() {
    this.screenRatio = 2.3;

    if (this.screen === "home") {
      this.addHomeUI();
    } else if (this.screen === "info") {
      this.addInfoUI();
    }
  }
  addHomeUI() {
    this.UIBackground = this.add
      .video(350, 625, "bg")
      .setScale(1)
      .setAlpha(0.7);
    this.UIBackground.play(true); // true = loop
    setTimeout(() => {
      this.UIBackground.setDisplaySize(700, 1300);
    }, 500);

    this.wheelBG = this.add.video(350, 550, "fr");
    this.wheelBG.play(true);
    setTimeout(() => {
      this.wheelBG.setDisplaySize(400, 400);
    }, 500);

    this.bgBlue = this.add
      .rectangle(350, 625, 800, 1250, bgShadowColor)
      .setOrigin(0.5, 0.5)
      .setAlpha(0.1);
    this.playerInfoBox = this.add.graphics();
    this.playerInfoBox.fillStyle(0xaaaaaa, 1);
    this.playerInfoBox.fillRoundedRect(20, 40, 160, 120, 20);
    this.playerInfoBox.setAlpha(0.6);

    this.playerSpinTitle = this.add
      .text(100, 70, "Spin Remains", {
        fontFamily: "RakeslyRG",
        fontSize: "25px",
        color: "#001bebff",
        align: "center",
      })
      .setOrigin(0.5);

    this.playerPointText = this.add
      .text(100, 70 + 50, this.playerPoint, {
        fontFamily: "RakeslyRG",
        fontSize: "40px",
        color: "#f08801ff",
        align: "center",
      })
      .setOrigin(0.5);

    this.soundIcon = this.add
      .image(580, 70, this.soundOn ? "soundOn" : "soundOff")
      .setScale(0.37)
      .setInteractive({ useHandCursor: true })
      .setScrollFactor(0)
      .setDepth(Infinity);
    this.soundIcon.on("pointerdown", () => {
      this.tweens.add({
        targets: this.soundIcon,
        scale: 0.3,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.soundIcon,
            scale: 0.4,
            duration: 100,

            onComplete: () => {
              if (this.soundOn) {
                this.sound.stopAll();

                this.soundOn = false;

                this.soundIcon.setTexture("soundOff");
              } else {
                this.soundOn = true;

                this.soundIcon.setTexture("soundOn");
              }
            },
          });
        },
      });
    });

    this.infoIcon = this.add
      .image(650, 70, "infoIcon")
      .setScale(0.4)
      .setInteractive({ useHandCursor: true });

    this.infoIcon.on("pointerdown", () => {
      if (!this.spinning) {
        this.tweens.add({
          targets: this.infoIcon,
          scale: 0.5,
          duration: 100,

          onComplete: () => {
            this.tweens.add({
              targets: this.infoIcon,
              scale: 0.4,
              duration: 100,

              onComplete: () => {
                this.screen = "info";

                this.scene.restart();
              },
            });
          },
        });
      }
    });

    // this.logo = this.add.image(250, 80, "logo").setScale(0.025);
    this.titleText = this.add
      .text(350, 80, "Spin the Wheel\n& Win Prizes!", {
        fontFamily: "RakeslyRG",
        fontSize: "40px",
        color: "#e1e1e1ff",
        align: "center",
      })
      .setOrigin(0.5);

    //Wheel
    const wheel = this.createWheel(this, 350, 550, 325);
    this.wheelCover = this.add
      .image(350, 550, "wheel")
      .setScale(0.5)
      .setAlpha(1);

    this.SpinBtnBox2 = this.add
      .rexRoundRectangle(350, 550, 150, 60, 5)
      .setStrokeStyle(3, 0xffffff) // width, color
      .setFillStyle() // no fill
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    this.SpinBtn2 = this.add
      .text(350, 550, "SPIN", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.SpinBtnBox2.on("pointerdown", () => {
      this.spinPressed(this.SpinBtn2, this.SpinBtnBox2, wheel);
    });

    this.SpinBtnBox = this.add
      .rexRoundRectangle(350, 975, 450, 80, 10)
      .setStrokeStyle(3, 0xffffff) // width, color
      .setFillStyle(0xc97b00) // no fill
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    this.SpinBtn = this.add
      .text(350, 975, "SPIN", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.SpinBtnBox.on("pointerdown", () => {
      this.spinPressed(this.SpinBtn, this.SpinBtnBox, wheel);
    });

    // Result Box
    this.createResultsBox();

    this.goBackBtnBG = this.add
      .rexRoundRectangle(600, 140, 150, 50, 10)
      .setStrokeStyle(3, 0xffffff) // width, color
      .setFillStyle(0xaa0000) // no fill
      .setDepth(5)
      .setInteractive({ useHandCursor: true });

    this.goBackBtn = this.add
      .text(600, 140, "<- Go Back", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.goBackBtnBG.on("pointerdown", () => {
      if (!this.spinning) {
        window.location.href = homeURL;
      }
    });

    // this.option3.on("pointerdown", () => {
    //   this.tweens.add({
    //     targets: [this.option3, this.option3Text],
    //     scale: 0.85,
    //     duration: 100,

    //     onComplete: () => {
    //       this.tweens.add({
    //         targets: [this.option3, this.option3Text],
    //         scale: 1,
    //         duration: 100,

    //         onComplete: () => {
    //           this.elements = [
    //             this.UIBackground,
    //             this.logo,
    //             this.titleText,
    //             this.optionsContainer,
    //             this.birdImage,
    //             this.termsText,
    //             this.option1,
    //             this.option1Text,
    //             this.option2,
    //             this.option2Text,
    //             this.option3,
    //             this.option3Text,
    //             this.bestScoreText,
    //             this.lastScoreText,
    //             this.divider,
    //             this.infoIcon,
    //           ];

    //           this.elements.forEach((element) => {
    //             element.destroy();
    //           });

    //           this.startGame();
    //         },
    //       });
    //     },
    //   });
    // });
  }

  createWheel(scene, x, y, radius) {
    this.segments = wheelPrizes;
    let totalProbability = wheelPrizes.reduce(
      (sum, prize) => sum + prize.probability,
      0,
    );
    let niceTryProbability =
      (100 - totalProbability) / (sliceNumber - wheelPrizes.length);
    // console.log(niceTryProbability);
    this.segments.sort(() => Math.random() - 0.5);
    for (let i = 0; i < sliceNumber - wheelPrizes.length; i++) {
      let name = "Nice try";

      if (i % 2 == 0) {
        name = "No Win";
      }
      this.segments = [
        ...this.segments,
        {
          name: name,
          probability: niceTryProbability,
          color: this.getRandomColor(),
        },
      ];
    }

    // this.segments.sort(() => Math.random() - 0.5);
    this.segments = this.alternateMix(this.segments);

    const wheelContainer = scene.add.container(x, y);
    const gfx = scene.add.graphics();
    wheelContainer.add(gfx);
    const thickness = radius * 0.5;
    const innerRadius = radius - thickness;
    const sepColor = SetsepColor;
    const outerStroke = 2;
    const total = this.segments.length;
    const degPer = 360 / total;
    for (let i = 0; i < total; i++) {
      const seg = this.segments[i] || {};
      const startAngle = Phaser.Math.DegToRad(-90 + i * degPer);
      const endAngle = Phaser.Math.DegToRad(-90 + (i + 1) * degPer);
      const midAngle = (startAngle + endAngle) / 2;
      const color =
        seg.color !== undefined
          ? seg.color
          : Phaser.Display.Color.HSLColorToRGB(i / total, 0.65, 0.55).color;
      const path = new Phaser.Curves.Path();
      const pointsOuter = 64;
      const outerPoints = [];
      for (let p = 0; p <= pointsOuter; p++) {
        const t = p / pointsOuter;
        const a = Phaser.Math.Interpolation.Linear([startAngle, endAngle], t);
        outerPoints.push({ x: Math.cos(a) * radius, y: Math.sin(a) * radius });
      }
      const innerPoints = [];
      const pointsInner = 64;
      for (let p = 0; p <= pointsInner; p++) {
        const t = p / pointsInner;
        const a = Phaser.Math.Interpolation.Linear([endAngle, startAngle], t);
        innerPoints.push({
          x: Math.cos(a) * innerRadius,
          y: Math.sin(a) * innerRadius,
        });
      }
      gfx.fillStyle(color, 1);
      gfx.beginPath();
      gfx.moveTo(outerPoints[0].x, outerPoints[0].y);
      for (let p = 1; p < outerPoints.length; p++)
        gfx.lineTo(outerPoints[p].x, outerPoints[p].y);
      for (let p = 0; p < innerPoints.length; p++)
        gfx.lineTo(innerPoints[p].x, innerPoints[p].y);
      gfx.closePath();
      gfx.fillPath();
      gfx.lineStyle(outerStroke, sepColor, 1);
      gfx.beginPath();
      gfx.moveTo(outerPoints[0].x, outerPoints[0].y);
      for (let p = 1; p < outerPoints.length; p++)
        gfx.lineTo(outerPoints[p].x, outerPoints[p].y);
      for (let p = 0; p < innerPoints.length; p++)
        gfx.lineTo(innerPoints[p].x, innerPoints[p].y);
      gfx.closePath();
      gfx.strokePath();

      const labelRadius = innerRadius + (radius - innerRadius) * 0.65;
      const labelX = Math.cos(midAngle) * labelRadius;
      const labelY = Math.sin(midAngle) * labelRadius;

      if (i % 2 == 0) {
        let img = this.add
          .image(labelX, labelY, `${this.segments[i].name}`)
          .setScale(0.15)
          .setOrigin(0.5, 0.5)
          .setAlpha(1);
        img.rotation = midAngle;
        wheelContainer.add(img);
      } else {
        const name = seg.name || `Item ${i + 1}`;
        const text = scene.add
          .text(labelX, labelY, name, {
            fontFamily: "RakeslyRG",
            fontSize: Math.max(14, Math.round(radius * 0.08)),
            align: "center",
            color: "#ffffff",
          })
          .setOrigin(0.5);
        text.rotation = midAngle; // Phaser.Math.DegToRad(90);
        wheelContainer.add(text);
      }
    }

    let innerCircle = this.add.graphics();
    innerCircle.lineStyle(8, sepColor, 1);
    innerCircle.strokeCircle(0, 0, innerRadius);
    wheelContainer.add(innerCircle);

    // let outerCircle = this.add.graphics();
    // outerCircle.lineStyle(3, sepColor, 1);
    // outerCircle.strokeCircle(0, 0, radius);
    // wheelContainer.add(outerCircle);

    return wheelContainer;
  }
  getRandomColor() {
    if (NiceTryColors == "light") {
      let r = Math.floor(Math.random() * 255);
      let g = Math.floor(Math.random() * 255);
      let b = Math.floor(Math.random() * 255);
      return (r << 16) + (g << 8) + b;
    } else if (NiceTryColors == "dark") {
      let r = Math.floor(Math.random() * 128);
      let g = Math.floor(Math.random() * 128);
      let b = Math.floor(Math.random() * 128);
      return (r << 16) + (g << 8) + b;
    } else if (NiceTryColors == "black") {
      let r = 25;
      let g = 25;
      let b = 25;
      return (r << 16) + (g << 8) + b;
    } else {
      let r = 230;
      let g = 230;
      let b = 230;
      do {
        r = Math.floor(Math.random() * 255);
        g = Math.floor(Math.random() * 255);
        b = Math.floor(Math.random() * 255);
      } while (r > 100 && g > 100 && b > 100);
      return (r << 16) + (g << 8) + b;
    }
  }
  alternateMix(arr) {
    let result = [];
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      if (left === right) {
        result.push(arr[left]);
      } else {
        result.push(arr[left]);
        result.push(arr[right]);
      }
      left++;
      right--;
    }

    return result;
  }
  createResultsBox() {
    this.resultsContainer = this.add.container(0, 0);
    let totalItems = this.resultsBoxWheelPrizes.length;
    let visibleCount = 3;
    let itemSpacing = 200;

    for (let i = 0; i < totalItems; i++) {
      let box = this.add.graphics();
      box.fillStyle(0x87aefb, 1);
      box.fillRoundedRect(410 + itemSpacing * i - 350, 1050, 180, 170, 10);
      box.setAlpha(0.8);

      let img = this.add
        .image(
          500 + itemSpacing * i - 350,
          1040 + 60,
          `${this.resultsBoxWheelPrizes[i].name}`,
        )
        .setScale(0.3)
        .setOrigin(0.5, 0.5)
        .setAlpha(1);

      let itemName = this.add
        .text(
          500 + itemSpacing * i - 350,
          1010 + 60 + 95,
          `${this.resultsBoxWheelPrizes[i].name}`,
          {
            fontFamily: "RakeslyRG",
            fontSize: "25px",
            color: "#ffffff",
            // fontStyle: "bold",
          },
        )
        .setOrigin(0.5);

      let value = this.resultsBoxWheelPrizes[i].value;
      let valueText = null;
      if (value > 0) {
        valueText = `£${value}`;
      } else {
        valueText = `🎵${Math.abs(value)}`;
      }
      let itemValue = this.add
        .text(500 + itemSpacing * i - 350, 1010 + 60 + 95 + 32, valueText, {
          fontFamily: "RakeslyRG",
          fontSize: "25px",
          color: "#ffffff",
          // fontStyle: "bold",
        })
        .setOrigin(0.5);

      this.resultsContainer.add([box, img, itemName, itemValue]);
    }

    let maskShape = this.add.graphics();
    maskShape.fillRect(60, 990, 600, 250);
    let mask = maskShape.createGeometryMask();
    this.resultsContainer.setMask(mask);

    let maxScroll = -(totalItems - visibleCount) * itemSpacing;
    let dragging = false;
    let dragStartX = 0;
    let containerStartX = 0;
    let velocity = 0;

    let resultsContainerBG = this.add.rectangle(
      0,
      1060,
      this.resultsBoxWheelPrizes.length * 200,
      200,
      0x000000,
      0,
    ); // alpha 0 = invisible
    resultsContainerBG.setOrigin(0);
    this.resultsContainer.add(resultsContainerBG);
    resultsContainerBG.setInteractive({ useHandCursor: true });

    resultsContainerBG.on("pointerdown", (pointer) => {
      dragging = true;
      dragStartX = pointer.x;
      containerStartX = this.resultsContainer.x;
      velocity = 0;
    });

    resultsContainerBG.on("pointermove", (pointer) => {
      if (!dragging) return;
      let dx = pointer.x - dragStartX;
      this.resultsContainer.x = Phaser.Math.Clamp(
        containerStartX + dx,
        maxScroll,
        0,
      );
      velocity = dx;
    });

    resultsContainerBG.on("pointerup", () => {
      dragging = false;
      this.tweens.add({
        targets: this.resultsContainer,
        x: Phaser.Math.Clamp(
          this.resultsContainer.x + velocity * 2,
          maxScroll,
          0,
        ),
        duration: 200,
        ease: "Cubic.easeOut",
      });
    });

    // Right arrow
    let arrowRight = this.add
      .text(650, 1135, ">", {
        fontFamily: "RakeslyRG",
        fontSize: "50px",
        color: "#ffffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5)
      .setScale(1, 2);

    let arrowLeft = this.add
      .text(50, 1135, "<", {
        fontFamily: "RakeslyRG",
        fontSize: "50px",
        color: "#ffffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5)
      .setScale(1, 2);

    arrowLeft.setVisible(false);

    this.time.addEvent({
      delay: 100,
      loop: true,
      callback: () => {
        arrowLeft.setVisible(this.resultsContainer.x < 0);
        arrowRight.setVisible(this.resultsContainer.x > maxScroll);
      },
    });

    // Optional: click arrows to scroll
    arrowRight.setInteractive({ useHandCursor: true });
    arrowLeft.setInteractive({ useHandCursor: true });

    arrowRight.on("pointerdown", () => {
      let newX = Phaser.Math.Clamp(
        this.resultsContainer.x - itemSpacing,
        maxScroll,
        0,
      );
      this.tweens.add({
        targets: this.resultsContainer,
        x: newX,
        duration: 500,
        ease: "Cubic.easeOut",
      });
    });

    arrowLeft.on("pointerdown", () => {
      let newX = Phaser.Math.Clamp(
        this.resultsContainer.x + itemSpacing,
        maxScroll,
        0,
      );
      this.tweens.add({
        targets: this.resultsContainer,
        x: newX,
        duration: 500,
        ease: "Cubic.easeOut",
      });
    });
  }

  spinPressed(a, b, wheel) {
    if (!this.spinning) {
      if (this.playerPoint >= perSpinCost) {
        this.spinning = true;

        let startPoints = this.playerPoint;
        let endPoints = this.playerPoint - perSpinCost;
        let obj = { points: startPoints };
        this.tweens.add({
          targets: obj,
          points: endPoints,
          duration: 500, // half a second
          ease: "sine.easeOut",
          onUpdate: () => {
            this.playerPointText.setText(Math.floor(obj.points));
          },
        });
        this.playerPoint = endPoints;

        this.tweens.add({
          targets: [b, a],
          scale: 0.85,
          duration: 100,

          onComplete: () => {
            this.tweens.add({
              targets: [b, a],
              scale: 1,
              duration: 100,

              onComplete: () => {
                this.spinWheel(
                  this,
                  wheel,
                  this.segments,
                  spinDuration,
                  (result) => {
                    console.log(result);
                    this.showResult(result);
                  },
                );
              },
            });
          },
        });
      } else {
        let message = "You don't have any spin.\nBuy spin and try again.";
        this.showInsufficientFunds(message);
      }
    }
  }
  spinWheel(scene, wheelContainer, wheelPrizes, duration, onComplete) {
    let totalProbability = wheelPrizes.reduce(
      (sum, p) => sum + p.probability,
      0,
    );
    let rand = Math.random() * totalProbability;

    let cumulative = 0;
    let chosenIndex = 0;
    for (let i = 0; i < wheelPrizes.length; i++) {
      cumulative += wheelPrizes[i].probability;
      if (rand <= cumulative) {
        chosenIndex = i;
        break;
      }
    }

    let segments = wheelPrizes.length;
    let degPer = 360 / segments;
    let stopAngle = 360 - (chosenIndex * degPer + degPer / 2);

    let extraSpins = 6 * 360;
    let finalAngle = stopAngle + extraSpins;

    scene.tweens.add({
      targets: wheelContainer,
      angle: finalAngle,
      duration: duration * 1000,
      ease: "Sine.easeOut",
      onComplete: () => {
        if (onComplete) onComplete(wheelPrizes[chosenIndex]);
      },
    });
  }
  showInsufficientFunds(text) {
    if (!this.insufficientFundNotificationOn) {
      this.insufficientFundNotificationOn = true;

      const width = 600;
      const height = 300;
      const radius = 30;
      const x = 350;
      const y = 550;

      let container = this.add.container(x, y).setAlpha(0).setScale(0);

      let bg = this.add.graphics();
      bg.fillStyle(0x22226f, 0.95);
      bg.fillRoundedRect(-width / 2, -height / 2, width, height, radius);
      bg.lineStyle(4, 0xff4c4c, 1);
      bg.strokeRoundedRect(-width / 2, -height / 2, width, height, radius);

      let message = this.add
        .text(0, 0, text, {
          fontFamily: "Arial",
          fontSize: "32px",
          color: "#ff4c4c",
          align: "center",
          lineSpacing: 8,
          fontStyle: "bold",
        })
        .setOrigin(0.5);

      let closeBtn = this.add
        .image(width / 2 - 45, -height / 2 + 45, "close")
        .setOrigin(0.5)
        .setScale(0.7)
        .setInteractive({ useHandCursor: true });

      closeBtn.on("pointerover", () => closeBtn.setScale(0.8));
      closeBtn.on("pointerout", () => closeBtn.setScale(0.7));
      closeBtn.on("pointerdown", () => {
        this.tweens.add({
          targets: container,
          alpha: 0,
          scale: 0,
          duration: 600,
          ease: "Cubic.easeIn",
          onComplete: () => {
            container.destroy();
            this.insufficientFundNotificationOn = false;
          },
        });
      });

      container.add([bg, message, closeBtn]);
      container.setDepth(10);

      this.tweens.add({
        targets: container,
        alpha: 1,
        scale: 1,
        duration: 600,
        ease: "Back.easeOut",
        onComplete: () => {
          this.time.delayedCall(5000, () => {
            this.tweens.add({
              targets: container,
              alpha: 0,
              scale: 0,
              duration: 600,
              ease: "Cubic.easeIn",
              onComplete: () => {
                container.destroy();
                this.insufficientFundNotificationOn = false;
              },
            });
          });
        },
      });
    }
  }
  showResult(result) {
    if (result.name == "No Win") {
      this.showInsufficientFunds("No Win.\nTry Again.");
      this.spinning = false;
    } else if (result.name == "Nice try") {
      this.showInsufficientFunds("Nice Try.\nLet's Spin Again.");
      this.spinning = false;
    } else {
      this.showWinMessage(result);
    }
  }

  showWinMessage(result) {
    if (!this.insufficientFundNotificationOn) {
      this.insufficientFundNotificationOn = true;

      const width = 600;
      const height = 400;
      const radius = 30;
      const x = 50;
      const y = 350;

      let container = this.add.container(x, y).setAlpha(0).setScale(0);

      let bg = this.add.graphics();
      bg.fillStyle(0x226f22, 0.95);
      bg.fillRoundedRect(0, 20, width, height, radius);
      bg.lineStyle(4, 0x4cff4c, 1);
      bg.strokeRoundedRect(0, 20, width, height, radius);

      let img = this.add
        .image(300, 120, result.name)
        .setScale(0.5)
        .setOrigin(0.5, 0.5)
        .setAlpha(1);

      let itemName = this.add
        .text(300, 220, result.name, {
          fontFamily: "RakeslyRG",
          fontSize: "35px",
          color: "#ffffff",
          // fontStyle: "bold",
        })
        .setOrigin(0.5);

      let value = result.value;
      let itemValueText = null;
      if (value > 0) {
        itemValueText = `You Won: £${value}`;
      } else {
        itemValueText = `You won: ${Math.abs(value)}🎵 = £${Math.abs(
          (value * 0.01) / 100,
        )}`;
      }

      let itemValue = this.add
        .text(300, 280, itemValueText, {
          fontFamily: "RakeslyRG",
          fontSize: "40px",
          color: "#f08801",
          // fontStyle: "bold",
        })
        .setOrigin(0.5);

      let claimBtn = this.add
        .rexRoundRectangle(300, 350, 150, 60, 5)
        .setStrokeStyle(3, 0xffffff) // width, color
        .setFillStyle(0xf08801) // no fill
        .setDepth(5)
        .setInteractive({ useHandCursor: true });

      let claimBtn2 = this.add
        .text(300, 350, "Claim Prize", {
          fontFamily: "RakeslyRG",
          fontSize: "32px",
          color: "#fff",
          align: "center",
        })
        .setOrigin(0.5)
        .setDepth(6);

      claimBtn.on("pointerover", () => claimBtn.setScale(1.1));
      claimBtn.on("pointerout", () => claimBtn.setScale(1));
      claimBtn.on("pointerdown", () => {
        let finalArray = [result.value];
        this.redirectUrl2 = redirectUrl + finalArray.join(",");
        window.location.href = this.redirectUrl2;
      });

      container.add([bg, claimBtn, claimBtn2, img, itemName, itemValue]);
      container.setDepth(10);

      this.tweens.add({
        targets: container,
        alpha: 1,
        scale: 1,
        duration: 600,
        ease: "Back.easeOut",
      });
      container.setDepth(10);
    }

    this.particles = this.add.particles("spark");
    this.particles.setDepth(9);
    this.time.addEvent({
      delay: 600,
      loop: true,
      callback: () => {
        let randX = Phaser.Math.Between(100, 600);
        let randY = Phaser.Math.Between(350, 750);
        this.firework.call(this, randX, randY);
      },
    });
  }
  firework(x, y) {
    let width = 600;
    let height = 450;
    if (!this.fireworks) {
      this.fireworks = this.add.particles(0, 0, "spark", {
        angle: { min: 0, max: 360 },
        speed: { min: 130, max: 220 },
        lifespan: { min: 1000, max: 1500 },
        gravityY: 200,
        scale: { start: 0, end: 0.2 },
        blendMode: "ADD",
        emitting: false,
      });
      this.fireworks.setDepth(5);
    }

    const popupCenterX = 50 + width / 2;
    const popupCenterY = 230 + 20 + height / 2;

    if (this.fireworkTimer) {
      this.fireworkTimer.remove();
      this.fireworkTimer = null;
    }

    this.fireworkTimer = this.time.addEvent({
      delay: 450,
      loop: true,
      callback: () => {
        const rx = popupCenterX + Phaser.Math.Between(-width / 3, width / 3);
        const ry = popupCenterY + Phaser.Math.Between(-height / 3, height / 3);
        this.fireworks.explode(Phaser.Math.Between(12, 28), rx, ry);
      },
      callbackScope: this,
    });
  }

  //end

  addRestartUI() {
    this.UIBackground = this.add.image(400, 600, "bg2");
    this.yourScore = this.add
      .text(400, 220, "YOUR SCORE", {
        fontFamily: "MyLocalFont",
        fontSize: "50px",
        color: "#fff",
        align: "center",
        stroke: "#000",
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);
    this.scoreText = this.add
      .text(400, 350, this.score, {
        fontFamily: "MyLocalFont",
        fontSize: "80px",
        color: "#fff",
        align: "center",
        stroke: "#702300",
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.usernameInput = this.add.dom(400, 800).createElement(
      "input",
      `
      	outline: none;
      	border: none;
      	padding: 0px 30px;
      	width: 440px;
      	height: 70px;
      	font-size: 30px;
      	font-weight: bold;
      	background: #ebf4f5;
      	border-radius: 0px;
        stroke: 6px solid #d95300
      `,
    );

    this.usernameInput.node.setAttribute("placeholder", "Name");

    this.usernameInput.node.setAttribute("maxLength", "15");

    this.emailInput = this.add.dom(1200, 1080).createElement(
      "input",
      `
      	outline: none;
      	border: none;
      	padding: 0px 30px;
      	width: 450px;
      	height: 90px;
      	font-size: 30px;
      	font-weight: bold;
      	background: #ebf4f5;
      	border-radius: 20px;
      `,
    );

    this.emailInput.node.setAttribute("placeholder", "Email");

    this.emailInput.node.setAttribute("type", "email");

    this.emailInput.node.value = "asdf@gamil.com";

    this.option1 = this.add
      .image(400, 900, "addToLeaderboard")
      .setDepth(5)
      .setScrollFactor(0)
      .setAlpha(1)
      .setScale(1.1);
    this.option1.setInteractive();

    this.option1Text = this.add
      .text(400, 700, "OR", {
        fontFamily: "MyLocalFont",
        fontSize: "50px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.option2 = this.add
      .image(400, 600, "restart")
      .setDepth(5)
      .setScrollFactor(0)
      .setInteractive();

    this.option1.on("pointerdown", () => {
      this.tweens.add({
        targets: [this.option1],
        scale: 1,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: [this.option1],
            scale: 1.1,
            duration: 100,

            onComplete: () => {
              if (this.validateUsername(this.usernameInput.node.value)) {
                this.socket.emit(
                  "scoreUpdate",
                  {
                    username: this.usernameInput.node.value,
                    email: this.emailInput.node.value,
                    score: this.score,
                    remember: this.remember,
                    news: this.news,
                    newUser: true,
                  },
                  (data) => {
                    if (this.remember) {
                      this.username = data.username;
                      this.email = data.email;
                      localStorage.setItem(
                        "axa-bird-game-username",
                        this.username,
                      );
                      localStorage.setItem("axa-bird-game-email", this.email);
                      localStorage.setItem("axa-bird-game-news", this.news);
                      localStorage.setItem(
                        "axa-bird-game-remember",
                        this.remember,
                      );
                    }

                    if (data.unlocked) {
                      this.unlocked = data.unlocked;
                      this.screen = "unlocked";
                      this.scene.restart();
                    } else {
                      this.screen = "leaderboard";
                      this.scene.restart();
                    }
                  },
                );
              } else {
                this.notify(1);
              }
            },
          });
        },
      });
    });

    this.option2.on("pointerdown", () => {
      this.tweens.add({
        targets: [this.option2],
        scale: 0.85,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: [this.option2],
            scale: 1,
            duration: 100,

            onComplete: () => {
              this.elements = [
                this.UIBackground,
                this.yourScore,
                this.scoreText,
                this.option1,
                this.option1Text,
                this.option2,
                this.usernameInput,
                this.emailInput,
                this.termsText,
              ];

              this.elements.forEach((element) => {
                element.destroy();
              });

              this.startGame();
            },
          });
        },
      });
    });

    this.termsText = this.add
      .text(
        400,
        1170,
        "Developed by Md Mahabub. By playing this game you accept these Terms & policies.",
        {
          fontFamily: "RakeslyRG",
          fontSize: "20px",
          color: "#000",
          align: "center",
        },
      )
      .setOrigin(0.5)
      .setInteractive({ cursor: "pointer" });
    this.termsText.on("pointerup", () => {
      const url = "https://www.proviva.se";
      window.open(url, "_blank");
    });
  }
  addReplayUI() {
    this.background = this.add
      .image(400, 600, "UIBackground")
      .setScale(1)
      .setScrollFactor(0)
      .setDepth(0);

    this.homeIcon = this.add
      .image(740, 55, "home")
      .setScale(0.5)
      .setInteractive();

    this.homeIcon.on("pointerdown", () => {
      this.tweens.add({
        targets: this.homeIcon,
        scale: 0.4,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.homeIcon,
            scale: 0.5,
            duration: 100,

            onComplete: () => {
              this.screen = "home";

              this.scene.restart();
            },
          });
        },
      });
    });

    this.scoreTitle = this.add
      .text(
        400,
        170,
        this.score > this.tempHighScore ? "New highscore" : "Your score",
        {
          fontFamily: "RakeslyRG",
          fontSize: "40px",
          color: "#000",
          align: "center",
          stroke: "#000",
          strokeThickness: 1,
        },
      )
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.scoreBox = this.add
      .rexRoundRectangle(400, 250, 300, 70, 20, 0x4e316e)
      .setDepth(10)
      .setScrollFactor(0);

    this.scoreImage = this.add
      .image(265, 250, "star")
      .setDepth(Infinity)
      .setScrollFactor(0)
      .setScale(0.9);

    this.scoreText = this.add
      .text(400, 250, this.score, {
        fontFamily: "RakeslyRG",
        fontSize: "40px",
        color: "#fff",
        align: "center",
        stroke: "#fff",
        strokeThickness: 1,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.playButton = this.add
      .image(400, 600, "play")
      .setScale(1.3)
      .setInteractive();

    this.playTitle = this.add
      .text(400, 850, "Play again", {
        fontFamily: "RakeslyRG",
        fontSize: "40px",
        color: "#000",
        align: "center",
        stroke: "#000",
        strokeThickness: 1,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.playButton.on("pointerdown", () => {
      this.tweens.add({
        targets: this.playButton,
        scale: 1.1,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.playButton,
            scale: 1.3,
            duration: 100,

            onComplete: () => {
              this.elements = [
                this.background,
                this.homeIcon,
                this.scoreTitle,
                this.scoreBox,
                this.scoreImage,
                this.scoreText,
                this.playButton,
                this.playTitle,
              ];

              this.elements.forEach((element) => {
                element.destroy();
              });

              this.startGame();
            },
          });
        },
      });
    });
  }
  addLeaderboardUI(data) {
    this.background = this.add
      .image(400, 600, "UIBackground")
      .setScale(1)
      .setScrollFactor(0)
      .setDepth(0)
      .setAlpha(0.8);

    if (this.remember) {
      this.userIcon = this.add
        .image(650, 55, "userIcon")
        .setScale(0.5)
        .setInteractive()
        .setScrollFactor(0)
        .setDepth(Infinity);

      this.userIcon.on("pointerdown", () => {
        this.tweens.add({
          targets: this.userIcon,
          scale: 0.4,
          duration: 100,

          onComplete: () => {
            this.tweens.add({
              targets: this.userIcon,
              scale: 0.5,
              duration: 100,

              onComplete: () => {
                this.userIcon.destroy();

                this.notify(4);

                this.username = null;

                this.email = null;

                this.remember = false;

                localStorage.removeItem("axa-bird-game-remember");

                localStorage.removeItem("axa-bird-game-username");

                localStorage.removeItem("axa-bird-game-email");
              },
            });
          },
        });
      });
    }

    this.homeIcon = this.add
      .image(740, 55, "home")
      .setScale(0.4)
      .setInteractive();

    this.homeIcon.on("pointerdown", () => {
      this.tweens.add({
        targets: this.homeIcon,
        scale: 0.5,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.homeIcon,
            scale: 0.4,
            duration: 100,

            onComplete: () => {
              this.screen = "home";

              this.scene.restart();
            },
          });
        },
      });
    });

    this.leaderboardImage = this.add.image(400, 170, "leaderboardIcon");

    this.leaderboardTitle = this.add
      .text(400, 310, "Leaderboard", {
        fontFamily: "RakeslyRG",
        fontSize: "50px",
        color: "#fff",
        align: "center",
        stroke: "#fff",
        strokeThickness: 2,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.scores = Object.entries(data)
      .map((score) => {
        return score[1];
      })
      .sort((a, b) => b.score - a.score);

    this.players = this.add.dom(400, 375, "div");

    this.players.node.style = `
      	margin: 0px 0px 0px -300px;
      	padding: 0px 20px 0px 0px;
      	width: 600px;
      	height: 770px;
      	display: flex;
      	flex-direction: column;
      	align-items: center;
      	justify-content: center;
      	overflow-y: auto;
      `;

    this.players.node.innerHTML = ``;

    this.scores.forEach((user, index) => {
      this.players.node.innerHTML += `
      		<div class="scoreBox">
      			<div class="scoreImageBox">
      				${
                index < 3
                  ? `<img class="scoreImage" src="assets/positions/${
                      index + 1
                    }.png"/>`
                  : `<div class="scoreText"> ${index + 1}. </div>`
              }
      			</div>

      			<div class="${
              user.username === this.username ? "scoreTitlePlus" : "scoreTitle"
            }">
      				${user.username}
      			</div>

      			<div class="${
              user.username === this.username ? "scoreValuePlus" : "scoreValue"
            }">
      				${user.score}
      			</div>
      		</div>
      	`;
    });
  }
  addCodesUI() {
    this.background = this.add
      .image(400, 600, "UIBackground")
      .setScale(1)
      .setScrollFactor(0)
      .setDepth(0);

    this.homeIcon = this.add
      .image(740, 55, "home")
      .setScale(0.4)
      .setInteractive();

    this.homeIcon.on("pointerdown", () => {
      this.tweens.add({
        targets: this.homeIcon,
        scale: 0.5,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.homeIcon,
            scale: 0.4,
            duration: 100,

            onComplete: () => {
              this.screen = "home";

              this.scene.restart();
            },
          });
        },
      });
    });

    this.unlockedImage = this.add.image(400, 170, "unlockedIcon");

    this.unlockedTitle = this.add
      .text(400, 310, "Unlocked codes", {
        fontFamily: "RakeslyRG",
        fontSize: "45px",
        color: "#000",
        align: "center",
        stroke: "#000",
        strokeThickness: 1,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.codes.forEach((code, index) => {
      const y = 450 + index * 110;

      const codeBox = this.add
        .rexRoundRectangle(400, y, 520, 100, 20, 0xffffff)
        .setDepth(5)
        .setScrollFactor(0);

      const scoreImage = this.add
        .image(192, y, "star")
        .setDepth(Infinity)
        .setScrollFactor(0)
        .setScale(0.7);

      const scoreText = this.add
        .text(300, y, `${code.points} points`, {
          fontFamily: "RakeslyRG",
          fontSize: "32px",
          color: "#000",
          align: "center",
        })
        .setOrigin(0.5)
        .setDepth(6);

      const codeText = this.add
        .text(515, y, code.code, {
          fontFamily: "RakeslyRG",
          fontSize: "32px",
          color: "#000",
          align: "center",
        })
        .setOrigin(0.5)
        .setDepth(6);

      const codeCopy = this.add
        .image(610, y - 3, "copyIcon")
        .setDepth(Infinity)
        .setScrollFactor(0)
        .setScale(0.1)
        .setInteractive();

      codeCopy.on("pointerdown", () => {
        this.tweens.add({
          targets: codeCopy,
          scale: 0.08,
          duration: 100,

          onComplete: () => {
            this.tweens.add({
              targets: codeCopy,
              scale: 0.1,
              duration: 100,

              onComplete: () => {
                navigator.clipboard.writeText(code.code);

                this.notify(5);
              },
            });
          },
        });
      });
    });

    this.rabbleButton = this.add
      .rexRoundRectangle(400, 1060, 420, 100, 50, 0x4e316e)
      .setDepth(5)
      .setScrollFactor(0)
      .setInteractive();

    this.rabbleButtonText = this.add
      .text(400, 1060, "Go to Rabble", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.rabbleButton.on("pointerdown", () => {
      this.tweens.add({
        targets: [this.rabbleButton, this.rabbleButtonText],
        scale: 0.85,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: [this.rabbleButton, this.rabbleButtonText],
            scale: 1,
            duration: 100,

            onComplete: () => {},
          });
        },
      });
    });
  }
  addUnlockedUI() {
    this.UIBackground = this.add.rectangle(400, 600, 800, 1200, 0xffffff);

    this.homeIcon = this.add
      .image(740, 55, "home")
      .setScale(0.5)
      .setInteractive();

    this.homeIcon.on("pointerdown", () => {
      this.tweens.add({
        targets: this.homeIcon,
        scale: 0.4,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.homeIcon,
            scale: 0.5,
            duration: 100,

            onComplete: () => {
              this.screen = "home";

              this.scene.restart();
            },
          });
        },
      });
    });

    this.scoreBox = this.add
      .rexRoundRectangle(400, 200, 300, 70, 20, 0x4e316e)
      .setDepth(10)
      .setScrollFactor(0);

    this.scoreImage = this.add
      .image(265, 200, "star")
      .setDepth(Infinity)
      .setScrollFactor(0)
      .setScale(0.9);

    this.scoreText = this.add
      .text(400, 200, this.score, {
        fontFamily: "RakeslyRG",
        fontSize: "40px",
        color: "#fff",
        align: "center",
        stroke: "#fff",
        strokeThickness: 1,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.ballImage = this.add
      .image(400, 100, "logo")
      .setScale(0.7)
      .setDepth(Infinity);

    if (!this.unlocked) {
      this.scene.restart();
      return;
    }

    this.titleText = this.add
      .text(
        400,
        340,
        `Congrats! You score over ${this.unlocked.points}\npoints and unlocked a special\ndeal in Rabble.`,
        {
          fontFamily: "RakeslyRG",
          fontSize: "40px",
          color: "#000",
          align: "center",
        },
      )
      .setOrigin(0.5);

    this.productImage = this.add.image(400, 595, "product1").setScale(1.1);

    this.productBox = this.add
      .rexRoundRectangle(400, 850, 520, 100, 20, 0xebf4f5)
      .setDepth(Infinity)
      .setScrollFactor(0);

    this.codeText = this.add
      .text(235, 850, this.unlocked.code, {
        fontFamily: "RakeslyRG",
        fontSize: "35px",
        color: "#000",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(Infinity);

    this.codeCopy = this.add
      .image(485, 850, "copyIcon")
      .setDepth(Infinity)
      .setScrollFactor(0)
      .setScale(0.1)
      .setInteractive();

    this.copyCodeText = this.add
      .text(575, 850, "Copy Code", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#bababa",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(Infinity)
      .setInteractive();

    this.codeCopy.on("pointerdown", () => {
      this.tweens.add({
        targets: this.codeCopy,
        scale: 0.08,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.codeCopy,
            scale: 0.1,
            duration: 100,

            onComplete: () => {
              navigator.clipboard.writeText(this.unlocked.code);

              this.notify(6);
            },
          });
        },
      });
    });

    this.copyCodeText.on("pointerdown", () => {
      this.tweens.add({
        targets: this.codeCopy,
        scale: 0.08,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.codeCopy,
            scale: 0.1,
            duration: 100,

            onComplete: () => {
              navigator.clipboard.writeText(this.unlocked.code);

              this.notify(6);
            },
          });
        },
      });
    });

    this.option1 = this.add
      .rexRoundRectangle(400, 975, 520, 100, 50, 0x335519)
      .setDepth(5)
      .setScrollFactor(0)
      .setInteractive();

    this.option1Text = this.add
      .text(400, 975, "Redeem code on Rabble", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.option2 = this.add
      .rexRoundRectangle(400, 1090, 520, 100, 50, 0x4e316e)
      .setDepth(5)
      .setScrollFactor(0)
      .setInteractive();

    this.option2Text = this.add
      .text(400, 1090, "Play again", {
        fontFamily: "RakeslyRG",
        fontSize: "32px",
        color: "#fff",
        align: "center",
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.option1.on("pointerdown", () => {
      this.tweens.add({
        targets: [this.option1, this.option1Text],
        scale: 0.85,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: [this.option1, this.option1Text],
            scale: 1,
            duration: 100,

            onComplete: () => {},
          });
        },
      });
    });

    this.option2.on("pointerdown", () => {
      this.tweens.add({
        targets: [this.option2, this.option2Text],
        scale: 0.85,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: [this.option2, this.option2Text],
            scale: 1,
            duration: 100,

            onComplete: () => {
              let elements = [
                this.UIBackground,
                this.scoreText,
                this.yourScore,
                this.option1,
                this.option1Text,
                this.option2,
                this.termsText,
              ];

              elements.forEach((element) => {
                if (element) {
                  element.destroy();
                }
              });

              this.startGame();
            },
          });
        },
      });
    });

    this.termsText = this.add
      .text(
        400,
        1170,
        "Developed by Md. Mahabub. By playing this game you accept these Terms & policies.",
        {
          fontFamily: "RakeslyRG",
          fontSize: "20px",
          color: "#000",
          align: "center",
        },
      )
      .setOrigin(0.5)
      .setInteractive({ cursor: "pointer" });
    this.termsText.on("pointerup", () => {
      const url = "https://www.proviva.se";
      window.open(url, "_blank");
    });
  }
  addInfoUI() {
    this.UIBackground = this.add.rectangle(350, 600, 800, 1200, 0xffffff);

    this.homeIcon = this.add
      .image(640, 55, "home")
      .setScale(0.4)
      .setInteractive();

    this.homeIcon.on("pointerdown", () => {
      this.tweens.add({
        targets: this.homeIcon,
        scale: 0.4,
        duration: 100,

        onComplete: () => {
          this.tweens.add({
            targets: this.homeIcon,
            scale: 0.5,
            duration: 100,

            onComplete: () => {
              this.screen = "home";

              this.scene.restart();
            },
          });
        },
      });
    });

    this.infoImage = this.add.image(350, 170, "info").setScale();

    this.infoTitle = this.add
      .text(350, 310, "Information", {
        fontFamily: "RakeslyRG",
        fontSize: "40px",
        color: "#000",
        align: "center",
        stroke: "#000",
        strokeThickness: 1,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);

    this.infoText = this.add
      .text(
        350,
        710,
        "Desktop Controls: Use left and right arrow keys\nto control the ball.\n\nMobile Controls: Touch left and right sides of the\nscreen to control the ball.\n\nSpring: Allows you to jump higher.\n\nJetpack: Gives you flying ability for a few seconds.\n\nProducts: Collect them to win extra points\nand rewards.\n\nMonsters: AVOID! You will lost the game if you\ncollide with them.",
        {
          fontFamily: "RakeslyRG",
          fontSize: "35px",
          color: "#000",
          align: "center",
          stroke: "#000",
          strokeThickness: 0,
        },
      )
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(Infinity);
  }
  validateEmail(value) {
    const validRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    if (value.match(validRegex)) {
      return true;
    } else {
      return false;
    }
  }
  validateUsername(value) {
    // Define the regex pattern to disallow certain characters
    const pattern = /[ .$#[\]\/\x00-\x1F\x7F]/;
    // Test the input string against the pattern
    if (pattern.test(value)) {
      return false; // Invalid string (contains disallowed characters)
    }
    return true; // Valid string
  }
  startGame() {}
  addSounds() {
    this.jumpSound = this.sound.add("jump");

    this.productSound = this.sound.add("product");

    this.lostSound = this.sound.add("lost");

    this.lostSound2 = this.sound.add("lost2");

    this.hoopSound = this.sound.add("woosh");
  }
  update() {}
}

const game = new Phaser.Game({
  parent: "game",
  type: Phaser.AUTO,
  width: 700,
  height: 1250,
  border: 2,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  dom: {
    createContainer: true,
  },
  input: {
    activePointers: 3,
  },
  scene: [Game],
});

window.oncontextmenu = (event) => {
  event.preventDefault();
};

console.warn = () => {
  return false;
};
