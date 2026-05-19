window.onload = function() {
    const backgroundMusic = document.getElementById('backgroundMusic');
    backgroundMusic.play();  // Play the background music
  };
  

let player='X'
let gameStatus = true;
let count=0;

function Restartgame(){
 window.location.reload()
}

function Dell(id){
      if(gameStatus==true)
      
    
       {
        const ButtonMusic = document.getElementById('ButtonMusic');
        ButtonMusic.play();
      

        if(document.getElementById(id).innerHTML==''){
           
             if(player=='X'){
                 document.getElementById(id).innerHTML='X'
                 document.getElementById(id).style.color = ' red';
                 document.getElementById('player').style.color = '  rgb(26, 248, 30)';
                count++;
                 CheckWinner()
                  CheckDraw()
                  player='0'


               }
               
               
               else{
                   document.getElementById(id).innerHTML='0'
                   document.getElementById('player').style.color = 'red';
                   document.getElementById(id).style.color='  rgb(26, 248, 30)';
                    count++
                     CheckWinner()
                     CheckDraw()
                     player='X'

                    }
  
                  }
       else {
        alert('Double Click Not Allowed ')
           }
       }
     
     else{
         alert('game is alraedy over,Please restart The game')
       }

       if(gameStatus==true){
        document.getElementById('player').innerHTML=player+ "'s turn"
        
             }
       else{
          document.getElementById('player').innerHTML=''
             
          
        }
       }
      
       
       function CheckWinner(){
        let c1 = document.getElementById('cell1').innerHTML
        let c2 = document.getElementById('cell2').innerHTML
        let c3 = document.getElementById('cell3').innerHTML
        let c4 = document.getElementById('cell4').innerHTML
        let c5 = document.getElementById('cell5').innerHTML
        let c6 = document.getElementById('cell6').innerHTML
        let c7 = document.getElementById('cell7').innerHTML
        let c8 = document.getElementById('cell8').innerHTML
        let c9 = document.getElementById('cell9').innerHTML
    

        
        if(c1==player && c2==player&& c3==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            
            gameStatus=false
           
            blinkText('cell1');
            blinkText('cell2');
            blinkText('cell3');
    
        
            const winMusic = document.getElementById('winMusic');
            winMusic.play();
            if (player==0){
                document.getElementById('result').style.color = 'yellow';
                
            }
            else{
                document.getElementById('result').style.color = 'red';
           
            }
        }
        else if(c4==player && c5==player&& c6==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false
            blinkText('cell4');
            blinkText('cell5');
            blinkText('cell6');

    
            const winMusic = document.getElementById('winMusic');
            winMusic.play();
            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
         
        }
        else if(c7==player && c8==player&& c9==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false

            blinkText('cell7');
            blinkText('cell8');
            blinkText('cell9');

    
            const winMusic = document.getElementById('winMusic');
            winMusic.play();

            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
         
        }
        else if(c1==player && c4==player&& c7==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false

            blinkText('cell1');
            blinkText('cell4');
            blinkText('cell7');

    
            const winMusic = document.getElementById('winMusic');
            winMusic.play();

            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
            
        }
        else if(c2==player && c5==player&& c8==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false
            blinkText('cell2');
            blinkText('cell5');
            blinkText('cell8');

    
            const winMusic = document.getElementById('winMusic');
            winMusic.play();

            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
            
        }
        else if(c3==player && c6==player&& c9==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false
            blinkText('cell3');
            blinkText('cell6');
            blinkText('cell9');

            const winMusic = document.getElementById('winMusic');
            winMusic.play();

            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
           
        }
        else if(c1==player && c5==player&& c9==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false
            blinkText('cell1');
            blinkText('cell5');
            blinkText('cell9');

            const winMusic = document.getElementById('winMusic');
            winMusic.play();

            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
            
        }
        else if(c3==player && c5==player&& c7==player){
            document.getElementById('result').innerHTML=player +" is the winner"
            gameStatus=false
            blinkText('cell3');
            blinkText('cell5');
            blinkText('cell7');

            const winMusic = document.getElementById('winMusic');
            winMusic.play();

            if (player==0){
                document.getElementById('result').style.color = 'yellow';
            }
            else{
                document.getElementById('result').style.color = 'red';
            }
         
        }  
    }
    
    function CheckDraw(){
       
        if(count==9 && gameStatus==true){
            document.getElementById('result').innerHTML="Game Drawn"
            gameStatus=false
            const winmusic1 = document.getElementById('winmusic1');
            winmusic1.play();
            console.log("Game drawn")
            document.getElementById('result').style.color = 'red';
            blinkText('cell2');
            blinkText('cell5');
            blinkText('cell8');
            blinkText('cell1');
            blinkText('cell4');
            blinkText('cell7');
            blinkText('cell3');
            blinkText('cell6');
            blinkText('cell9');
        }
    }

    function blinkText(elementId) {
        const element = document.getElementById(elementId);
        const textContent = element.innerHTML; 
    
       
        if (!textContent) return;
    
        let blinkInterval = setInterval(() => {
            if (element.innerHTML === textContent) {
                element.innerHTML = '';
            } else {
                element.innerHTML = textContent; 
            }
        }, 500); 
    
      
        setTimeout(() => {
            clearInterval(blinkInterval);
            element.innerHTML = textContent; 
        }, 3000);
    }
    