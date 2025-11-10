import header from './Header';
function Content(param){
     const p = {code:1,produit_name:"pc asus","Prix":100};
     function somme(a,b){
     return a+b;
     }
     function multiplication(a,b){
     return a*b;
     }
          let ti = 19;
     let msg = "Bonjour";

     if (ti > 15) {
     msg = "Bonsoir";
     }
     let styleB={
     color:" #4b9cd3;",
     backgroundColor:"aliceblue",
     padding:10,
     boderRadius:"1rem"
          };
    return(
        <div>
            <header/>
        <main>
          <h1 style={styleB}>{msg} Oumaima to my first page React </h1>
          <h2>Page Content</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis ab soluta, perferendis dolorem eum dignissimos? In consequatur ut autem dolor, similique accusantium aliquam? Eum totam commodi beatae quo distinctio veritatis!</p>
          <h2>Produits details</h2>
          <ul>
          <li>Code:{p.code}</li>
          <li>name:{p.produit_name}</li>
          <li>prix:{p.Prix}</li>
          </ul>
          <h3>Sum Function result</h3>
          <p>5+10= {somme(5,10)}</p>
          <p>3+4= {somme(3,4)}</p>

          <h3>multiplication Function result</h3>
          <p>5*10= {multiplication(5,10)}</p>
          <p>3*4= {multiplication(3,4)}</p>
          </main>
     </div>
    );
}
export default Content