class DigitDrawer {
  constructor() {
      this.canvas = document.getElementById('drawingCanvas');
      this.ctx = this.canvas.getContext('2d');
      this.debugCanvas = document.getElementById('drawingCanvasDebug');
      this.debugCtx = this.debugCanvas.getContext('2d');
      this.isDrawing = false;
      this.lastX = 0;
      this.lastY = 0;

      // Размер сетки для 128x128
      this.gridSize = 8; // 8x8 сетка (64 входа)
      this.cellSize = this.canvas.width / this.gridSize;// 16px на клетку

      this.init();
  }

  init() {
      // Настройка canvas
      this.ctx.strokeStyle = '#000';
      this.ctx.lineWidth = 8;
      this.ctx.lineCap = 'round';
      this.ctx.lineJoin = 'round';

      this.ctx.fillStyle = '#ffffff';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      this.debugCtx.fillStyle = '#ffffff';
      this.debugCtx.fillRect(0, 0, this.debugCanvas.width, this.debugCanvas.height);

      // Обработчики событий мыши
      this.canvas.addEventListener('mousedown', this.startDrawing.bind(this));
      this.canvas.addEventListener('mousemove', this.draw.bind(this));
      this.canvas.addEventListener('mouseup', this.stopDrawing.bind(this));
      this.canvas.addEventListener('mouseout', this.stopDrawing.bind(this));

      // Обработчики событий касания (для мобильных)
      this.canvas.addEventListener('touchstart', this.handleTouch.bind(this));
      this.canvas.addEventListener('touchmove', this.handleTouch.bind(this));
      this.canvas.addEventListener('touchend', this.stopDrawing.bind(this));
  }

  startDrawing(e) {
      this.isDrawing = true;
      const pos = this.getMousePos(e);
      this.lastX = pos.x;
      this.lastY = pos.y;
  }

  draw(e) {
      if (!this.isDrawing) return;
      e.preventDefault();

      const pos = this.getMousePos(e);
      this.ctx.beginPath();
      this.ctx.moveTo(this.lastX, this.lastY);
      this.ctx.lineTo(pos.x, pos.y);
      this.ctx.stroke();

      this.lastX = pos.x;
      this.lastY = pos.y;
  }

  stopDrawing() {
      this.isDrawing = false;
  }

  getMousePos(e) {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      return {
          x: clientX - rect.left,
          y: clientY - rect.top
      };
  }

  handleTouch(e) {
      e.preventDefault();
      const touch = e.type === 'touchstart' ? this.startDrawing.bind(this) : this.draw.bind(this);
      touch(e);
  }

  clearCanvas() {
    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.debugCtx.fillStyle = '#ffffff';
    this.debugCtx.fillRect(0, 0, this.debugCanvas.width, this.debugCanvas.height);

    this.hideResult();
    this.resetPredictionScale();
  }

  resetPredictionScale() {
    // Сбрасываем все значения шкалы к 0
    for (let i = 0; i < 10; i++) {
      const scaleFill = document.getElementById(`scale-${i}`);
      const scaleValue = document.getElementById(`value-${i}`);
      scaleFill.style.width = '0%';
      scaleValue.textContent = '0.00';
    }
  }

  updatePredictionScale(outputs) {
    // Обновляем шкалу предсказаний
    for (let i = 0; i < outputs.length; i++) {
      const value = outputs[i];
      const percentage = value * 100;
      const scaleFill = document.getElementById(`scale-${i}`);
      const scaleValue = document.getElementById(`value-${i}`);
      scaleFill.style.width = `${percentage}%`;
      scaleValue.textContent = value.toFixed(3);
    }
  }

  getPixelData() {
    // 1. Создаем временный canvas 28x28
    const tmpCanvas = document.createElement('canvas');
    tmpCanvas.width = 28;
    tmpCanvas.height = 28;
    const tmpCtx = tmpCanvas.getContext('2d');

    // 2. Копируем изображение с большого canvas на маленький с downscale
    tmpCtx.drawImage(this.canvas, 0, 0, 28, 28);

    // 3. Получаем пиксели с уменьшенного canvas
    const imageData = tmpCtx.getImageData(0, 0, 28, 28);
    const pixels = imageData.data;

     // 4. Находим границы цифры
     const bounds = this.findDigitBounds(pixels, 28, 28);

     // 5. Центрируем и нормализуем
     const normalizedPixels = this.centerAndNormalize(pixels, 28, 28, bounds);

    const grid = [];

    // 4. Преобразуем пиксели в массив (0 - белый, 1 - черный)
    for (let i = 0; i < normalizedPixels.length; i += 4) {
        // MNIST: 0 - черный, 255 - белый, инвертируем если нужно
        // Здесь 0 - белый, 1 - черный
        const avg = (normalizedPixels[i] + normalizedPixels[i+1] + normalizedPixels[i+2]) / 3;
        // grid.push(avg < 128 ? 1 : 0); // или grid.push(1 - avg / 255) для float
        grid.push(1 - avg / 255);
    }

    // Для отладки:
    console.log('Downscaled grid size:', grid.length); // должно быть 784
    console.log('Grid data:', grid);

    return grid.map((v) => 1 - v);
  }

