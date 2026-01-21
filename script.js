const elements = [
  { number: 1, symbol: "H", name: "Hydrogène", mass: 1.008, column: 1, family: "Non-métal" },
  { number: 2, symbol: "He", name: "Hélium", mass: 4.0026, column: 18, family: "Gaz-noble" },
  { number: 3, symbol: "Li", name: "Lithium", mass: 6.94, column: 1, family: "Alcalin" },
  { number: 4, symbol: "Be", name: "Béryllium", mass: 9.0122, column: 2, family: "Alcalino-terreux" },
  { number: 5, symbol: "B", name: "Bore", mass: 10.81, column: 13, family: "Métalloïde" },
  { number: 6, symbol: "C", name: "Carbone", mass: 12.011, column: 14, family: "Non-métal" },
  { number: 7, symbol: "N", name: "Azote", mass: 14.007, column: 15, family: "Non-métal" },
  { number: 8, symbol: "O", name: "Oxygène", mass: 15.999, column: 16, family: "Non-métal" },
  { number: 9, symbol: "F", name: "Fluor", mass: 18.998, column: 17, family: "Non-métal" },
  { number: 10, symbol: "Ne", name: "Néon", mass: 20.180, column: 18, family: "Gaz-noble" },
  { number: 11, symbol: "Na", name: "Sodium", mass: 22.990, column: 1, family: "Alcalin" },
  { number: 12, symbol: "Mg", name: "Magnésium", mass: 24.305, column: 2, family: "Alcalino-terreux" },
  { number: 13, symbol: "Al", name: "Aluminium", mass: 26.982, column: 13, family: "Métal-pauvre" },
  { number: 14, symbol: "Si", name: "Silicium", mass: 28.085, column: 14, family: "Métalloïde" },
  { number: 15, symbol: "P", name: "Phosphore", mass: 30.974, column: 15, family: "Non-métal" },
  { number: 16, symbol: "S", name: "Soufre", mass: 32.06, column: 16, family: "Non-métal" },
  { number: 17, symbol: "Cl", name: "Chlore", mass: 35.45, column: 17, family: "Non-métal" },
  { number: 18, symbol: "Ar", name: "Argon", mass: 39.948, column: 18, family: "Gaz-noble" },
  { number: 19, symbol: "K", name: "Potassium", mass: 39.098, column: 1, family: "Alcalin" },
  { number: 20, symbol: "Ca", name: "Calcium", mass: 40.078, column: 2, family: "Alcalino-terreux" },
  { number: 21, symbol: "Sc", name: "Scandium", mass: 44.956, column: 3, family: "Métal-de-transition" },
  { number: 22, symbol: "Ti", name: "Titane", mass: 47.867, column: 4, family: "Métal-de-transition" },
  { number: 23, symbol: "V", name: "Vanadium", mass: 50.942, column: 5, family: "Métal-de-transition" },
  { number: 24, symbol: "Cr", name: "Chrome", mass: 51.996, column: 6, family: "Métal-de-transition" },
  { number: 25, symbol: "Mn", name: "Manganèse", mass: 54.938, column: 7, family: "Métal-de-transition" },
  { number: 26, symbol: "Fe", name: "Fer", mass: 55.845, column: 8, family: "Métal-de-transition" },
  { number: 27, symbol: "Co", name: "Cobalt", mass: 58.933, column: 9, family: "Métal-de-transition" },
  { number: 28, symbol: "Ni", name: "Nickel", mass: 58.693, column: 10, family: "Métal-de-transition" },
  { number: 29, symbol: "Cu", name: "Cuivre", mass: 63.546, column: 11, family: "Métal-de-transition" },
  { number: 30, symbol: "Zn", name: "Zinc", mass: 65.38, column: 12, family: "Métal-de-transition" },
  { number: 31, symbol: "Ga", name: "Gallium", mass: 69.723, column: 13, family: "Métal-pauvre" },
  { number: 32, symbol: "Ge", name: "Germanium", mass: 72.63, column: 14, family: "Métalloïde" },
  { number: 33, symbol: "As", name: "Arsenic", mass: 74.922, column: 15, family: "Métalloïde" },
  { number: 34, symbol: "Se", name: "Sélénium", mass: 78.971, column: 16, family: "Non-métal" },
  { number: 35, symbol: "Br", name: "Brome", mass: 79.904, column: 17, family: "Non-métal" },
  { number: 36, symbol: "Kr", name: "Krypton", mass: 83.798, column: 18, family: "Gaz-noble" },
  { number: 37, symbol: "Rb", name: "Rubidium", mass: 85.468, column: 1, family: "Alcalin" },
  { number: 38, symbol: "Sr", name: "Strontium", mass: 87.62, column: 2, family: "Alcalino-terreux" },
  { number: 39, symbol: "Y", name: "Yttrium", mass: 88.906, column: 3, family: "Métal-de-transition" },
  { number: 40, symbol: "Zr", name: "Zirconium", mass: 91.224, column: 4, family: "Métal-de-transition" },
  { number: 41, symbol: "Nb", name: "Niobium", mass: 92.906, column: 5, family: "Métal-de-transition" },
  { number: 42, symbol: "Mo", name: "Molybdène", mass: 95.95, column: 6, family: "Métal-de-transition" },
  { number: 43, symbol: "Tc", name: "Technétium", mass: 98, column: 7, family: "Métal-de-transition" },
  { number: 44, symbol: "Ru", name: "Ruthénium", mass: 101.07, column: 8, family: "Métal-de-transition" },
  { number: 45, symbol: "Rh", name: "Rhodium", mass: 102.91, column: 9, family: "Métal-de-transition" },
  { number: 46, symbol: "Pd", name: "Palladium", mass: 106.42, column: 10, family: "Métal-de-transition" },
  { number: 47, symbol: "Ag", name: "Argent", mass: 107.87, column: 11, family: "Métal-de-transition" },
  { number: 48, symbol: "Cd", name: "Cadmium", mass: 112.41, column: 12, family: "Métal-de-transition" },
  { number: 49, symbol: "In", name: "Indium", mass: 114.82, column: 13, family: "Métal-pauvre" },
  { number: 50, symbol: "Sn", name: "Étain", mass: 118.71, column: 14, family: "Métal-pauvre" },
  { number: 51, symbol: "Sb", name: "Antimoine", mass: 121.76, column: 15, family: "Métalloïde" },
  { number: 52, symbol: "Te", name: "Tellure", mass: 127.60, column: 16, family: "Métalloïde" },
  { number: 53, symbol: "I", name: "Iode", mass: 126.90, column: 17, family: "Non-métal" },
  { number: 54, symbol: "Xe", name: "Xénon", mass: 131.29, column: 18, family: "Gaz-noble" },
  { number: 55, symbol: "Cs", name: "Césium", mass: 132.91, column: 1, family: "Alcalin" },
  { number: 56, symbol: "Ba", name: "Baryum", mass: 137.33, column: 2, family: "Alcalino-terreux" },
  { number: 57, symbol: "La", name: "Lanthanum", mass: 138.91, column: 19, family: "Lanthanoïde" },
  { number: 58, symbol: "Ce", name: "Cérium", mass: 140.12, column: 19, family: "Lanthanoïde" },
  { number: 59, symbol: "Pr", name: "Praséodyme", mass: 140.91, column: 19, family: "Lanthanoïde" },
  { number: 60, symbol: "Nd", name: "Néodyme", mass: 144.24, column: 19, family: "Lanthanoïde" },
  { number: 61, symbol: "Pm", name: "Prométhium", mass: 145, column: 19, family: "Lanthanoïde" },
  { number: 62, symbol: "Sm", name: "Samarium", mass: 150.36, column: 19, family: "Lanthanoïde" },
  { number: 63, symbol: "Eu", name: "Europium", mass: 151.96, column: 19, family: "Lanthanoïde" },
  { number: 64, symbol: "Gd", name: "Gadolinium", mass: 157.25, column: 19, family: "Lanthanoïde" },
  { number: 65, symbol: "Tb", name: "Terbium", mass: 158.93, column: 19, family: "Lanthanoïde" },
  { number: 66, symbol: "Dy", name: "Dysprosium", mass: 162.50, column: 19, family: "Lanthanoïde" },
  { number: 67, symbol: "Ho", name: "Holmium", mass: 164.93, column: 19, family: "Lanthanoïde" },
  { number: 68, symbol: "Er", name: "Erbium", mass: 167.26, column: 19, family: "Lanthanoïde" },
  { number: 69, symbol: "Tm", name: "Thulium", mass: 168.93, column: 19, family: "Lanthanoïde" },
  { number: 70, symbol: "Yb", name: "Ytterbium", mass: 173.05, column: 19, family: "Lanthanoïde" },
  { number: 71, symbol: "Lu", name: "Lutécium", mass: 174.97, column: 19, family: "Lanthanoïde" },
  { number: 72, symbol: "Hf", name: "Hafnium", mass: 178.49, column: 4, family: "Métal-de-transition" },
  { number: 73, symbol: "Ta", name: "Tantale", mass: 180.95, column: 5, family: "Métal-de-transition" },
  { number: 74, symbol: "W", name: "Tungstène", mass: 183.84, column: 6, family: "Métal-de-transition" },
  { number: 75, symbol: "Re", name: "Rhénium", mass: 186.21, column: 7, family: "Métal-de-transition" },
  { number: 76, symbol: "Os", name: "Osmium", mass: 190.23, column: 8, family: "Métal-de-transition" },
  { number: 77, symbol: "Ir", name: "Iridium", mass: 192.22, column: 9, family: "Métal-de-transition" },
  { number: 78, symbol: "Pt", name: "Platine", mass: 195.08, column: 10, family: "Métal-de-transition" },
  { number: 79, symbol: "Au", name: "Or", mass: 196.97, column: 11, family: "Métal-de-transition" },
  { number: 80, symbol: "Hg", name: "Mercure", mass: 200.59, column: 12, family: "Métal-de-transition" },
  { number: 81, symbol: "Tl", name: "Thallium", mass: 204.38, column: 13, family: "Métal-pauvre" },
  { number: 82, symbol: "Pb", name: "Plomb", mass: 207.2, column: 14, family: "Métal-pauvre" },
  { number: 83, symbol: "Bi", name: "Bismuth", mass: 208.98, column: 15, family: "Métal-pauvre" },
  { number: 84, symbol: "Po", name: "Polonium", mass: 209, column: 16, family: "Métal-pauvre" },
  { number: 85, symbol: "At", name: "Astate", mass: 210, column: 17, family: "Métalloïde" },
  { number: 86, symbol: "Rn", name: "Radon", mass: 222, column: 18, family: "Gaz-noble" },
  { number: 87, symbol: "Fr", name: "Francium", mass: 223, column: 1, family: "Alcalin" },
  { number: 88, symbol: "Ra", name: "Radium", mass: 226, column: 2, family: "Alcalino-terreux" },
  { number: 89, symbol: "Ac", name: "Actinium", mass: 227, column: 20, family: "Actinoïde" },
  { number: 90, symbol: "Th", name: "Thorium", mass: 232.04, column: 20, family: "Actinoïde" },
  { number: 91, symbol: "Pa", name: "Protactinium", mass: 231.04, column: 20, family: "Actinoïde" },
  { number: 92, symbol: "U", name: "Uranium", mass: 238.03, column: 20, family: "Actinoïde" },
  { number: 93, symbol: "Np", name: "Neptunium", mass: 237, column: 20, family: "Actinoïde" },
  { number: 94, symbol: "Pu", name: "Plutonium", mass: 244, column: 20, family: "Actinoïde" },
  { number: 95, symbol: "Am", name: "Américium", mass: 243, column: 20, family: "Actinoïde" },
  { number: 96, symbol: "Cm", name: "Curium", mass: 247, column: 20, family: "Actinoïde" },
  { number: 97, symbol: "Bk", name: "Berkélium", mass: 247, column: 20, family: "Actinoïde" },
  { number: 98, symbol: "Cf", name: "Californium", mass: 251, column: 20, family: "Actinoïde" },
  { number: 99, symbol: "Es", name: "Einsteinium", mass: 252, column: 20, family: "Actinoïde" },
  { number: 100, symbol: "Fm", name: "Fermium", mass: 257, column: 20, family: "Actinoïde" },
  { number: 101, symbol: "Md", name: "Mendélévium", mass: 258, column: 20, family: "Actinoïde" },
  { number: 102, symbol: "No", name: "Nobélium", mass: 259, column: 20, family: "Actinoïde" },
  { number: 103, symbol: "Lr", name: "Lawrencium", mass: 266, column: 20, family: "Actinoïde" },
  { number: 104, symbol: "Rf", name: "Rutherfordium", mass: 267, column: 4, family: "Métal-de-transition" },
  { number: 105, symbol: "Db", name: "Dubnium", mass: 268, column: 5, family: "Métal-de-transition" },
  { number: 106, symbol: "Sg", name: "Seaborgium", mass: 269, column: 6, family: "Métal-de-transition" },
  { number: 107, symbol: "Bh", name: "Bohrium", mass: 270, column: 7, family: "Métal-de-transition" },
  { number: 108, symbol: "Hs", name: "Hassium", mass: 277, column: 8, family: "Métal-de-transition" },
  { number: 109, symbol: "Mt", name: "Meitnérium", mass: 278, column: 9, family: "NA" },
  { number: 110, symbol: "Ds", name: "Darmstadtium", mass: 281, column: 10, family: "NA" },
  { number: 111, symbol: "Rg", name: "Roentgenium", mass: 282, column: 11, family: "NA" },
  { number: 112, symbol: "Cn", name: "Copernicium", mass: 285, column: 12, family: "NA" },
  { number: 113, symbol: "Nh", name: "Nihonium", mass: 286, column: 13, family: "NA" },
  { number: 114, symbol: "Fl", name: "Flérovium", mass: 289, column: 14, family: "NA" },
  { number: 115, symbol: "Mc", name: "Moscovium", mass: 290, column: 15, family: "NA" },
  { number: 116, symbol: "Lv", name: "Livermorium", mass: 293, column: 16, family: "NA" },
  { number: 117, symbol: "Ts", name: "Tennessine", mass: 294, column: 17, family: "NA" },
  { number: 118, symbol: "Og", name: "Oganesson", mass: 294, column: 18, family: "NA" }
];

