// Arquivo de testes: experimente à vontade aqui!
// Abra o console do navegador (F12) para ver os resultados.


  const totalTeste = 1500 ;
  
  
  
  const minutos = Math.floor(totalTeste / 60);   
  const segundos = totalTeste % 60;    
  let fixedSecounds = 0;
  if(segundos < 10){
    let fixedSecounds = "0" + segundos;
    console.log(minutos + ":"+fixedSecounds);    
  } 




