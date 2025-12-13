fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {


        //appeler afficherProduits
        afficherProduits(data)
        console.log(data)


    })

//role : afficher dans la page web les cartes des produits 
//parametres : des produits -> tableau d'objets 
//retur : rien 

function afficherProduits(tabProduits) {

    //afficher tous les titres des produits 
    //prendre  les produits 1 par 1 -> forheach

    tabProduits.forEach(produit => {

        let titre = produit.title
        let prix = produit.price
        let description = produit.description
        let image = produit.image
        let category = produit.category
        let id = produit.id
        let rating = produit.rating



        console.log(produit.title)
        console.log(produit.price)
        console.log(produit.description)
        console.log(produit.image)
        console.log(produit.category)
        console.log(produit.id)
        console.log(produit.rating)

})

        tabProduits.forEach(produit => {
            document.getElementById("masection").innerHTML +=
`<div class="card flex space-between w-33 align-center margin-top-20"> 
        <img src = "${produit.image}" alt="" class="image">
        <h2>${produit.title}</h2>
        <p>${produit.price}ans</p>
        <p>${produit.description}</p>
        <p>${produit.category}</p>
        
</div> `


        })
    }

