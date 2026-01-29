

const time = document.getElementById('time');
const date = document.getElementById('date');

setInterval(update , 1000);

function update (){
  let now = new Date();
  let sec = now.getSeconds();
  let min = now.getMinutes();
  let hour = now.getHours();

  if(sec < 10){sec = '0' + sec };
  if(min < 10){min= '0' + min };
  if(hour < 10){hour = '0' + hour };

  let timeString = `${hour}:${min}:${sec}` ;
  time.innerHTML = timeString ;

  // test 1
  // date.innerHTML = now.toLocaleDateString('fa-IR');

  // test2
  // date.innerHTML = now.toLocaleDateString('fa-IR' , 
  //   {
  //     weekday:"long",
  //     day:'numeric',
  //     year:'numeric',
  //     month:'long'
  //   }
  // );

  let Week = now.toLocaleDateString('fa-IR' , {weekday:'long'});
  let Day = now.toLocaleDateString('fa-IR' , {day:'numeric'});
  let Year = now.toLocaleDateString('fa-IR' , {year:'numeric'});
  let Month = now.toLocaleDateString('fa-IR' , {month:'long'} );

  let DateString = `${Week}، ${Day} ${Month} ${Year}`;
  date.innerHTML = DateString ;
}


