document.getElementById('date').addEventListener('click',() =>{
    document.getElementById('caption').style.visibility='visible';
});

function start() {
    document.getElementById('caption').style.visibility='hidden';
    let date=document.getElementById('date').value.split('.');
    console.log(date);
    if (date[0]<32 && date[1]<13 && 0<date[2]<10000) {
        document.getElementById('error').style.visibility='hidden';
        const birthDate=new Date(`${date[2]+'-'+date[1]+'-'+date[0]}T12:00:00`);

        const ageElement=document.getElementById('age');
        const msInYear=1000 * 60 * 60 * 24 * 365.2425;

        function updateAge() {
        const now=new Date();
        const diff=now - birthDate;
        const exactAge=diff / msInYear;
        ageElement.textContent=exactAge.toFixed(9);
        requestAnimationFrame(updateAge);
        };
        updateAge();
        date.textContent='';
    }else {document.getElementById('error').style.visibility='visible'};
}

document.getElementById('action').addEventListener('click',() => start())