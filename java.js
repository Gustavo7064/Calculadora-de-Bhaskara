window.alert ("Equação do 2 grau-Baskara")

  function Calcular() 
{
    var a =document.getElementById("txta").value;
    var b =document.getElementById("txtb").value;
    var c =document.getElementById("txtc").value;
    var delta,vx1,vx2;
    if (isNaN(a) || (a == "") || (a == 0))
    {
        window.alert("O 1 número esta incorreto! Digite novamente.");
         document.getElementById("txta").value= "";
           document.getElementById("d").value= "";
             document.getElementById("x1").value= "";
               document.getElementById("x2").value= "";
                document.getElementById("txta").focus();
              

    }
    else if (isNaN(b) || (b == "")) 
    {
        window.alert("O 2 número esta incorreto! Digite novamente.");
         document.getElementById("txtb").value= "";
          document.getElementById("d").value= "";
             document.getElementById("x1").value= "";
               document.getElementById("x2").value= "";
                document.getElementById("txtb").focus();
              

    }
    else if (isNaN(c) || (c == ""))
    {
      window.alert("O 3 número esta incorreto! Digite novamente.");
         document.getElementById("txtc").value= "";  
          document.getElementById("d").value= "";
             document.getElementById("x1").value= "";
               document.getElementById("x2").value= "";
                document.getElementById("txtc").focus();
              

    }
    else {
        a=parseFloat(a);
        b=parseFloat(b);
        c=parseFloat(c);
        delta = b*b - 4*a*c;
        document.getElementById("txtd").value = delta; 
        if(delta<0)
        {
            window.alert("O delta é negativo!");
            document.getElementById("x1").style.widht="25.5%";
            document.getElementById("x1").value="Não existem raízes reais!";
            document.getElementById("x2").style.widht="25.5%";
            document.getElementById("x2").value="Não existem raízes reais!";
        }
        else
        {
            vx1 =(-b+ Math.sqrt(delta))/(2*a);
            document.getElementById("x1").value = vx1.toFixed(2); 
            vx2=(-b-Math.sqrt(delta))/(2*a);
            document.getElementById("x2").value = vx2.toFixed(2); 
        }
    }
}

function Limpar()
{
  document.getElementById("txta").focus();
}