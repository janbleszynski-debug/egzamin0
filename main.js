function zmianastylu(nr_zdj){
   let id_zdj = document.getElementById("img" + nr_zdj);
   let styl = 'leftspecial"';
   if (id_zdj.className !== styl) {
   id_zdj.setAttribute('class', styl);
   } else {
    id_zdj.setAttribute('class', 0);
   }
   
   let paragraf = document.getElementById(nr_zdj);
   danie = ['zupa pomidorowa', 'zupa ogórkowa', '------------------------<br> danie dnia', 'naleśniki', 'placki ziemniaczane', '------------------------ <br> kompot']
    if(paragraf.innerHTML !== danie[nr_zdj-1])
    {
    paragraf.innerHTML = danie[nr_zdj-1];
    } else {
        paragraf.innerHTML = "";
    }
    
}