const col1  = document.querySelector('.first-column');
const col2  = document.querySelector('.second-column');
const col3  = document.querySelector('.third-column');
const col4  = document.querySelector('.fourth-column');
const col5  = document.querySelector('.fifth-column');
const col6  = document.querySelector('.sixth-column');
const col7  = document.querySelector('.seventh-column');
const col8  = document.querySelector('.eighth-column');
const col9  = document.querySelector('.ninth-column');
const col10 = document.querySelector('.tenth-column');
const col11 = document.querySelector('.eleventh-column');
const col12 = document.querySelector('.twelfth-column');
const col13 = document.querySelector('.thirteenth-column');
const col14 = document.querySelector('.fourteenth-column');
const col15 = document.querySelector('.fifteenth-column');
const col16 = document.querySelector('.sixteenth-column');
const col17 = document.querySelector('.seventeenth-column');
const col18 = document.querySelector('.eighteenth-column');
const col19 = document.querySelector('.nineteenth-column');
const col20 = document.querySelector('.twentieth-column');

    elements.forEach((el, i) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <p class="number">${el.number}</p>
            <p class="symbol">${el.symbol}</p>
            <p class="name">${el.name}</p>
            <p class="mass">${el.mass}</p>
        `;
        div.classList.add(i + 1)
        div.classList.add('elements')
        if (el.column === 1)  { col1.appendChild(div); div.classList.add('table1'); }
        if (el.column === 2)  { col2.appendChild(div); div.classList.add('table2'); }
        if (el.column === 3)  { col3.appendChild(div); div.classList.add('table3'); }
        if (el.column === 4)  { col4.appendChild(div); div.classList.add('table4'); }
        if (el.column === 5)  { col5.appendChild(div); div.classList.add('table5'); }
        if (el.column === 6)  { col6.appendChild(div); div.classList.add('table6'); }
        if (el.column === 7)  { col7.appendChild(div); div.classList.add('table7'); }
        if (el.column === 8)  { col8.appendChild(div); div.classList.add('table8'); }
        if (el.column === 9)  { col9.appendChild(div); div.classList.add('table9'); }
        if (el.column === 10) { col10.appendChild(div); div.classList.add('table10'); }
        if (el.column === 11) { col11.appendChild(div); div.classList.add('table11'); }
        if (el.column === 12) { col12.appendChild(div); div.classList.add('table12'); }
        if (el.column === 13) { col13.appendChild(div); div.classList.add('table13'); }
        if (el.column === 14) { col14.appendChild(div); div.classList.add('table14'); }
        if (el.column === 15) { col15.appendChild(div); div.classList.add('table15'); }
        if (el.column === 16) { col16.appendChild(div); div.classList.add('table16'); }
        if (el.column === 17) { col17.appendChild(div); div.classList.add('table17'); }
        if (el.column === 18) { col18.appendChild(div); div.classList.add('table18'); }
        if (el.column === 19) { col19.appendChild(div); div.classList.add('table19'); }
        if (el.column === 20) { col20.appendChild(div); div.classList.add('table20'); }

        div.classList.add(el.family)
        div.addEventListener('click', () => {
            showElement(i)
        })
    });


    function showElement(i) {
        const infos = document.getElementById('infos')
        infos.innerHTML = `<div class="logo table${elements[i].column} ${elements[i].family}">
                                <p class="number">${elements[i].number}</p>
                                <p class="symbol">${elements[i].symbol}</p>
                                <p class="name">${elements[i].name}</p>
                                <p class="mass">${elements[i].mass}</p>
                            </div>
                            <div>
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                            </div>`
    }



