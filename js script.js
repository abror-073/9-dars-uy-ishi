
 /*  if1. Butun son berilgan. Agar berilgan son musbat bo`lsa, 1 ga oshiring, aks holda 2 ga kamaytiring. 
 Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.*/

   let son=-6;

 if(son>0){
       son=son+1;
            console.log(son);
 }else{
       son=son-2;
    console.log(son);
}
/*if2. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat va manfiy son borligini aniqlovchi programma tuzilsin.*/

 let a=0;
 let b=0;
 let c=0;
 
 let musbat=0;
 let manfiy=0;
 
 if(a>=0){
     musbat++;
  }else if(a<0){
    manfiy++;
  }if(b>=0){
     musbat++;
  }else if(b<0){
    manfiy++;
  }if(c>=0){
     musbat++;
  }else if(c<0){
    manfiy++;
  } 
  console.log(`${musbat}  ta musbat`);
  console.log(`${manfiy}  ta manfiy`);
  /*if3. Uchta son berilgan. Shu sonlarni avval kichigini keyin kattasini ekranga chiqaruvchi programma tuzilsin.
*/
{
let a=10;
let b=3;
let c=8;
let katta=a;
let kichik=a;


if(katta<b){
    katta=b;
} if(katta<c){
   katta=c;
   
} if(kichik>b){
    kichik=b;
}if(kichik>c){
    kichik=c;
}
console.log(` kattasi ${katta}`)
console.log(` kichik ${kichik}`)
}
/*Case1. 1-7 gacha bo'lgan butun sonlar berilgan. Kiritilgan songa mos ravishda hafta kunlarini so'zda ifodalovchi programma tuzilsin. (1-Dushanba, 2-Seshanba,...h.k)
*/
{
    let son=6;

    if(son==1){
        console.log(`Dushanba`)
    }else if(son==2){
      console.log(`Seshanba`)
    }else if(son==3){
        console.log(`Chorshanba`)
    }else if(son==4){
      console.log(`Payshanba`)
    }else if(son==5){
      console.log(`Juma`)
    }else if(son==6){
        console.log(`Shanba`)
    }else if(son==7){
      console.log(`Yakshanba`)
    }else{
        console.log(`Xato son`)
    }
}/*if6. Butun son berilgan. Berilgan sonni "musbat toq", "musbat juft", "nol", “manfiy juft”, “manfiy toq” ekranga yozadigan programma tuzilsin.
*/
{
let son=3;

if(son%2==0 && son>0){
    console.log(`musbat juft son`)
}else if(son%2==1 && son>0){
    console.log(`musbat Toq son`)
}else if(son<0 &&son%2==0){
    console.log(`manfiy juft son`)
}else if(son<0 && son%2!==0){
    console.log(`manfiy toq son`)
}else if(son===0) {
    console.log(`nol`);
}
}/*6. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshirilsin,
 aks holda o`zgartirilmasin. Hosil bo`lgan sonni ekranga chiqaruvchi programma 
 tuzilsin.
*/
{
    let son = 9;

if (son > 0) {
  son++;
}

console.log(son); 

}/*7. A va B haqiqiy sonlari beringan. Shu sonlarni shunday o'zgartirish 
kerakki, A son kichik B son katta bo`lsin. A va B ning qiymati ekranga chiqarilsin.
*/
{
    let A = 20;
   let B = 17;

if (A > B) {
  let c= A;
  A = B;
  B =c;
}

console.log(`A = ${A}`);
console.log(`B = ${B}`); 
}8./*A va B butun sonlari berilgan. Agar ozgaruvchilar ozaro teng bolmasa, A va B ozgaruvchilari ularning yig'indisini ozlashtirsin. Agar 
teng bolsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.*/
{
   {
  let A = 3;
  let B = 8;

  if (A !== B) {
    let yigindi = A + B;
    A = yigindi;
    B = yigindi;
  } else {
    A = 0;
    B = 0;
  }

  console.log(`A = ${A}`);
  console.log(`B = ${B}`); 
} 
}/*9. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng 
bo`lmasa, A va B bu sonlarning kattasini o`zlashtirsin. Agar teng bo`lsa,
 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.*/
 {
    {
  let A = 3;
  let B = 5;

  if (A > B) {
    B = A;
  } else if (B > A) {
    A = B;
  } else {
    A = 0;
    B = 0;
  }

  console.log(`A = ${A}`); 
  console.log(`B = ${B}`); 
}
 }/*10. Uchta son berilgan. Shu sonlarni kichigini aniqlovchi programma
  tuzilsin.*/
  {
    {
  let a = 7;
  let b = 2;
  let c = 5;

  let kichik = a;

  if (b < kichik) {
    kichik = b;
  }
  if (c < kichik) {
    kichik = c;
  }

  console.log(`Eng kichik son: ${kichik}`); 
}
  }/*11. Uchta son berilgan. Shu sonlarni o`ratachasi (ya'ni katta va 
  kichik sonlar orasidagi son) ni aniqlovchi programma tuzilsin.*/
  {{
  let a = 20;
  let b = 10;
  let c = 15;

  let orta;

  if ((a >= b && a <= c) || (a <= b && a >= c)) {
    orta = a;
  } else if ((b >= a && b <= c) || (b <= a && b >= c)) {
    orta = b;
  } else {
    orta = c;
  }

  console.log(`O'rtacha son: ${orta}`); 
}

  }
  /*Case12. K butun soni berilgan. Baho natijalarini chiqaruvchi programma
   tuzing.(1-yomon, 2-qoniqarsiz, 3-qoniqarli, 4-yahshi, 5-a'lo). Agar k 
   soni 1-5 gacha oraliqqa tegishli bo`lmasa "xato" deb chiqarilsin.*/
   {
    
  let k = 4;

  switch (k) {
    case 1:
      console.log("yomon");
      break;
    case 2:
      console.log("qoniqarsiz");
      break;
    case 3:
      console.log("qoniqarli");
      break;
    case 4:
      console.log("yaxshi");
      break;
    case 5:
      console.log("a'lo");
      break;
    default:
      console.log("xato");
  }

   }/*Case13. Oy raqamini berilgan. Kiritilgan oy qaysi faslga tegishli 
   ekanligini chiqaruvchi programma tuzilsin. (Masalan: 2 chi oy, "qish")*/
   {
  let oy = 2;

  if (oy === 12 || oy === 1 || oy === 2) {
    console.log("qish"); 
  } else if (oy >= 3 && oy <= 5) {
    console.log("bahor");
  } else if (oy >= 6 && oy <= 8) {
    console.log("yoz");
  } else if (oy >= 9 && oy <= 11) {
    console.log("kuz");
  } else {
    console.log("xato");
  }


   }/*14.Havo haroratida qanday kiyinishligini aytadigan programa 
   tuzib bersin*/

{let tem=25;

if(tem<-5){
    console.log(`Uyda qoling sovuq`)
}else  if(tem>40){
    console.log(`Judda issiq`)
}else if(tem>30 && tem<40){
    console.log(`Futbolka kiyib chiqing`)

}else if(tem>20 && tem<30){
    console.log(`svetr kiyib chiqing`)
}else if( tem>10 && tem<20){
    console.log(`jemfir kiyib chiqing`)
}else if(tem>0 && tem<10){
    console.log(`kurtka kiyib chiqing`)
}else if(tem<0 && tem>-5){
    console.log(`Palto kiyib chiqing`)
}
}/*Oy raqami berilgan. Shu oyda nechta kun borligini aniqlovchi
 programma tuzilsin.*/
{
   
  let oy = 2;

  if (oy === 2) {
    console.log("28 kun (kabisa yilida 29)");
  } else if (oy === 4 || oy === 6 || oy === 9 || oy === 11) {
    console.log("30 kun"); 
  } else if (oy >= 1 && oy <= 12) {
    console.log("31 kun");
  } else {
    console.log("xato");
  }
}
