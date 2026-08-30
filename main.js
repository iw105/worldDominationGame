const resources=[{name:"wood",collectionCost: 0},{name:"stone",collectionCost:2}];
const seed=15;
const players=[];
document.getElementById('form').style.display='none';
document.getElementById('inGameExport').style.display='none';
class Biome {
        constructor (name, color, movementCost){
            this.name=name;
            this.color=color;
            this.resources=[];
            this.movementCost=movementCost;
        }
        addResource(index){
            this.resources.push(index);
            return;
        }
        get color(){
            return this._color;
        }
        set color (hex){
            
            this._color=hex;
           
        }
}
class Biomes {
    constructor (){
        this.biomes=[];
    }
    newBiome (name, color, movementCost){
        let b=new Biome(name,color, movementCost);
        this.biomes.push(b);
        return;
    }
    get biomesLength(){
        return this.biomes.length;
    }
}
var biomes=new Biomes();
biomes.newBiome("forest", " #228B22", 5);
biomes.biomes[biomeIndex("forest")].addResource(0);
biomes.newBiome("mountain", "rgb(29, 32, 32)", 15);
biomes.biomes[biomeIndex("mountain")].addResource(1);
biomes.newBiome("ocean", "rgb(44, 143, 186)", 150);
function biomeIndex(name){
    for (var i=0; i<biomes.biomesLength; i++){
        if (biomes.biomes[i].name==name){
            return i;
        }
    }
    return -1;
}
function color(r,c){
    
    const rng = new Math.seedrandom(String(seed + r + c));
    var n=rng();
    n=parseInt(10*n%biomes.biomesLength);
    return biomes.biomes[n].color;
}


const gridContainer = document.getElementById('grid');

// Radius defines the size of the outer hexagon grid
// radius = 3 gives a center row of 5 hexes, and top/bottom rows of 3 hexes
const radius = 2; 

const totalRows = radius * 2 - 1;

for (let r = 0; r < totalRows; r++) {
  const rowDiv = document.createElement('div');
  rowDiv.classList.add('hex-row');

  // Calculate how many hexagons belong in this specific row
  const count = totalRows - Math.abs(radius - 1 - r);

  for (let c = 0; c < count; c++) {
    const button = document.createElement('button');
    button.classList.add('hex-btn');
    button.style.backgroundColor=color(r,c);

    button.addEventListener('click', () => {
      button.classList.toggle('active');
      alert("this is "+color(r,c));
    });

    rowDiv.appendChild(button);
  }

  gridContainer.appendChild(rowDiv);
}
var gameElements=document.getElementsByClassName('hex-btn');
for (var i=0; i<gameElements.length; i++){
    gameElements[i].style.display='none';}
function startNewGame(){
for (var i=0; i<gameElements.length; i++){
    gameElements[i].style.display='flex';
}
document.getElementById('form').style.display='none';
document.getElementById('inGameExport').style.display='flex';
var inputs=document.getElementsByClassName('player');
for (var i=0; i<inputs.length;i++){
        players.push(inputs[i].value);
    }}
function newGame(){
    document.getElementById('newGame').style.display='none';
    document.getElementById('form').style.display='flex';
}
function exportSingleJSON(filename='data.json'){
   var data={seed:seed,radius:radius, players:players};
  // 1. Convert the JavaScript object or array to a JSON string
  // The 'null, 2' arguments format the JSON beautifully with spaces
  const jsonString = JSON.stringify(data, null, 2);

  // 2. Create a Blob object with the JSON string and type
  const blob = new Blob([jsonString], { type: 'application/json' });

  // 3. Create a temporary anchor element
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;

  // 4. Programmatically click the link to trigger the download
  document.body.appendChild(link);
  link.click();

  // 5. Clean up by removing the element and revoking the Object URL
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
function loadJSON(){
    var data=loadData();
    seed=data.seed;
    radius=data.radius;
    players=data.players;
    startNewGame();
}
async function loadData() {
  const response = await fetch('./file.json');
  const data = await response.json();
}