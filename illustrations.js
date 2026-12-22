// Eigene Vektorbilder mit gemeinsamer Kontur für Materialkarten und Dashboard.
function schoolPicture(name) {
    const red = "#ff766a", yellow = "#ffce55", blue = "#66bcf5", green = "#65d6ac";
    const rect = (x, y, w, h, fill, r = 3) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
    const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
    const path = (d, fill = "none") => `<path d="${d}" fill="${fill}"/>`;
    const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join("");
    const colors = [red, yellow, green, blue, "#ba9af6", "#f79ec8"];
    const apple = path("M32 29C13 15 3 39 15 52Q24 62 32 56Q46 64 53 48C62 27 44 17 32 29Z", red)
        + path("M32 29Q31 18 24 13M32 22Q35 6 50 9Q47 23 32 22", green);
    const pictures = {
        Schere: () => path("M19 41L45 5Q52 10 26 45ZM45 41L19 5Q12 10 38 45Z", "#dce6f4")
            + dot(32, 30, 3, yellow) + repeat(2, i => dot(18+i*28, 48, 11, red) + dot(18+i*28, 48, 5, "white")),
        Kleber: () => rect(19, 17, 26, 42, yellow) + rect(17, 5, 30, 16, blue)
            + rect(18, 28, 28, 22, "white") + path("M32 31Q20 46 32 47Q44 46 32 31", blue),
        Tonpapier: () => repeat(3, i => `<g transform="rotate(${i*16-16} 32 51)">${rect(16, 10, 32, 45, colors[i])}</g>`),
        Laminierfolien: () => rect(8, 6, 39, 47, "#c2edf9") + rect(16, 11, 39, 47, "#effcffbb")
            + path("M21 30L34 17M21 39L42 18M38 52L49 41"),
        Arbeitsblätter: () => rect(7, 5, 40, 48, blue) + rect(15, 11, 40, 48, "white")
            + repeat(3, i => rect(20, 19+i*13, 6, 6, yellow) + path(`M31 ${22+i*13}h17`)),
        Lesebuch: () => path("M4 13Q18 7 32 16Q46 7 60 13V54Q45 50 32 58Q18 50 4 54Z", green)
            + path("M7 9Q20 5 32 13Q44 5 57 9V49Q43 45 32 53Q20 45 7 49ZM32 13V53", "white")
            + repeat(3, i => path(`M12 ${18+i*9}q7 -2 14 2M38 ${20+i*9}q7 -4 14 -2`)),
        Silbenkarten: () => rect(3, 8, 36, 25, red) + rect(25, 32, 36, 25, blue)
            + '<text font-size="17" stroke="none" fill="#24354b"><tspan x="9" y="26">Ma</tspan><tspan x="29" y="50">ma</tspan></text>',
        Bildkarten: () => rect(6, 5, 42, 44, yellow) + rect(14, 14, 44, 44, "white")
            + path("M18 51L30 30L40 42L47 36L54 51Z", green) + dot(45, 25, 5, yellow),
        Würfel: () => rect(7, 7, 50, 50, red, 10) + [[19,19],[45,19],[32,32],[19,45],[45,45]]
            .map(([x,y]) => dot(x,y,4,"white")).join(""),
        Lineal: () => '<g transform="rotate(-40 32 32)">' + rect(2, 21, 60, 22, yellow)
            + repeat(11, i => path(`M${7+i*5} 21v${i%5 ? 6 : 12}`)) + "</g>",
        Rechenrahmen: () => rect(4, 8, 56, 48, yellow) + rect(9, 13, 46, 38, "white")
            + repeat(3, i => path(`M9 ${20+i*12}h46`) + repeat(5, j => dot(14+j*8+(j>i?4:0),20+i*12,4,j<3?red:blue))),
        Zwanzigerfeld: () => rect(2, 7, 60, 50, "white") + repeat(20, i =>
            dot(10+i%5*11, 15+Math.floor(i/5)*11, 4, i<5 ? red : i<8 ? blue : "white")),
        Filzstifte: () => repeat(4, i => rect(7+i*13, 11+i%2*5, 10, 44, colors[i])
            + rect(7+i*13, 6+i%2*5, 10, 16, colors[i]) + path(`M${10+i*13} ${10+i%2*5}v6`)),
        Wasserfarben: () => rect(4, 10, 56, 44, "white") + repeat(6, i => dot(16+i%3*16, i<3?23:41, 7, colors[i])),
        Pinsel: () => path("M10 58Q4 54 34 24L41 31Q13 61 10 58", yellow)
            + path("M31 27L39 18L48 27L39 35Z", "#c5d5e6") + path("M39 18Q41 6 58 4Q51 11 54 19Q55 27 48 27Z", blue),
        Malkittel: () => path("M21 7Q32 21 43 7L59 19L52 33L46 29V57H18V29L12 33L5 19Z", blue)
            + rect(24, 35, 16, 13, yellow) + dot(37, 24, 5, red),
        Pause: () => dot(32,32,27,yellow) + path("M6 38Q30 46 45 9M24 6Q22 36 56 44M10 16Q24 21 32 39Q38 50 33 59", red),
        Frühstück: () => apple,
        Weihnachtsferien: () => rect(27, 49, 10, 12, "#bc7546", 1)
            + path("M32 10L17 29H23L11 42H18L6 55H58L46 42H53L41 29H47Z", "#49ba88")
            + path("M32 2L35 8L42 9L37 14L38 20L32 17L26 20L27 14L22 9L29 8Z", yellow)
            + dot(29, 27, 3, red) + dot(39, 34, 3, yellow) + dot(23, 38, 3, blue)
            + dot(31, 47, 3, yellow) + dot(45, 49, 3, red) + dot(17, 49, 3, red),
        Schulschluss: () => path("M22 18V12Q32 1 42 12V18", yellow) + rect(11, 14, 42, 44, blue, 12)
            + rect(16, 34, 32, 19, yellow, 6) + path("M17 41H47M41 41V46") + dot(32,24,5,red)
    };
    return `<svg viewBox="0 0 64 64" aria-hidden="true" stroke="#24354b" stroke-width="2"
        stroke-linejoin="round" stroke-linecap="round">${pictures[name]()}</svg>`;
}
