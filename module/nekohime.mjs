/**
 * If eslint yells at you because of a "missing" Foundry global, add it to `FOUNDRY_GLOBALS`
 * in `eslint.config.mjs`.
 */
foundry.helpers.Hooks.once("init", () => {
  console.log(
    "HELLO WORLD AND WELCOME TO NEKOHIME'S BBEST AND MOST PERFECTEST VTT MODULE YOU'VE EVER MET",
  );
});
