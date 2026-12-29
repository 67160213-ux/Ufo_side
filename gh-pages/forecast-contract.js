(function (root) {
  function isValidForecast(forecast) {
    try {
      if (!forecast || typeof forecast !== 'object' || forecast.year !== 2026 || !Array.isArray(forecast.months) || forecast.months.length !== 12) return false;
      const nonnegativeNumber = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
      const nonnegativeInteger = value => Number.isInteger(value) && value >= 0;
      if (!nonnegativeNumber(forecast.previousDecemberExpected) || !nonnegativeInteger(forecast.previousDecember) || Math.abs(forecast.previousDecemberExpected - forecast.previousDecember) > 0.5) return false;
      const months = new Set();
      for (const month of forecast.months) {
        if (!month || !Number.isInteger(month.month) || month.month < 1 || month.month > 12 || months.has(month.month)) return false;
        months.add(month.month);
        if (!nonnegativeInteger(month.count) || !nonnegativeNumber(month.expectedCount) || Math.abs(month.expectedCount - month.count) > 0.5 || !nonnegativeInteger(month.low) || !nonnegativeInteger(month.high) || month.low > month.count || month.count > month.high || !Number.isInteger(month.score) || month.score < 0 || month.score > 100) return false;
        if (!Array.isArray(month.days) || month.days.length !== 28) return false;
        const days = new Set();
        let dailyTotal = 0;
        for (const day of month.days) {
          if (!day || !Number.isInteger(day.day) || day.day < 1 || day.day > 28 || days.has(day.day) || !nonnegativeInteger(day.count) || !['LOW', 'MEDIUM', 'HIGH'].includes(day.risk)) return false;
          const expectedRisk = day.count * 28 < month.count ? 'LOW' : day.count * 28 > month.count ? 'HIGH' : 'MEDIUM';
          if (day.risk !== expectedRisk) return false;
          days.add(day.day);
          dailyTotal += day.count;
        }
        if (days.size !== 28 || dailyTotal !== month.count) return false;
        if (!nonnegativeInteger(month.historicalShapeSampleSize) || !Array.isArray(month.historicalShapes)) return false;
        if (month.historicalShapeSampleSize === 0) {
          if (month.historicalShapes.length !== 0) return false;
        } else {
          if (month.historicalShapes.length !== 5) return false;
          const shapes = new Set();
          let shapeTotal = 0;
          let percentTotal = 0;
          let previousCount = Infinity;
          for (const shape of month.historicalShapes) {
            if (!shape || !['orb', 'triangle', 'disc', 'unknown', 'cylinder'].includes(shape.shape) || shapes.has(shape.shape) || !nonnegativeInteger(shape.count) || !nonnegativeNumber(shape.percent) || shape.percent > 100 || shape.count > previousCount || Math.abs(shape.percent - 100 * shape.count / month.historicalShapeSampleSize) > 0.050000001) return false;
            shapes.add(shape.shape);
            shapeTotal += shape.count;
            percentTotal += shape.percent;
            previousCount = shape.count;
          }
          if (shapes.size !== 5 || shapeTotal !== month.historicalShapeSampleSize || Math.abs(percentTotal - 100) > 0.6) return false;
        }
      }
      return months.size === 12 && forecast.months.every(month => month.expectedCount === forecast.months[0].expectedCount);
    } catch {
      return false;
    }
  }

  if (typeof module === 'object' && module.exports) module.exports = isValidForecast;
  else if (root) root.isValidUfoForecast = isValidForecast;
})(typeof window === 'undefined' ? null : window);
