const states = [
["Aguascalientes","Aguascalientes","Centro","Famoso por la Feria Nacional de San Marcos."],
["Baja California","Mexicali","Noroeste","Su territorio incluye paisajes desérticos, costas y valles vinícolas."],
["Baja California Sur","La Paz","Noroeste","Destaca por sus paisajes del mar de Cortés y del océano Pacífico."],
["Campeche","San Francisco de Campeche","Sureste","Conserva una ciudad amurallada reconocida por su arquitectura histórica."],
["Chiapas","Tuxtla Gutiérrez","Sur","Tiene una gran diversidad natural y una importante herencia de pueblos originarios."],
["Chihuahua","Chihuahua","Noroeste","Alberga las Barrancas del Cobre, un sistema de cañones de gran extensión."],
["Ciudad de México","Ciudad de México","Centro","Es la capital del país y uno de sus principales centros culturales."],
["Coahuila","Saltillo","Noreste","Cuenta con zonas desérticas, montañas y tradición vitivinícola."],
["Colima","Colima","Occidente","Es uno de los estados más pequeños y cuenta con costa sobre el Pacífico."],
["Durango","Victoria de Durango","Noroeste","Sus paisajes han sido escenario de numerosas producciones cinematográficas."],
["Estado de México","Toluca de Lerdo","Centro","Rodea buena parte de la zona metropolitana de la capital nacional."],
["Guanajuato","Guanajuato","Centro","Su capital es conocida por sus callejones y el Festival Internacional Cervantino."],
["Guerrero","Chilpancingo de los Bravo","Sur","Su costa incluye destinos del Pacífico y una rica tradición artesanal."],
["Hidalgo","Pachuca de Soto","Centro","Es conocido por sus pueblos mineros y los prismas basálticos."],
["Jalisco","Guadalajara","Occidente","Se asocia internacionalmente con el mariachi y el tequila."],
["Michoacán","Morelia","Occidente","Sus tradiciones incluyen celebraciones reconocidas por la UNESCO."],
["Morelos","Cuernavaca","Centro","Su clima y patrimonio histórico lo convierten en un destino cultural."],
["Nayarit","Tepic","Occidente","Tiene playas del Pacífico y comunidades con tradiciones propias."],
["Nuevo León","Monterrey","Noreste","Monterrey es un importante centro industrial, universitario y cultural."],
["Oaxaca","Oaxaca de Juárez","Sur","Destaca por su diversidad lingüística, gastronomía y textiles tradicionales."],
["Puebla","Puebla de Zaragoza","Centro","Su cocina incluye preparaciones emblemáticas como el mole poblano."],
["Querétaro","Santiago de Querétaro","Centro","Su centro histórico forma parte del Patrimonio Mundial de la UNESCO."],
["Quintana Roo","Chetumal","Sureste","Combina sitios arqueológicos mayas, selva y litoral caribeño."],
["San Luis Potosí","San Luis Potosí","Centro","La Huasteca Potosina es reconocida por sus ríos y cascadas."],
["Sinaloa","Culiacán Rosales","Noroeste","Su cocina y música regional forman parte de una identidad muy reconocible."],
["Sonora","Hermosillo","Noroeste","Tiene una extensa zona desértica y una importante tradición ganadera."],
["Tabasco","Villahermosa","Sureste","Su historia está ligada a la cultura del cacao y a la civilización olmeca."],
["Tamaulipas","Ciudad Victoria","Noreste","Cuenta con ecosistemas que van desde la costa hasta zonas montañosas."],
["Tlaxcala","Tlaxcala de Xicohténcatl","Centro","Conserva un patrimonio histórico ligado a la historia mesoamericana."],
["Veracruz","Xalapa-Enríquez","Sur","Su música, café y puerto han tenido gran influencia cultural."],
["Yucatán","Mérida","Sureste","Su patrimonio incluye ciudades mayas y una gastronomía distintiva."],
["Zacatecas","Zacatecas","Centro","Su centro histórico destaca por la arquitectura de cantera rosa."]
].map(([name,capital,region,fact])=>({name,capital,region,fact}));
const list=document.querySelector("#states"), search=document.querySelector("#search"), region=document.querySelector("#region"), count=document.querySelector("#count"), dialog=document.querySelector("#detail");
function render(){
 const q=search.value.trim().toLocaleLowerCase("es"), r=region.value;
 const filtered=states.filter(s=>(s.name.toLocaleLowerCase("es").includes(q)||s.capital.toLocaleLowerCase("es").includes(q))&&(!r||s.region===r));
 count.textContent=`${filtered.length} de 32 entidades`;
 list.innerHTML=filtered.map(s=>`<button class="state" data-name="${s.name}"><small>${s.region}</small><strong>${s.name}</strong><span>Capital: ${s.capital}</span></button>`).join("");
 list.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>show(states.find(s=>s.name===btn.dataset.name))));
}
function show(s){document.querySelector("#d-region").textContent=s.region;document.querySelector("#d-name").textContent=s.name;document.querySelector("#d-capital").textContent=s.capital;document.querySelector("#d-fact").textContent=s.fact;dialog.showModal()}
search.addEventListener("input",render);region.addEventListener("change",render);dialog.querySelector(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});render();