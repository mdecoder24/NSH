export const themeKey = "theme";
export const themeEvent = "themechange";

/** Runs before first paint so a saved dark theme never flashes white (D-025). */
export const themeScript = `try{if(localStorage.getItem("${themeKey}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
