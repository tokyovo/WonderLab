// Presses a lab's own buttons until mission 0, 1 or 2 is met.
// `lab` is { engine, config, start, wins }, with one winning input per mission.
// Pass `undefined` as `from` in a fresh lab, then whatever the last call returned.
export async function win(page, lab, mission, from) {
  const { config } = lab;
  const now = from ?? lab.start;
  const goal = lab.wins[mission];
  const tap = (id) => page.getByTestId(id).click();
  const press = async (id, times) => {
    for (let i = 0; i < times; i++) await tap(id);
  };
  const slide = async (id, start, end, step) => {
    const steps = Math.round((end - start) / step);
    await press(`${id}-${steps < 0 ? "minus" : "plus"}`, Math.abs(steps));
  };
  switch (lab.engine) {
    case "float":
      if (config.materials.length > 1) await tap(`lab-material-${goal.material}`);
      await slide("lab-size", now.cubicMetres, goal.cubicMetres, 1);
      await press(goal.cargo < now.cargo ? "lab-remove" : "lab-add", Math.abs(goal.cargo - now.cargo));
      break;
    case "launch":
      await slide("lab-engines", now.engines, goal.engines, 1);
      await slide("lab-tanks", now.tanks, goal.tanks, 1);
      await tap("lab-launch");
      await page.waitForTimeout(6400);
      break;
    case "orbit": {
      const turn = ((goal.deg - now.deg + 540) % 360) - 180;
      await press(turn < 0 ? "lab-back" : "lab-forward", Math.abs(turn) / 5);
      break;
    }
    case "waves":
      await slide("lab-rate", now.rate, goal.rate, config.rate.step);
      await slide("lab-strength", now.strength, goal.strength, 1);
      break;
    case "particles":
      await slide("lab-value", now.value, goal.value, config.control.step);
      break;
    case "mix":
      await tap("lab-reset");
      for (const item of goal.added) await tap(`lab-add-${item}`);
      break;
    case "tune":
      for (const [i, value] of goal.values.entries()) await slide(`lab-slider-${i}`, now.values[i], value, config.sliders[i].step);
      break;
    case "grow":
      await tap(`lab-place-${goal.environment}`);
      await press("lab-next", goal.round);
      break;
    case "arrange":
      await tap("lab-reset");
      for (const [i, item] of config.items.entries()) {
        await tap(`lab-card-${i}`);
        if (config.mode !== "bins") continue;
        // The corner of a basket, because its middle may hold cards already.
        const basket = page.getByTestId(`lab-spot-${item.bin}`);
        const { width } = await basket.boundingBox();
        await basket.click({ position: { x: width - 12, y: 12 } });
      }
      await tap("lab-check");
      await page.waitForTimeout(1300);
      break;
    case "scale": {
      await tap("lab-reset");
      const steps = Math.round((goal.power - config.startPower) / 0.25);
      await press(steps < 0 ? "lab-smaller" : "lab-bigger", Math.abs(steps));
      break;
    }
    default:
      throw new Error(`No moves for the ${lab.engine} engine`);
  }
  // A mission counts once the lab has settled for a moment.
  await page.waitForTimeout(1050);
  return goal;
}
