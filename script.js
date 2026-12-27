
let profile = document.getElementById("profilephoto");
let cnt = 0;
let x = 95;
let y = 50;

setInterval(function(){
    profile.style.borderRadius = x +"%" + y + "%";
    if(cnt<45){
      ++cnt
      --x;
      ++y;
    }
    else if(cnt<90){
      ++cnt;
      ++x;
      --y;
    }
    else{
      cnt=0;
    }
  },50);



function toggleAction(){
  let target = this.lastElementChild;
  target.classList.toggle('aftertoggle');
};

let list = document.querySelectorAll("li");
for(let i=0;i<list.length;++i){
  list[i].onclick = toggleAction;
};