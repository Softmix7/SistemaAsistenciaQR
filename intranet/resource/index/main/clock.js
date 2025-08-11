
window.onload = function() {

    const hourHand = document.querySelector('.hours-hand');
    const minuteHand = document.querySelector('.minutes-hand');
    const secondHand = document.querySelector('.seconds-hand');
    const hor = document.querySelector('.hor');
    const min = document.querySelector('.min');
    const sec = document.querySelector('.sec');
    const audio=document.getElementById("audio");





    function setDate(){
        const today = new Date();
        
        const second = today.getSeconds();
        const secondDeg = ((second / 60) * 360) + 360; 
        secondHand.style.transform = `rotate(${secondDeg}deg)`;
        audio.play();
        audio.volume = 0.05;
      
        const minute = today.getMinutes();
        const minuteDeg = ((minute / 60) * 360); 
        minuteHand.style.transform = `rotate(${minuteDeg}deg)`;

        const hour = today.getHours();
        const hourDeg = ((hour / 12 ) * 360 ); 
        hourHand.style.transform = `rotate(${hourDeg}deg)`;
        
/*    if (hour>=12) {
            hour=hour-12;
            ampm='PM'
        } else {
            ampm='AM'
        }

        if(hour==0){
            hour=12;
        }*/

        hor.innerHTML=hour+':';
        min.innerHTML=minute+':';
        sec.innerHTML=second;


        var fecha=new Date(),
        dia=fecha.getDate(),
        mes=fecha.getMonth(),
        year=fecha.getFullYear();

        var meses=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Set','Oct','Nov','Dic'];

        var countdown = document.getElementById("tiles"); // get tag element
        countdown.innerHTML = "<span>" + dia + "</span><span>" + meses[mes] + "</span><span>" + year + "</span>"; 

        var countdown_rj = document.getElementById("tiles_rj"); // get tag element
        countdown_rj.innerHTML = "<span>" + hour + "</span><span>" + minute + "</span><span>" + second + "</span>"; 


        }
  
    setInterval(setDate, 1000);
 
}
