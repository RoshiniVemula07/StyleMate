let wardrobeItems = [];
let selectedItems = [];
let outfits = [];

function addItem(){
  const name = document.getElementById('itemName').value;
  const cat = document.getElementById('itemCategory').value;
  const file = document.getElementById('itemImage').files[0];
  const msg = document.getElementById('msg');

  if(!name || !file){ msg.textContent = "Please enter item name and choose image"; return; }

  const reader = new FileReader();
  reader.onload = e => {
    wardrobeItems.push({name, cat, img:e.target.result});
    msg.textContent = "Item added!";
    renderWardrobe();
  };
  reader.readAsDataURL(file);
}

function clearForm(){
  document.getElementById('itemName').value = '';
  document.getElementById('itemImage').value = '';
}

function renderWardrobe(){
  const wrap = document.getElementById('wardrobe');
  const filter = document.getElementById('filter').value;
  wrap.innerHTML = '';

  wardrobeItems
    .filter(i => filter==='All' || i.cat===filter)
    .forEach((item, idx)=>{
      const div = document.createElement('div');
      div.className = 'item';
      div.innerHTML = `<img src="${item.img}"/><div class="meta">${item.name} • ${item.cat}</div>`;
      div.onclick = ()=> selectItem(idx);
      wrap.appendChild(div);
    });
}

function selectItem(i){
  selectedItems.push(wardrobeItems[i]);
  renderSelected();
}

function renderSelected(){
  const prev = document.getElementById('selectedPreview');
  prev.innerHTML = '';
  selectedItems.forEach(item=>{
    const t=document.createElement('div');
    t.className='thumb';
    t.innerHTML=`<img src="${item.img}"/>`;
    prev.appendChild(t);
  });
}

function saveOutfit(){
  const name=document.getElementById('outfitName').value;
  if(!name || selectedItems.length===0) return;
  outfits.push({name, items:[...selectedItems]});
  selectedItems=[];
  renderSelected();
  renderOutfits();
}

function renderOutfits(){
  const list=document.getElementById('outfitsList');
  list.innerHTML='';
  outfits.forEach(o=>{
    const card=document.createElement('div');
    card.className='outfit-card';
    card.innerHTML=`<div style="font-weight:600">${o.name}</div><div class="mini">${o.items.length} items</div>`;
    list.appendChild(card);
  });
}