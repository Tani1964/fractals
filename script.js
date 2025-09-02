window.addEventListener("load", () => {
  const canvas = document.getElementById("canvas1");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // canvas settings
  ctx.fillStyle = "green";
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(0,0,0,0.7)";
  ctx.shadowOffsetX = 10;
  ctx.shadowOffsetY = 5;
  ctx.shadowBlur = 10;

  // effect settings
  let size =
    canvas.width < canvas.height ? canvas.width * 0.2 : canvas.height * 0.3;
  const maxLevel = 4;
  const branches = 2;

  let sides = 5;
  let scale = 0.5;
  let spread = 0.5;
  let color = "hsl(" + Math.random() * 360 + ",100%,50%)";
  let lineWidth = 10;
  let hue = Math.random() * 360;

  let targetSides = sides;
  let targetScale = scale;
  let targetSpread = spread;
  let targetLineWidth = lineWidth;
  let targetHue = hue;

  let isAnimating = false;
  const animationSpeed = 0.05;
  const threshold = 0.01;

  //   controls
  const randomizeButton = document.getElementById("randomize");
  const resetButton = document.getElementById("reset");
  const sliderSpread = document.getElementById("spread");
  const spreadLabel = document.querySelector("label[for='spread']");
  const sliderSides = document.getElementById("sides");
  const sidesLabel = document.querySelector("label[for='sides']");

  // Smooth interpolation function
  const lerp = (start, end, factor) => {
    return start + (end - start) * factor;
  };

  // Color interpolation
  const lerpColor = (currentHue, targetHue) => {
    let diff = targetHue - currentHue;
    if (Math.abs(diff) > 180) {
      if (diff > 0) {
        currentHue += 360;
      } else {
        targetHue += 360;
      }
    }
    return lerp(currentHue, targetHue, animationSpeed * 2);
  };

  const drawBranch = (level) => {
    if (level > maxLevel) return;
    // color = "hsl("+Math.random()*360+",100%,50%)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size, 0);
    ctx.stroke();
    // ctx.strokeStyle = color;

    for (let i = 0; i < branches; i++) {
      ctx.save();
      ctx.translate(size - (size / branches) * i, 0);
      ctx.scale(scale, scale);

      ctx.save();
      ctx.rotate(spread);
      drawBranch(level + 1);
      ctx.restore();

      ctx.save();
      ctx.rotate(-spread);
      drawBranch(level + 1);
      ctx.restore();

      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, size, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawFractal = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.translate(canvas.width / 2, canvas.height / 2);

    for (let i = 0; i < sides; i++) {
      ctx.rotate((Math.PI * 2) / sides);
      drawBranch(0);
    }

    ctx.restore();
    randomizeButton.style.backgroundColor = color;
  };

  // Animation loop
  const animate = () => {
    let needsUpdate = false;

    // Interpolate values
    if (Math.abs(sides - targetSides) > threshold) {
      sides = lerp(sides, targetSides, animationSpeed);
      needsUpdate = true;
    }

    if (Math.abs(scale - targetScale) > threshold) {
      scale = lerp(scale, targetScale, animationSpeed);
      needsUpdate = true;
    }

    if (Math.abs(spread - targetSpread) > threshold) {
      spread = lerp(spread, targetSpread, animationSpeed);
      needsUpdate = true;
    }

    if (Math.abs(lineWidth - targetLineWidth) > threshold) {
      lineWidth = lerp(lineWidth, targetLineWidth, animationSpeed);
      needsUpdate = true;
    }

    if (Math.abs(hue - targetHue) > threshold) {
      hue = lerpColor(hue, targetHue);
      color = `hsl(${hue % 360}, 100%, 50%)`;
      needsUpdate = true;
    }

    if (needsUpdate) {
      drawFractal();
      updateSliderDisplay();
      isAnimating = true;
      requestAnimationFrame(animate);
    } else {
      isAnimating = false;
    }
  };

  const startAnimation = () => {
    if (!isAnimating) {
      animate();
    }
  };

  const randomizeFractal = () => {
    targetSides = Math.floor(Math.random() * 20 + 2);
    targetScale = Math.random() * 0.2 + 0.4;
    targetSpread = Math.random() * 2.9 - 0.1;
    targetHue = Math.random() * 360;
    targetLineWidth = Math.random() * 40 + 10;

    updateSliderValues();
    startAnimation();
  };

  const updateSliderDisplay = () => {
    spreadLabel.innerText = "Spread: " + Number(spread).toFixed(1);
    sidesLabel.innerText = "Sides: " + Math.round(sides);
  };

  const updateSliderValues = () => {
    sliderSpread.value = targetSpread;
    sliderSides.value = targetSides;
  };

  const resetSliders = () => {
    targetScale = 0.5;
    targetSpread = 1;
    targetSides = 10;
    targetHue = 45;
    targetLineWidth = 15;

    updateSliderValues();
    startAnimation();
  };

  drawFractal();
  updateSliderDisplay();

  randomizeButton.addEventListener("click", () => {
    randomizeFractal();
    updateSlider();
  });

  resetButton.addEventListener("click", () => {
    resetSliders();
  });

  sliderSpread.addEventListener("change", (e) => {
    targetSpread = parseFloat(e.target.value);
    startAnimation();
  });

  sliderSides.addEventListener("input", (e) => {
    targetSides = parseInt(e.target.value);
    startAnimation();
  });

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    size =
      canvas.width < canvas.height ? canvas.width * 0.3 : canvas.height * 0.2;

    ctx.shadowColor = "rgba(0,0,0,0.7)";
    ctx.shadowOffsetX = 10;
    ctx.shadowOffsetY = 5;
    ctx.shadowBlur = 10;

    drawFractal();
  });
});
