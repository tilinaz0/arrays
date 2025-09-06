const pedidosRegulares = [
    "PED001 - Mesa 5 - Pupusas revueltas x2 - $6.00 - 12:30",
    "PED002 - Mesa 8 - Plato típico - $12.50 - 12:45",
    "PED003 - Mesa 2 - Sopa de gallina - $8.00 - 13:00"
   ];

   const pedidosParaLlevar = [
    "TAKE001 - Cliente Ana García - Yuca frita - $4.50 - 13:15",
    "TAKE002 - Cliente Carlos López - Pupusas de queso x3 - $4.50 - 13:30"
   ];
   const pedidosVIP = [];
   const pedidosCompletados = [];
   

   // Pedidos que van llegando durante el día
const nuevosPedidos = [
    ["PED004", "Mesa 12", "Carne asada", 15.00, "13:45"],
    ["VIP001", "Cliente Premium María Rodríguez", "Mariscada especial", 25.00,
   "14:00"],
    ["TAKE003", "Cliente Luis Martínez", "Pupusas mixtas x4", 6.00, "14:15"],
    ["VIP002", "Cliente Premium Roberto Silva", "Parrillada familiar", 35.00, "14:30"]
   ];

   //Impresion de arreglos:

   console.log("Estado inicial del sistema: ");
   console.log("-".repeat(50));
   console.log("Pedidos regulares: ", pedidosRegulares.length);
   console.log("Pedidos para llevar: ", pedidosParaLlevar.length);
   console.log("Pedidos VIP: ", pedidosVIP.length);
   console.log("Pedidos Completados: ", pedidosCompletados.length);

   //1- Gestion de pedidos nuevos

   console.log("Procesando nuevos pedidos")
   for(let i=0; i<nuevosPedidos.length; i++)
 {
    //destructuring para extraer nuevos pedidos
    const[codigo,clienteMesa,platillo,precio,hora] = nuevosPedidos[i];

        //formatear el pedido en el formato del sistema
    const pedidoFormateado=(`${codigo},${clienteMesa},${platillo},${precio}, ${hora}`);
    console.log(`Procesando: ${pedidoFormateado}`)
   }

   //Clasificacion segun pedido 
   if (codigo.starsWith("PED"))
    { //agregando al final
    pedidosRegulares.push(pedidoFormateado);
    console.log("Agregando a pedidos regulares");}

    else if (codigo.starsWith("TAKE")){
        pedidosParaLlevar.push(pedidoFormateado);
        console.log("Agregando a pedidos para llevar");}
    else if (codigo.starsWith("VIP"))
        pedidosVIP.shift(pedidoFormateado);
        console.log("Agregando a pedidos VIP");

    
   console.log("Estado actual del sistema: ");
   console.log("-".repeat(50));
   console.log("Pedidos regulares: ", pedidosRegulares.length);
   console.log("Pedidos para llevar: ", pedidosParaLlevar.length);
   console.log("Pedidos VIP: ", pedidosVIP.length);
   console.log("Pedidos Completados: ", pedidosCompletados.length);