  debugVisualization(pixelData) {
    // Создаем отладочное изображение

    this.debugCanvas.width = 28;
    this.debugCanvas.height = 28;

    this.debugCtx.fillStyle = '#ffffff';
    this.debugCtx.fillRect(0, 0, this.debugCanvas.width, this.debugCanvas.height);

    for (let y = 0; y < 28; y++) {
      for (let x = 0; x < 28; x++) {
        const idx = y * 28 + x;
        const value = pixelData[idx];
        const color = Math.floor(value * 255);
        this.debugCtx.fillStyle = `rgb(${color},${color},${color})`;
        this.debugCtx.fillRect(x, y, 1, 1);
      }
    }

    // Увеличиваем для просмотра
    this.debugCanvas.style.width = '128px';
    this.debugCanvas.style.height = '128px';

  }

  findDigitBounds(pixels, width, height) {
    let minX = width, minY = height, maxX = 0, maxY = 0;
    let found = false;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const avg = (pixels[idx] + pixels[idx + 1] + pixels[idx + 2]) / 3;

        // Если пиксель темный (не белый)
        if (avg < 255) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
          found = true;
        }
      }
    }

    if (!found) {
      // Если ничего не найдено, используем центр
      return { minX: width/4, minY: height/4, maxX: width*3/4, maxY: height*3/4 };
    }

    return { minX, minY, maxX, maxY };
  }

  centerAndNormalize(pixels, width, height, bounds) {
    const digitWidth = bounds.maxX - bounds.minX;
    const digitHeight = bounds.maxY - bounds.minY;

    // Создаем новый canvas для центрирования
    const centeredCanvas = document.createElement('canvas');
    centeredCanvas.width = width;
    centeredCanvas.height = height;
    const centeredCtx = centeredCanvas.getContext('2d');

    // Создаем временный canvas с исходными данными
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = width;
    tempCanvas.height = height;
    const tempCtx = tempCanvas.getContext('2d');
    const tempImageData = new ImageData(new Uint8ClampedArray(pixels), width, height);
    tempCtx.putImageData(tempImageData, 0, 0);

    // Вычисляем масштаб для нормализации размера
    const maxSize = Math.max(digitWidth, digitHeight);
    const scale = Math.min(20 / maxSize, 1.5); // Максимальный размер 20px, но не увеличиваем больше 1.5x

    // Вычисляем позицию для центрирования
    const scaledWidth = digitWidth * scale;
    const scaledHeight = digitHeight * scale;
    const centerX = (width - scaledWidth) / 2;
    const centerY = (height - scaledHeight) / 2;

    // Очищаем canvas
    centeredCtx.fillStyle = '#ffffff';
    centeredCtx.fillRect(0, 0, width, height);

    // Рисуем центрированную и масштабированную цифру
    centeredCtx.drawImage(
      tempCanvas,
      bounds.minX, bounds.minY, digitWidth, digitHeight,
      centerX, centerY, scaledWidth, scaledHeight
    );

    // Получаем обработанные пиксели
    return centeredCtx.getImageData(0, 0, width, height).data;
  }

  showResult(message, isSuccess = true) {
      const resultDiv = document.getElementById('result');
      resultDiv.textContent = message;
      resultDiv.className = 'result ' + (isSuccess ? 'success' : 'error');
      resultDiv.style.display = 'block';
  }

  hideResult() {
      document.getElementById('result').style.display = 'none';
  }

  async saveDigit(num) {
      const pixelData = this.getPixelData();

      try {
          const response = await fetch('/save', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                  pixels: pixelData,
                  num,
              })
          });

          if (response.ok) {
              this.showResult('✅ Цифра успешно сохранена на сервере!');
          } else {
              this.showResult('❌ Ошибка при сохранении цифры', false);
          }
      } catch (error) {
          this.showResult('❌ Ошибка сети: ' + error.message, false);
      }
  }

  async predictDigit() {
      const pixelData = this.getPixelData();

      this.debugVisualization(pixelData)

      try {
          const response = await fetch('/predict', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                  pixels: pixelData
              })
          });

          if (response.ok) {
              const result = await response.json();
              // Обновляем шкалу предсказаний
              this.updatePredictionScale(result.outputs);
          } else {
              this.showResult('❌ Ошибка при распознавании', false);
          }
      } catch (error) {
          this.showResult('❌ Ошибка сети: ' + error.message, false);
      }
  }
}

// Глобальные функции для кнопок
let digitDrawer;

function clearCanvas() {
  digitDrawer.clearCanvas();
}

function saveDigit() {
  const num = document.getElementById('num').value

  if (num === '' || isNaN(Number(num)) || Number(num) < 0 || Number(num) > 9) {
    digitDrawer.showResult('❌ Введите цифру от 0 до 9', false);
    return
  }

  digitDrawer.saveDigit(Number(num));
}

function predictDigit() {
  digitDrawer.predictDigit();
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  digitDrawer = new DigitDrawer();
});